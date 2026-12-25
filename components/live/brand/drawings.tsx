import type React from "react";
/** SVG drawings for the bookd brand page, all from geometry.ts. */
import { BOOKD, draftMark, finalMark, morphMark, type Mark, type Part } from "./geometry";

const PAD = 2;

export function Parts({ parts, ink, accent, outline, draw }: { parts: Part[]; ink: string; accent: string; outline?: boolean; draw?: boolean }) {
  const d = draw ? { pathLength: 1, className: "bb-draw" } : {};
  return (
    <>
      {parts.map((p, i) => {
        if (p.t === "line")
          return <line key={i} {...d} style={{ "--i": i } as React.CSSProperties} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} stroke={ink} strokeWidth={outline ? 1.5 : p.s} strokeLinecap="round" />;
        if (p.t === "ring") {
          if (!outline) return <circle key={i} {...d} style={{ "--i": i } as React.CSSProperties} cx={p.cx} cy={p.cy} r={p.r} fill="none" stroke={ink} strokeWidth={p.s} transform={draw ? `rotate(-90 ${p.cx} ${p.cy})` : undefined} />;
          return (
            <g key={i} fill="none" stroke={ink} strokeWidth={1.5}>
              <circle cx={p.cx} cy={p.cy} r={p.r + p.s / 2} />
              <circle cx={p.cx} cy={p.cy} r={p.r - p.s / 2} />
            </g>
          );
        }
        return outline
          ? <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill="none" stroke={ink} strokeWidth={1.5} />
          : <circle key={i} className={draw ? "bb-pop" : undefined} style={{ "--i": i, fill: accent } as React.CSSProperties} cx={p.cx} cy={p.cy} r={p.r} />;
      })}
    </>
  );
}

export function MarkSvg({ mark = finalMark(), ink = BOOKD.ink, accent = BOOKD.accent, className, label = "bookd" }: { mark?: Mark; ink?: string; accent?: string; className?: string; label?: string }) {
  return (
    <svg className={className} viewBox={`${-PAD} ${-PAD} ${mark.width + PAD * 2} ${100 + PAD * 2}`} role="img" aria-label={label}>
      <Parts parts={mark.parts} ink={ink} accent={accent} />
    </svg>
  );
}

/** The three directions' symbols, as drawn on the identity sheet (100×100). */
export function SymbolSvg({ kind, ink = BOOKD.ink, accent = BOOKD.accent, className }: { kind: "A" | "B" | "C"; ink?: string; accent?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden>
      {kind === "A" && (<><circle cx="27" cy="50" r="21" style={{ fill: accent }} /><circle cx="73" cy="50" r="15" fill="none" stroke={ink} strokeWidth="12" /></>)}
      {kind === "B" && (<><path d="M30 12V88" stroke={ink} strokeWidth="13" strokeLinecap="round" /><circle cx="52" cy="66" r="22" fill="none" stroke={ink} strokeWidth="13" /></>)}
      {kind === "C" && (<><path d="M11 12V88M89 12V88" stroke={ink} strokeWidth="12" strokeLinecap="round" /><circle cx="26" cy="67" r="15" fill="none" stroke={ink} strokeWidth="12" /><circle cx="74" cy="67" r="15" style={{ fill: accent, stroke: accent }} strokeWidth="12" /></>)}
    </svg>
  );
}

export function AppIcon({ size, accent = BOOKD.accent }: { size: number; accent?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="bb-icon">
      <rect width="100" height="100" rx="22.5" fill={BOOKD.ink} />
      <g transform="translate(20 20) scale(0.6)">
        <circle cx="27" cy="50" r="21" style={{ fill: accent }} />
        <circle cx="73" cy="50" r="15" fill="none" stroke="#fff" strokeWidth="12" />
      </g>
    </svg>
  );
}

/** A dot in the day rail: free ring or booked disc. */
export function Dot({ booked, className }: { booked: boolean; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden>
      <circle cx="10" cy="10" r={booked ? 9 : 6.5} fill={booked ? "currentColor" : "none"} stroke="currentColor" strokeWidth={booked ? 0 : 3} />
    </svg>
  );
}

/* ---------------- construction sheet ---------------- */

