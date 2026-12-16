/**
 * The colour and style engine of bookd (src/domain/page-style.ts there), reduced to what the case study shows.
 * Same presets, same rules: text on buttons and coloured text on cards always reach at least 4.5 : 1.
 */
type Base = "svetly" | "bily" | "teply" | "tmavy" | "kava";
export type FontKey = "moderni" | "vyrazne" | "ciste" | "tezke" | "elegantni" | "kontrastni" | "plakat" | "uzke" | "retro" | "strojove";
type TextKey = "moderni" | "ciste" | "prace" | "mekke" | "knizni" | "elegantni" | "strojove";
export type RadiusKey = "ostre" | "jemne" | "oble" | "kulate";
type Options = {
  hero: "pruh" | "karta" | "barva" | "bez"; center: boolean; font: FontKey; text: TextKey; base: Base; pattern?: "mrizka" | "sit" | "pruhy";
  tint?: boolean; fill: "plna" | "zare" | "prechod" | "obrys"; round: boolean; separate: boolean; cards: "stin" | "obrys" | "posun" | "ploche"; radius: RadiusKey;
};

export const STYLES = {
  mrizka: { accent: "#e02020", hero: "bez", center: true, font: "tezke", text: "ciste", base: "svetly", pattern: "mrizka", fill: "plna", round: false, separate: true, cards: "ploche", radius: "ostre" },
  barber: { accent: "#c8a060", hero: "pruh", center: true, font: "uzke", text: "prace", base: "kava", pattern: "pruhy", fill: "zare", round: false, separate: true, cards: "posun", radius: "ostre" },
  luxus: { accent: "#e0b565", hero: "pruh", center: true, font: "elegantni", text: "elegantni", base: "kava", fill: "obrys", round: false, separate: true, cards: "obrys", radius: "ostre" },
  remeslo: { accent: "#c9704d", hero: "pruh", center: true, font: "kontrastni", text: "knizni", base: "teply", fill: "zare", round: true, separate: true, cards: "ploche", radius: "ostre" },
  terminal: { accent: "#22c55e", hero: "bez", center: true, font: "strojove", text: "strojove", base: "tmavy", pattern: "sit", fill: "obrys", round: false, separate: true, cards: "obrys", radius: "ostre" },
  ciste: { accent: "#111111", hero: "bez", center: true, font: "ciste", text: "ciste", base: "bily", fill: "plna", round: false, separate: true, cards: "obrys", radius: "jemne" },
  pastel: { accent: "#a855f7", hero: "pruh", center: true, font: "retro", text: "mekke", base: "bily", tint: true, fill: "prechod", round: true, separate: true, cards: "stin", radius: "kulate" },
  klasik: { accent: "#b4532a", hero: "karta", center: false, font: "moderni", text: "moderni", base: "svetly", fill: "plna", round: true, separate: false, cards: "stin", radius: "oble" },
  noc: { accent: "#1d4ed8", hero: "karta", center: false, font: "vyrazne", text: "moderni", base: "tmavy", fill: "zare", round: true, separate: false, cards: "obrys", radius: "oble" },
  plakat: { accent: "#c8102e", hero: "barva", center: false, font: "plakat", text: "moderni", base: "svetly", fill: "plna", round: false, separate: false, cards: "obrys", radius: "ostre" },
} satisfies Record<string, Options & { accent: string }>;
export type StyleKey = keyof typeof STYLES;

export const ACCENTS = ["#b4532a", "#c8102e", "#be185d", "#6d28d9", "#1d4ed8", "#15803d", "#8a6a1f", "#7a4b2a", "#17150f"];
export const RADIUS: Record<RadiusKey, number> = { ostre: 4, jemne: 14, oble: 24, kulate: 32 };
export const FONTS: Record<FontKey, { family: string; upper?: boolean; tracking: string; weight: number }> = {
  moderni: { family: "var(--font-onest)", tracking: "-0.03em", weight: 600 },
  vyrazne: { family: "var(--font-bricolage)", tracking: "-0.03em", weight: 700 },
  ciste: { family: "var(--font-inter)", tracking: "-0.025em", weight: 700 },
  tezke: { family: "var(--font-archivo-black)", tracking: "-0.02em", weight: 400 },
  elegantni: { family: "var(--font-playfair)", tracking: "-0.01em", weight: 700 },
  kontrastni: { family: "var(--font-dm-serif)", tracking: "0", weight: 400 },
  plakat: { family: "var(--font-oswald)", upper: true, tracking: "0", weight: 600 },
  uzke: { family: "var(--font-bebas)", upper: true, tracking: "0.01em", weight: 400 },
  retro: { family: "var(--font-righteous)", tracking: "0", weight: 400 },
  strojove: { family: "var(--font-jetbrains)", tracking: "-0.03em", weight: 700 },
};
const TEXT: Record<TextKey, { family: string; adjust?: number }> = {
  moderni: { family: "var(--font-onest)" }, ciste: { family: "var(--font-inter)" }, prace: { family: "var(--font-work)" }, mekke: { family: "var(--font-figtree)" },
  knizni: { family: "var(--font-lora)" }, elegantni: { family: "var(--font-cormorant)", adjust: 0.47 }, strojove: { family: "var(--font-jetbrains)", adjust: 0.5 },
};
const BASES: Record<Base, { dark: boolean; paper: string; surface: string; ink: string; muted: string; line: string; strong: string; hero: string; mix: number }> = {
  svetly: { dark: false, paper: "#f4f4f1", surface: "#ffffff", ink: "#141416", muted: "#66666d", line: "#ededea", strong: "#d6d6d2", hero: "#0b0b0d", mix: 0.72 },
  bily: { dark: false, paper: "#ffffff", surface: "#ffffff", ink: "#111111", muted: "#66666b", line: "#ececec", strong: "#d2d2d4", hero: "#0b0b0d", mix: 0.72 },
  teply: { dark: false, paper: "#f6f1e8", surface: "#fffdf8", ink: "#1f1b14", muted: "#6e6656", line: "#e8e1d2", strong: "#d5ccb9", hero: "#1f1b14", mix: 0.62 },
  tmavy: { dark: true, paper: "#0e0e10", surface: "#19191c", ink: "#f4f4f1", muted: "#9b9ba3", line: "#26262b", strong: "#36363c", hero: "#121214", mix: 0.32 },
  kava: { dark: true, paper: "#1a1611", surface: "#211c16", ink: "#f8f2e6", muted: "#ab9f8a", line: "#2f2820", strong: "#4b4337", hero: "#1a1611", mix: 0.3 },
};

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const y = rgb(b);
  return "#" + rgb(a).map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
