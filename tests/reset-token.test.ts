import { describe, expect, it } from "vitest";
import { makeResetToken, resetTokenUserId, verifyResetToken, RESET_TTL_MS } from "@/lib/auth/reset-token";

const S = "secret-for-tests-0123456789";
describe("password reset tokens", () => {
  const now = 1_800_000_000_000;
  const t = makeResetToken(S, 7, "$2b$hash-A", now);
  it("verifies for the same user and password hash", () => {
    expect(resetTokenUserId(t)).toBe(7);
    expect(verifyResetToken(S, t, 7, "$2b$hash-A", now + 1000)).toBe(true);
  });
  it("is single use: fails once the password hash changes", () => {
    expect(verifyResetToken(S, t, 7, "$2b$hash-B", now + 1000)).toBe(false);
  });
  it("expires, and rejects other users, secrets and tampering", () => {
    expect(verifyResetToken(S, t, 7, "$2b$hash-A", now + RESET_TTL_MS + 1)).toBe(false);
    expect(verifyResetToken(S, t, 8, "$2b$hash-A", now)).toBe(false);
    expect(verifyResetToken("other-secret", t, 7, "$2b$hash-A", now)).toBe(false);
    const [id, exp, sig] = t.split(".");
    expect(verifyResetToken(S, `${id}.${Number(exp) + 3_600_000}.${sig}`, 7, "$2b$hash-A", now)).toBe(false);
    expect(resetTokenUserId("garbage")).toBeNull();
  });
});
