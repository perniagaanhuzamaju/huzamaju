/**
 * Customer-facing presentation of the contingency allowance.
 *
 * Company policy (Syed Hud, 6 Dec 2026): the contingency is not shown as a separate line to the
 * customer. It is absorbed into the rates of the structural items (sections B, H, K), or into all
 * priced items proportionally when the quotation has no structural item. The grand total does not
 * change, and the stored quotation (admin view) keeps the internal breakdown.
 */
export const STRUCTURAL_SECTIONS = ["B", "H", "K"];

export type FoldLine = { code: string | null; status: string; quantity: number | null; rate: number | null; amount: number | null };

const sen = (v: number) => Math.round(v * 100);

export function foldContingency<T extends FoldLine>(lines: T[], contingency: number): { lines: T[]; folded: number } {
  const cSen = sen(contingency || 0);
  const priced = (l: T) => l.status === "priced" && l.amount != null && l.amount > 0;
  if (cSen <= 0) return { lines, folded: 0 };
  const structural = lines.filter((l) => priced(l) && STRUCTURAL_SECTIONS.includes((l.code ?? "").split("-")[0]));
  const targets = structural.length ? structural : lines.filter(priced);
  const baseSen = targets.reduce((a, l) => a + sen(l.amount!), 0);
  if (baseSen <= 0) return { lines, folded: 0 };

  const extra = new Map<T, number>();
  let given = 0;
  targets.forEach((l, i) => {
    const add = i === targets.length - 1 ? cSen - given : Math.round((cSen * sen(l.amount!)) / baseSen);
    extra.set(l, add);
    given += add;
  });
  return {
    folded: cSen / 100,
    lines: lines.map((l) => {
      const add = extra.get(l);
      if (add == null) return l;
      const amountSen = sen(l.amount!) + add;
      const rate = l.quantity && l.quantity > 0 ? Math.round(amountSen / l.quantity) / 100 : l.rate;
      return { ...l, amount: amountSen / 100, rate };
    }),
  };
}