const lum = (hex: string) => {
  const [r, g, b] = rgb(hex).map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
/** Moves the colour towards `to` in 4 % steps until it is readable on `bg`. */
function ensure(hex: string, bg: string, min: number, to: string) {
  for (let t = 0; t <= 1; t += 0.04) {
    const c = t ? mix(hex, to, t) : hex;
    if (contrast(c, bg) >= min) return c;
  }
  return to;
}

export function shopTheme(style: StyleKey, raw: string, font: FontKey, radius: RadiusKey) {
  const o: Options = STYLES[style];
  const b = BASES[o.base];
  const to = b.dark ? "#ffffff" : "#000000";
  let paper = o.tint ? mix(b.paper, raw, b.dark ? 0.1 : 0.08) : b.paper;
  const surface = o.cards === "ploche" && b.dark ? mix(paper, "#ffffff", 0.07) : b.surface;
  if (o.cards === "ploche" && o.base === "svetly" && !o.tint) paper = mix(b.paper, "#000000", 0.035);

  let accent: string;
  let onAccent = "#ffffff";
  if (b.dark) {
    accent = ensure(raw, surface, 3, "#ffffff");
    if (contrast("#ffffff", accent) < 4.5) onAccent = "#111113";
    accent = ensure(accent, onAccent, 4.5, "#ffffff");
  } else accent = ensure(ensure(raw, "#ffffff", 4.5, to), paper, 3, to);
  let accentText = ensure(ensure(b.dark ? raw : accent, surface, 4.5, to), paper, 4.5, to);
  const soft = b.dark ? mix(surface, accentText, 0.16) : mix(surface, accent, 0.15);
  accentText = ensure(accentText, soft, 4.5, to);

  const line = b.dark ? mix(paper, b.ink, 0.13) : mix(paper, "#000000", 0.1);
  const grid = o.pattern === "sit" ? 22 : 28;
  const r = RADIUS[radius];
  const from = b.dark ? mix(paper, raw, 0.92) : raw;
  const f = FONTS[font];
  const t = TEXT[o.text];
  const onHero = o.hero === "karta" || o.hero === "barva";
  return {
    hero: o.hero, center: o.center, separate: o.separate,
    vars: {
      "--x-paper": paper, "--x-surface": surface, "--x-ink": b.ink, "--x-line": b.line,
      "--x-muted": ensure(ensure(b.muted, paper, 4.5, to), surface, 4.5, to),
      "--x-accent": accent, "--x-on": onAccent, "--x-text": accentText, "--x-soft": soft,
      "--x-hero": o.hero === "barva" ? accent : mix(b.hero, accent, b.mix),
      "--x-head": o.hero === "barva" ? onAccent : onHero ? "#ffffff" : b.ink,
      "--x-chip": onHero ? "#ffffff26" : mix(paper, b.ink, b.dark ? 0.11 : 0.08),
      "--x-banner": `linear-gradient(115deg, ${from}, ${mix(from, paper, b.dark ? 0.62 : 0.68)})`,
      "--x-pattern": o.pattern === "pruhy"
        ? `linear-gradient(45deg, transparent calc(50% - 0.6px), ${line} calc(50% - 0.5px), ${line} calc(50% + 0.5px), transparent calc(50% + 0.6px)) 0 0 / 22px 22px`
        : o.pattern ? `linear-gradient(${line} 1px, transparent 1px) 0 0 / ${grid}px ${grid}px, linear-gradient(90deg, ${line} 1px, transparent 1px) 0 0 / ${grid}px ${grid}px` : "none",
      "--x-btn": o.fill === "obrys" ? paper : o.fill === "prechod" ? `linear-gradient(105deg, ${accent}, ${mix(accent, onAccent === "#ffffff" ? "#000000" : "#ffffff", 0.24)})` : accent,
      "--x-btn-text": o.fill === "obrys" ? accentText : onAccent,
      "--x-btn-shadow": o.fill === "obrys" ? `inset 0 0 0 1.5px ${accentText}` : o.fill === "plna" ? "none" : `0 10px 26px -10px ${accent}`,
      "--x-card": o.cards === "stin" ? "0 1px 0 #1414160a, 0 12px 32px -12px #14141624" : o.cards === "obrys" ? `0 0 0 1px ${b.strong}` : o.cards === "posun" ? `0 0 0 1px ${b.strong}, 5px 5px 0 0 ${mix(paper, raw, 0.28)}` : "none",
      "--x-r": `${r}px`, "--x-r-btn": o.round ? "99px" : `${Math.min(r, 12)}px`,
      "--x-font": f.family, "--x-case": f.upper ? "uppercase" : "none", "--x-track": f.tracking, "--x-weight": String(f.weight),
      "--x-body": t.family, "--x-adjust": t.adjust ? String(t.adjust) : "none",
    } as Record<string, string>,
  };
}
