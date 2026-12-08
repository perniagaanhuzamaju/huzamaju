import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { sessions, users } from "@/db/schema";
import { handle, HttpError } from "@/lib/api";
import { env } from "@/lib/env";
import { hashPassword, passwordProblem } from "@/lib/auth/password";
import { resetTokenUserId, verifyResetToken } from "@/lib/auth/reset-token";
import { rateLimit, RateLimitError } from "@/lib/security/rate-limit";
import { clientIp } from "@/lib/security/request";
import { hashIp } from "@/lib/security/crypto";
import { audit } from "@/lib/audit";

const Body = z.object({ token: z.string().max(120), password: z.string().min(1).max(200) });
const INVALID = "Pautan tidak sah atau telah tamat tempoh. Sila minta pautan baharu.";

export const POST = handle(async (req: Request) => {
  const ipKey = hashIp(await clientIp());
  const rl = await rateLimit(`pwreset-do:${ipKey}`, 10, 900);
  if (!rl.allowed) throw new RateLimitError("Terlalu banyak cubaan. Cuba lagi dalam 15 minit.");
  const b = Body.parse(await req.json());
  const problem = passwordProblem(b.password);
  if (problem) throw new HttpError(400, problem);
  const id = resetTokenUserId(b.token);
  const [u] = id ? await db.select().from(users).where(eq(users.id, id)).limit(1) : [];
  if (!u || u.status !== "active" || !verifyResetToken(env().SESSION_SECRET, b.token, u.id, u.passwordHash)) throw new HttpError(400, INVALID);
  await db.update(users).set({ passwordHash: await hashPassword(b.password) }).where(eq(users.id, u.id));
  // Sign out every existing session for this account.
  await db.delete(sessions).where(eq(sessions.userId, u.id));
  await audit(u.id, "auth.password_reset", "user", u.id);
  return NextResponse.json({ ok: true });
});
