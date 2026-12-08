import crypto from "node:crypto";

/**
 * Stateless password-reset tokens: "<userId>.<expiresMs>.<hmac>".
 * The HMAC also covers a fingerprint of the user's current password hash, so a token
 * stops working as soon as the password changes (single use) and after it expires.
 */
export const RESET_TTL_MS = 60 * 60 * 1000;

const fp = (passwordHash: string) => crypto.createHash("sha256").update(passwordHash).digest("hex").slice(0, 32);
const sign = (secret: string, userId: number, exp: number, passwordHash: string) =>
  crypto.createHmac("sha256", secret).update(`pwreset:${userId}:${exp}:${fp(passwordHash)}`).digest("base64url");

export function makeResetToken(secret: string, userId: number, passwordHash: string, now = Date.now()): string {
  const exp = now + RESET_TTL_MS;
  return `${userId}.${exp}.${sign(secret, userId, exp, passwordHash)}`;
}

/** Returns the user id the token claims, without checking the signature (look the user up, then verify). */
export function resetTokenUserId(token: string): number | null {
  const m = /^(\d{1,10})\.(\d{10,16})\.([A-Za-z0-9_-]{43})$/.exec(token);
  return m ? Number(m[1]) : null;
}

export function verifyResetToken(secret: string, token: string, userId: number, passwordHash: string, now = Date.now()): boolean {
  const m = /^(\d{1,10})\.(\d{10,16})\.([A-Za-z0-9_-]{43})$/.exec(token);
  if (!m || Number(m[1]) !== userId) return false;
  const exp = Number(m[2]);
  if (!(exp > now) || exp - now > RESET_TTL_MS) return false;
  const expected = Buffer.from(sign(secret, userId, exp, passwordHash));
  const got = Buffer.from(m[3]);
  return expected.length === got.length && crypto.timingSafeEqual(expected, got);
}
