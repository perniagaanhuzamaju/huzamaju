import { describe, expect, it } from "vitest";
import { foldContingency } from "@/lib/quotation/fold";

const L = (code: string, quantity: number, rate: number, status = "priced") => ({ code, status, quantity, rate, amount: Math.round(quantity * rate * 100) / 100 });
const sum = (ls: { amount: number | null }[]) => Math.round(ls.reduce((a, l) => a + (l.amount ?? 0), 0) * 100) / 100;

describe("foldContingency", () => {
  it("absorbs contingency into structural items only and keeps the total", () => {
    const lines = [L("K-001", 120, 130), L("C-003", 120, 17), L("H-004", 2, 445), { code: "X", status: "needs_review", quantity: null, rate: null, amount: null }];
    const { lines: out, folded } = foldContingency(lines, 1076.95);
    expect(folded).toBe(1076.95);
    expect(sum(out)).toBe(Math.round((sum(lines) + 1076.95) * 100) / 100);
    expect(out[1]).toEqual(lines[1]);
    expect(out[0].rate!).toBeGreaterThan(130);
    expect(out[3]).toEqual(lines[3]);
  });
  it("falls back to all priced items when nothing is structural", () => {
    const lines = [L("C-003", 120, 17), L("D-001", 320, 2)];
    const { lines: out } = foldContingency(lines, 134.0);
    expect(sum(out)).toBe(sum(lines) + 134);
    expect(out.every((l, i) => l.amount! > lines[i].amount!)).toBe(true);
  });
  it("does nothing without contingency", () => {
    const lines = [L("K-001", 1, 10)];
    expect(foldContingency(lines, 0)).toEqual({ lines, folded: 0 });
  });
});
