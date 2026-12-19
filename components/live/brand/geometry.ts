/**
 * bookd logo geometry, copied from the app (rezervace: src/lib/brand-geometry.ts) so the
 * drawings and the 3D scene on this page are built from the real mark, not traced from a picture.
 * Units: cap height 100, x-height 60, every stroke the same weight.
 */

export const BOOKD = {
  ink: "#141416",
  accent: "#3D4FE0", // Inkoust
  paper: "#F4F4F1",
  coral: "#FF5A36",
  bottle: "#16805A",
} as const;

export type Part =
  | { t: "line"; x1: number; y1: number; x2: number; y2: number; s: number }
  | { t: "ring"; cx: number; cy: number; r: number; s: number }
  | { t: "disc"; cx: number; cy: number; r: number };

export type Mark = { parts: Part[]; width: number };

const R = 30; // outer radius of a bowl

/** The shipped wordmark: optical spacing, the filled o one unit smaller, the k leg growing out of its arm. */
export function finalMark(): Mark {
  const S = 16;
  const r = R - S / 2;
  const parts: Part[] = [];
  const line = (x1: number, y1: number, x2: number, y2: number) => parts.push({ t: "line", x1, y1, x2, y2, s: S });
  let x = 0;
  // b
  line(x + S / 2, S / 2, x + S / 2, 100 - S / 2);
  parts.push({ t: "ring", cx: x + R, cy: 70, r, s: S });
  x += 2 * R + 8;
  // o, booked
  parts.push({ t: "disc", cx: x + R, cy: 70, r: R - 1 });
  x += 2 * R + 8;
  // o, free
  parts.push({ t: "ring", cx: x + R, cy: 70, r, s: S });
  x += 2 * R + 11;
  // k
  const kw = 44;
  const st = x + S / 2;
  line(st, S / 2, st, 100 - S / 2);
  line(x + kw - S / 2 - 1, 40 + S / 2, st, 75);
  line(st + 11, 66, x + kw - S / 2, 100 - S / 2);
  x += kw + 8;
  // d
  parts.push({ t: "ring", cx: x + R, cy: 70, r, s: S });
  line(x + 2 * R - S / 2, S / 2, x + 2 * R - S / 2, 100 - S / 2);
  x += 2 * R;
  return { parts, width: x };
}

/** The first drawing from the identity sheet: even gaps of 11, a full-size disc, the k drawn as three separate strokes. */
export function draftMark(kind: "A" | "B" | "C" = "A"): Mark {
  const S = kind === "B" ? 13 : 16;
  const r = R - S / 2;
  const gap = 11;
  const parts: Part[] = [];
  const line = (x1: number, y1: number, x2: number, y2: number) => parts.push({ t: "line", x1, y1, x2, y2, s: S });
  let x = 0;
  line(x + S / 2, S / 2, x + S / 2, 100 - S / 2);
  parts.push({ t: "ring", cx: x + R, cy: 70, r, s: S });
  x += 2 * R + gap;
  if (kind === "A") parts.push({ t: "disc", cx: x + R, cy: 70, r: R });
  else parts.push({ t: "ring", cx: x + R, cy: 70, r, s: S });
  x += 2 * R + gap;
  parts.push({ t: "ring", cx: x + R, cy: 70, r, s: S });
  x += 2 * R + gap;
  const kw = 46;
  const st = x + S / 2;
  line(st, S / 2, st, 100 - S / 2);
  line(x + kw - S / 2, 40 + S / 2, st, 76);
  line(st + 10, 69, x + kw - S / 2, 100 - S / 2);
  x += kw + gap;
  parts.push({ t: "ring", cx: x + R, cy: 70, r, s: S });
  line(x + 2 * R - S / 2, S / 2, x + 2 * R - S / 2, 100 - S / 2);
  x += 2 * R;
  return { parts, width: x };
}

/**
 * The mark between the first drawing (t = 0) and the shipped one (t = 1): every optical fix
 * is a number that moves, so the page can morph one into the other.
 */
export function morphMark(t: number): Mark {
  const k = Math.min(Math.max(t, 0), 1);
  const l = (a: number, b: number) => a + (b - a) * k;
  const S = 16;
  const r = R - S / 2;
  const parts: Part[] = [];
  const line = (x1: number, y1: number, x2: number, y2: number) => parts.push({ t: "line", x1, y1, x2, y2, s: S });
  let x = 0;
  line(x + S / 2, S / 2, x + S / 2, 100 - S / 2);
  parts.push({ t: "ring", cx: x + R, cy: 70, r, s: S });
  x += 2 * R + l(11, 8);
  parts.push({ t: "disc", cx: x + R, cy: 70, r: l(R, R - 1) });
  x += 2 * R + l(11, 8);
  parts.push({ t: "ring", cx: x + R, cy: 70, r, s: S });
  x += 2 * R + 11;
  const kw = l(46, 44);
  const st = x + S / 2;
  line(st, S / 2, st, 100 - S / 2);
  line(x + kw - S / 2 - l(0, 1), 40 + S / 2, st, l(76, 75));
  line(st + l(10, 11), l(69, 66), x + kw - S / 2, 100 - S / 2);
  x += kw + l(11, 8);
  parts.push({ t: "ring", cx: x + R, cy: 70, r, s: S });
  line(x + 2 * R - S / 2, S / 2, x + 2 * R - S / 2, 100 - S / 2);
  x += 2 * R;
  return { parts, width: x };
}
