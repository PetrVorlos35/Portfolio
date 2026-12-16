/** The settling-up rules of Splitee (convex/lib/split.ts and debts.ts there), in whole hellers. */
export type Transfer = { from: number; to: number; amount: number };

/** Equal split; leftover hellers go to the first people in order, so the sum always matches. */
export const share = (amount: number, people: number, i: number) => Math.floor(amount / people) + (i < amount % people ? 1 : 0);

/** At most "people − 1" transfers: exact pairs first, then the biggest debtor pays the biggest creditor. */
export function simplify(balances: number[]): Transfer[] {
  const b = [...balances];
  const out: Transfer[] = [];
  const pay = (from: number, to: number, amount: number) => {
    out.push({ from, to, amount });
    b[from] += amount;
    b[to] -= amount;
  };
  b.forEach((x, i) => {
    const to = x < 0 ? b.indexOf(-x) : -1;
    if (to >= 0) pay(i, to, -x);
  });
  while (b.some((x) => x < 0)) {
    const from = b.indexOf(Math.min(...b));
    const to = b.indexOf(Math.max(...b));
    pay(from, to, Math.min(-b[from], b[to]));
  }
  return out.sort((x, y) => y.amount - x.amount);
}
