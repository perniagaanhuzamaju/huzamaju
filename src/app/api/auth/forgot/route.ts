import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { handle } from "@/lib/api";
import { env } from "@/lib/env";
import { makeResetToken } from "@/lib/auth/reset-token";
import { sendEmail } from "@/lib/notify";
import { rateLimit, RateLimitError } from "@/lib/security/rate-limit";
import { clientIp } from "@/lib/security/request";
import { hashIp } from "@/lib/security/crypto";
import { audit } from "@/lib/audit";

const Body = z.object({ email: z.string().trim().toLowerCase().email().max(200) });

/** Always answers the same way, so it cannot be used to discover which e-mails have accounts. */
export const POST = handle(async (req: Request) => {
  const ipKey = hashIp(await clientIp());
  const b = Body.parse(await req.json());
  const [byIp, byEmail] = await Promise.all([rateLimit(`pwreset-ip:${ipKey}`, 10, 3600), rateLimit(`pwreset-email:${b.email}`, 3, 3600)]);
  if (!byIp.allowed || !byEmail.allowed) throw new RateLimitError("Terlalu banyak permintaan. Cuba lagi dalam sejam.");
  const [u] = await db.select().from(users).where(eq(users.email, b.email)).limit(1);
  if (u && u.status === "active") {
    const e = env();
    const link = `${e.APP_URL}/reset-password?token=${encodeURIComponent(makeResetToken(e.SESSION_SECRET, u.id, u.passwordHash))}`;
    const r = await sendEmail(
      u.email,
      "[HUZA MAJU] Tetapkan semula kata laluan",
      `<p>Assalamualaikum ${u.name.replace(/[&<>"]/g, "")},</p>
<p>Kami menerima permintaan untuk menetapkan semula kata laluan akaun HUZA MAJU anda. Klik pautan di bawah dalam masa 1 jam:</p>
<p><a href="${link}">${link}</a></p>
<p>Jika anda tidak membuat permintaan ini, abaikan emel ini. Kata laluan anda tidak akan berubah.</p>`,
    );
    await audit(u.id, "auth.password_reset_requested", "user", u.id, { email: r.status });
  }
  return NextResponse.json({ ok: true });
});