/** `compact` is the phone version: tighter frame, larger type, plain numbers on the guides. */
export function Construction({ labels, compact }: { compact?: boolean; labels: { title: string; stroke: string; bowl: string; disc: string; x: string; cap: string; base: string; gaps: string } }) {
  const m = finalMark();
  const W = m.width;
  const dim = "var(--b-acc)";
  // bowl centres (b, o, o, d) for the gap row
  const bowls = m.parts.filter((p) => p.t !== "line") as Extract<Part, { cx: number }>[];
  const gapsAt: [number, number, string][] = [
    [bowls[0].cx + 30, bowls[1].cx - 30, "8"],
    [bowls[1].cx + 30, bowls[2].cx - 30, "8"],
    [bowls[2].cx + 30, bowls[2].cx + 30 + 11, "11"],
    [bowls[3].cx - 30 - 8, bowls[3].cx - 30, "8"],
  ];
  return (
    <svg className={`bb-cons ${compact ? "bb-cons--compact" : ""}`} viewBox={compact ? `-12 -48 ${W + 60} 200` : `-70 -46 ${W + 204} 210`} role="img" aria-label={labels.title}>
      {/* guide lines */}
      <g stroke="#141416" strokeOpacity="0.18" strokeWidth="1">
        {[0, 40, 100].map((y) => <line key={y} x1={compact ? -12 : -60} x2={W + (compact ? 10 : 70)} y1={y} y2={y} />)}
      </g>
      <g className="bb-cons__t" fill="#141416" fillOpacity="0.62">
        <text x={W + (compact ? 14 : 74)} y={4}>{labels.cap}</text>
        <text x={W + (compact ? 14 : 74)} y={compact ? 46 : 44}>{compact ? "60" : labels.x}</text>
        <text x={W + (compact ? 14 : 74)} y={104}>{compact ? "0" : labels.base}</text>
      </g>
      <Parts parts={m.parts} ink="#141416" accent="var(--b-acc)" draw />
      {/* stroke weight on the b stem */}
      <g className="bb-dims" style={{ stroke: dim }} strokeWidth="1.5" fill="none">
        <path d="M0 -18V-8M16 -18V-8M0 -13H16" />
        {/* bowl radius on the d */}
        <path d={`M${bowls[3].cx} 70L${bowls[3].cx + 21} ${70 - 21}L${bowls[3].cx + 34} ${27}`} />
        <circle cx={bowls[3].cx} cy={70} r="2.5" style={{ fill: dim }} />
        {/* gaps */}
        {gapsAt.map(([a, b], i) => <path key={i} d={`M${a} 124V114M${b} 124V114M${a} 119H${b}`} />)}
      </g>
      <g className="bb-cons__t bb-dims" style={{ fill: dim }}>
        <text x="-2" y="-24">{labels.stroke}</text>
        <text x={bowls[3].cx + 36} y={30}>{labels.bowl}</text>
        <text x={bowls[1].cx - 22} y={-12}>{labels.disc}</text>
        {gapsAt.map(([a, b, n], i) => <text key={i} x={(a + b) / 2} y={142} textAnchor="middle">{n}</text>)}
        <text x={compact ? -12 : -60} y={142}>{labels.gaps}</text>
      </g>
      <path className="bb-dims" d={`M${bowls[1].cx} -6V36`} style={{ stroke: dim }} strokeWidth="1.5" strokeDasharray="3 4" />
    </svg>
  );
}

/* ---------------- optical corrections: first drawing → shipped, as one continuous morph ---------------- */

export function Optics({ t, label }: { t: number; label: string }) {
  const draft = draftMark("A");
  const now = morphMark(t);
  const W = Math.max(draft.width, now.width);
  return (
    <svg className="bb-optics" viewBox={`-6 -6 ${W + 12} 112`} role="img" aria-label={label}>
      {/* the first drawing stays as a coral outline underneath, so the movement is measurable */}
      <g style={{ opacity: Math.min(t * 3, 1) }}>
        <Parts parts={draft.parts} ink={BOOKD.coral} accent="none" outline />
      </g>
      <g opacity={0.9}>
        <Parts parts={now.parts} ink="#141416" accent={BOOKD.accent} />
      </g>
    </svg>
  );
}
