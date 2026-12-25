import { flushSync } from "react-dom";

/** The same merge Journeo runs (src/utils/tripMerge.js), so the case study figure behaves like the app. */
type Range = { from: number; to: number; lines: string[] };

const changedRange = (base: string[], next: string[]): Range => {
  let from = 0;
  while (from < base.length && from < next.length && base[from] === next[from]) from += 1;
  let tail = 0;
  while (tail < base.length - from && tail < next.length - from && base.at(-1 - tail) === next.at(-1 - tail)) tail += 1;
  return { from, to: base.length - tail, lines: next.slice(from, next.length - tail) };
};

/** Edits on different lines both apply; on the same line both versions stay, one under the other. */
export const mergeText = (base: string, mine: string, theirs: string): string => {
  if (mine === theirs || mine === base) return theirs;
  if (theirs === base) return mine;
  const b = base.split("\n");
  const m = changedRange(b, mine.split("\n"));
  const o = changedRange(b, theirs.split("\n"));

  const apart = (first: Range, second: Range) => first.to <= second.from && !(first.from === second.from && first.to === second.to);
  if (apart(m, o) || apart(o, m)) {
    const [first, second] = apart(m, o) ? [m, o] : [o, m];
    return [...b.slice(0, first.from), ...first.lines, ...b.slice(first.to, second.from), ...second.lines, ...b.slice(second.to)].join("\n");
  }

  const from = Math.min(m.from, o.from);
  const to = Math.max(m.to, o.to);
  const widen = (r: Range) => [...b.slice(from, r.from), ...r.lines, ...b.slice(r.to, to)];
  const mineLines = widen(m);
  const theirLines = widen(o);
  const mineText = mineLines.join("\n");
  const theirText = theirLines.join("\n");
  let middle: string[];
  if (mineText.includes(theirText)) middle = mineLines;
  else if (theirText.includes(mineText)) middle = theirLines;
  else {
    const rest = [...theirLines];
    const extra = mineLines.filter((line) => {
      // Řádek, který druhý jen rozepsal dál, nezdvojovat.
      const i = rest.findIndex((other) => other === line || (line && other.startsWith(line)));
      return i < 0;
    });
    const kept = theirLines.filter((line) => !line || !extra.some((own) => own.startsWith(line)));
    middle = [...kept, ...extra];
  }
  return [...b.slice(0, from), ...middle, ...b.slice(to)].join("\n");
};

/** Lets a merge rewrite the field someone is typing in without moving their caret. */
export const keepCaret = (update: () => void) => {
  const field = document.activeElement;
  if (!(field instanceof HTMLTextAreaElement)) { update(); return; }
  const before = field.value;
  const range = [field.selectionStart, field.selectionEnd];
  flushSync(update);
  const after = field.value;
  if (!field.isConnected || after === before ) return;

  let start = 0;
  while (start < before.length && start < after.length && before[start] === after[start]) start += 1;
  let tail = 0;
  while (tail < before.length - start && tail < after.length - start && before.at(-1 - tail) === after.at(-1 - tail)) tail += 1;
  const move = (at: number) => {
    if (at <= start) return at;
    if (at >= before.length - tail) return after.length - (before.length - at);
    return Math.min(at, after.length - tail);
  };
  field.setSelectionRange(move(range[0]), move(range[1]));
};
