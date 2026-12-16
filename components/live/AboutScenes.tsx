"use client";

/**
 * The large scenes behind the words in "About me", 1440 × 520 and anchored to the bottom.
 * Phones only see the middle (about 500 to 940), so everything that matters happens there.
 */
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";
import { HACEK_PATH, P_PATH } from "./Logo";

type P = { x: number; y: number };
type Frame = { x: number; y: number; dir: number; t: number; ball: number; ballX: number; run: number; p: number; cut: number[] };
type Props = { f: Frame; marks: P[]; labels: string[] };

const K = "var(--ink)";
const W = "#fff";
const T = "color-mix(in oklab, var(--c) 78%, var(--ink))";
const L = "color-mix(in oklab, var(--c) 55%, #fff)";
const BLADE = 9;
const BLADES = Math.ceil(1440 / BLADE);
const FLOOR = 452;
const RIM: P = { x: 838, y: 172 };
// Half marathon: 98 minutes, 21.1 km, and how far apart the start and the finish are drawn.
const RACE = { minutes: 98, km: 21.1, length: 3400 };

const line = (...p: P[]) => `M${p.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join("L")}`;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Ústí: the Mariánský bridge over the Elbe, Střekov castle on its rock. The car goes where you click. */
function Bridge({ f }: Props) {
  const top = { x: 596, y: 22 };
  const foot = { x: 690, y: 430 };
  return (
    <>
      <path d="M0 300Q120 210 270 262T520 250T800 280T1010 250T1240 190T1440 250V440H0Z" fill={T} />
      <path d="M1010 400L1034 214L1070 204L1078 150H1116V190L1160 196V168H1190V212L1230 236L1262 400Z" fill={K} />
      <path d="M1078 150V138H1088V146H1098V138H1108V146H1116V152Z" fill={K} />
      <path d="M1090 166H1100V180H1090Z" fill="var(--c)" />
      <path d="M0 440H1440V520H0Z" fill={L} />
      {[0, 1, 2].map((r) => (
        <path key={r} d="M-120 0q30-10 60 0t60 0t60 0t60 0" transform={`translate(${((r * 520 + f.t * (26 + r * 9)) % 1700) - 60} ${460 + r * 19})`} fill="none" stroke={W} strokeWidth="5" strokeLinecap="round" />
      ))}
      <g stroke={K} strokeWidth="4">
        {[0, 1, 2, 3, 4, 5, 6].map((n) => {
          const a = { x: top.x + (foot.x - top.x) * n * 0.07, y: top.y + (foot.y - top.y) * n * 0.07 };
          return <path key={n} d={`${line(a, { x: 1180 - n * 66, y: 384 })}${line(a, { x: 330 + n * 40, y: 384 })}`} />;
        })}
      </g>
      <path d={line(top, foot, { x: 712, y: 520 })} fill="none" stroke={K} strokeWidth="26" strokeLinejoin="round" />
      <path d="M0 390H1440" stroke={K} strokeWidth="18" />
      <g transform={`translate(${f.x.toFixed(1)} 381) scale(${f.dir} 1)`}>
        <path d="M-52-14Q-52-34-34-36L-18-58H20L38-36Q54-34 54-14V-8H-52Z" fill={W} stroke={K} strokeWidth="5" strokeLinejoin="round" />
        <path d="M-12-50H0V-36H-22ZM8-50H17L28-36H8Z" fill={K} />
        <circle cx="-28" cy="-9" r="11" fill={K} /><circle cx="28" cy="-9" r="11" fill={K} />
        <circle cx="50" cy="-24" r="4" fill="#ffd23f" />
      </g>
    </>
  );
}

const routeY = (x: number) => 320 + 74 * Math.sin(x / 96) + 40 * Math.sin(x / 251 + 1);
const ROUTE = line(...Array.from({ length: 187 }, (_, n) => ({ x: -20 + n * 8, y: routeY(-20 + n * 8) })));
const STOPS = [586, 720, 854];
/** Journeo: drag the route across the map, its stops are the versions of the app. */
function Route({ f, labels }: Props) {
  return (
    <>
      <path d="M60 520Q40 400 170 372T360 250T600 190T860 230T1050 130T1300 170T1440 100V520Z" fill={L} />
      <path d="M980 520Q1010 440 1120 430T1260 350T1440 340V520Z" fill={T} opacity="0.5" />
      <path d={ROUTE} fill="none" stroke={W} strokeWidth="14" strokeLinecap="round" strokeDasharray="2 26" />
      <clipPath id="ab-done"><rect x="-20" y="0" width={Math.max(0, f.x + 20)} height="520" /></clipPath>
      <path d={ROUTE} clipPath="url(#ab-done)" fill="none" stroke={K} strokeWidth="14" />
      {STOPS.map((x, n) => {
        const on = f.x >= x - 4;
        return (
          <g key={x} transform={`translate(${x} ${routeY(x)})`}>
            <g className="as-pin" data-on={on}>
              <path d="M0 0C-12-24-30-36-30-58A30 30 0 0 1 30-58C30-36 12-24 0 0Z" fill={on ? K : W} />
              <circle cy="-58" r="11" fill={on ? "var(--c)" : K} />
            </g>
            <text y="-112" textAnchor="middle" fill={K}>{labels[n]}</text>
          </g>
        );
      })}
      <circle cx={f.x} cy={routeY(f.x)} r="21" fill={W} stroke={K} strokeWidth="9" />
    </>
  );
}

/** The train to Prague. The city slides behind it, the poles rush past. */
function Train({ f }: Props) {
  const back = (720 - f.x) * 0.12;
  return (
    <>
      <path d={`M${-200 + back} 452V330H${60 + back}L${90 + back} 300L${120 + back} 330H${260 + back}V452Z`} fill={T} opacity="0.5" />
      <g transform={`translate(${back} 0)`} fill={T}>
        <path d="M-200 470V380Q100 330 420 330T900 300T1640 380V470Z" />
        {/* Prague castle with St. Vitus */}
        <path d="M470 330V262H590V236H612V170L622 96L632 170V196H652V170L662 96L672 170V224H700V160L716 58L732 160V224H800V262H940V330Z" />
        {/* Petřín and Žižkov towers */}
        <path d="M356 340L374 190H368V178H392V190H386L404 340H388L380 260L372 340Z" />
        <path d="M1096 350V140L1102 70L1108 140V350ZM1082 170H1122V194H1082ZM1078 226H1126V252H1078Z" />
      </g>
      <path d="M0 462H1440V520H0Z" fill={K} />
      {Array.from({ length: 8 }, (_, n) => {
        const x = (((n * 220 - f.t * 520) % 1760) + 1760) % 1760 - 160;
        return <path key={n} d={`M${x} 462V196H${x + 60}`} fill="none" stroke={K} strokeWidth="7" />;
      })}
      <path d="M0 208H1440" stroke={K} strokeWidth="3" />
      <g transform={`translate(${(f.x * 0.5 + 360 + 190).toFixed(1)} ${(Math.sin(f.t * 22) * 1.2).toFixed(2)})`}>
        {[-2, -1].map((n) => (
          <g key={n} transform={`translate(${n * 268 - 10} 0)`}>
            <rect x="-250" y="300" width="262" height="140" rx="14" fill={W} stroke={K} strokeWidth="6" />
            {[0, 1, 2, 3].map((w) => <rect key={w} x={-230 + w * 58} y="324" width="44" height="46" rx="7" fill={K} />)}
            <path d="M-247 398H9" stroke="var(--c)" strokeWidth="16" />
          </g>
        ))}
        <path d="M-260 314Q-260 300-246 300H-92Q-10 306 8 408Q12 440-14 440H-246Q-260 440-260 426Z" fill={W} stroke={K} strokeWidth="6" />
        <path d="M-257 398H4" stroke="var(--c)" strokeWidth="16" />
        <path d="M-240 324H-196V370H-240ZM-182 324H-138V370H-182ZM-120 324H-92Q-46 330-28 370H-120Z" fill={K} strokeLinejoin="round" />
        {[-760, -700, -590, -490, -430, -320, -220, -50].map((x) => <circle key={x} cx={x} cy="446" r="15" fill={K} stroke={W} strokeWidth="5" />)}
      </g>
      <path d={`M${-((f.t * 520) % 60)} 486H1500`} stroke="var(--c)" strokeWidth="6" strokeDasharray="34 26" />
    </>
  );
}

const Mark = ({ at, k }: { at: P; k: number }) => (
  <g transform={`translate(${at.x} ${at.y}) rotate(${((k * 47) % 40) - 22})`}>
    <g className="as-mark">
      <circle r="50" fill="none" stroke="#1f35e0" strokeWidth="7" />
      <g transform="scale(1.25) translate(-32 -32)" fill="#1f35e0">
        <path fillRule="evenodd" d={P_PATH} />
        <path d={HACEK_PATH} fill="none" stroke="#1f35e0" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  </g>
);
/** A proper invoice. Every click stamps it with the logo. */
function Invoice({ f, marks, labels }: Props) {
  return (
    <>
      <path d="M0 440H1440V520H0Z" fill={T} />
      <g transform="translate(-56 0) rotate(5 800 400)"><rect x="590" y="90" width="400" height="520" rx="8" fill={L} /></g>
      <g transform="translate(-56 0) rotate(-3 790 400)">
        <path d="M590 60H930L990 120V600H590Z" fill={W} />
        <path d="M930 60V120H990Z" fill={T} />
        <text x="624" y="122" fill={K} className="as-title">{labels[0]}</text>
        {labels.slice(1).map((l, n) => (
          <g key={l} transform={`translate(624 ${196 + n * 70})`}>
            <text fill={K}>{l}</text>
            <path d="M0 24H332" stroke={K} strokeWidth="3" />
            <path d="M304-10L314 0L332-20" fill="none" stroke={K} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </g>
      {marks.map((m, k) => <Mark key={k} at={m} k={k} />)}
      <g transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)})`} pointerEvents="none">
        <g className="as-tool" key={marks.length}>
          <path d="M-50-10H50V6H-50ZM-38-28H38L44-10H-44ZM-13-74H13L18-28H-18Z" fill={K} />
          <circle cy="-92" r="27" fill="#ff7a45" />
        </g>
      </g>
    </>
  );
}

/** Drag the mower. What it passes is short and slowly grows back. */
function Grass({ f }: Props) {
  let d = "";
  for (let n = 0; n < BLADES; n++) {
    const x = n * BLADE;
    const full = 108 + ((n * 37) % 46);
    const h = 16 + (full - 16) * clamp((f.t - f.cut[n]) / 9) ** 1.5;
    const sway = Math.sin(f.t * 1.6 + n * 0.35) * h * 0.07;
    d += `M${x - 6} 470L${(x + sway).toFixed(1)} ${(470 - h).toFixed(1)}L${x + 7} 470Z`;
  }
  return (
    <>
      <circle cx="1130" cy="110" r="54" fill={W} />
      <path d="M0 330Q200 250 440 300T900 290T1440 250V480H0Z" fill={T} opacity="0.55" />
      {/* The house and a tree behind the garden */}
      <path d="M560 400V250L660 170L760 250V400Z" fill={W} />
      <path d="M540 260L660 160L780 260" fill="none" stroke={K} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M636 400V318H684V400ZM590 280H622V312H590ZM698 280H730V312H698Z" fill={K} />
      <path d="M884 400V270" stroke={K} strokeWidth="16" /><circle cx="884" cy="236" r="66" fill={T} /><circle cx="926" cy="268" r="42" fill={T} />
      <path d={d} fill="#1f6b45" />
      <path d="M0 468H1440V520H0Z" fill={K} />
      <g transform={`translate(${f.x.toFixed(1)} ${(466 + Math.sin(f.t * 40) * 0.8).toFixed(1)}) scale(${f.dir} 1)`}>
        <path d="M-50-50L-128-158H-156" fill="none" stroke={K} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-66-22V-50Q-66-66-50-66H40Q66-62 70-22Z" fill="#ff7a45" stroke={K} strokeWidth="6" strokeLinejoin="round" />
        <rect x="-32" y="-94" width="54" height="30" rx="8" fill={K} />
        <circle cx="-44" cy="-17" r="19" fill={K} /><circle cx="46" cy="-17" r="19" fill={K} />
        <circle cx="-44" cy="-17" r="7" fill={W} /><circle cx="46" cy="-17" r="7" fill={W} />
      </g>
    </>
  );
}

/** Elbow or knee between two points. */
function joint(a: P, b: P, len: number, dir: number): P {
  const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const h = Math.sqrt(Math.max(0, len * len - (d / 2) ** 2));
  return { x: (a.x + b.x) / 2 + ((b.y - a.y) / d) * h * dir, y: (a.y + b.y) / 2 - ((b.x - a.x) / d) * h * dir };
}
/** A click sends the ball into the hoop. */
function Ball({ f, marks, labels }: Props) {
  const high = FLOOR - f.ball;
  const inside = Math.abs(f.ballX - RIM.x) < 8 && f.ball - 42 > RIM.y && f.ball - 42 < RIM.y + 90;
  const ball = (
    <g transform={`translate(${f.ballX.toFixed(1)} ${(f.ball - 42).toFixed(1)}) rotate(${(f.ballX * 1.1).toFixed(0)})`}>
      <circle r="42" fill="#ff7a45" stroke={K} strokeWidth="6" />
      <path d="M-42 0H42M0-42V42M-30-30Q-6 0-30 30M30-30Q6 0 30 30" fill="none" stroke={K} strokeWidth="5" />
    </g>
  );
  return (
    <>
      <path d="M0 400H1440V520H0Z" fill={T} />
      <path d="M0 424H1440M0 488H1440" stroke={W} strokeWidth="5" />
      <path d="M922 424V90" stroke={K} strokeWidth="18" />
      <rect x="896" y="10" width="20" height="176" rx="6" fill={W} stroke={K} strokeWidth="6" />
      <ellipse cx={RIM.x} cy={RIM.y} rx="56" ry="13" fill="none" stroke="#a8320e" strokeWidth="9" />
      <g textAnchor="middle" fill={K}>
        <text x="640" y="86">{labels[0]}</text>
        <text x="640" y="160" className="as-clock">{marks.length}</text>
      </g>
      <ellipse cx={f.ballX} cy={FLOOR + 8} rx={Math.max(16, 46 - high * 0.06)} ry="9" fill={K} opacity="0.35" />
      {inside && ball}
      <g transform={`translate(${RIM.x} ${RIM.y})`} fill="none">
        <path d={inside ? "M-54 2L-40 104M-28 10L-16 110M0 13V112M28 10L16 110M54 2L40 104M-49 36Q0 52 49 36M-44 70Q0 86 44 70" : "M-54 2L-32 84M-28 10L-13 92M0 13V94M28 10L13 92M54 2L32 84M-46 30Q0 46 46 30M-38 58Q0 72 38 58"} stroke={W} strokeWidth="5" strokeLinecap="round" />
        <path d="M-56 0a56 13 0 0 0 112 0" stroke="#e0491a" strokeWidth="9" />
      </g>
      {!inside && ball}
    </>
  );
}

function Runner({ run }: { run: number }) {
  const ph = run / 34;
  const hip = { x: 0, y: -108 - Math.abs(Math.sin(ph)) * 10 };
  const chest = { x: 16, y: hip.y - 74 };
  const leg = (k: number) => {
    const a = ph + k * Math.PI;
    const foot = { x: Math.sin(a) * 58, y: -8 - Math.max(0, Math.cos(a)) * 52 };
    const knee = joint(hip, foot, 59, 1);
    return (
      <>
        <path d={line(hip, knee, foot)} stroke="#f2bd95" strokeWidth="18" />
        <path d={line(hip, { x: hip.x + (knee.x - hip.x) * 0.75, y: hip.y + (knee.y - hip.y) * 0.75 })} stroke={K} strokeWidth="27" />
        <path d={line({ x: foot.x - 3, y: foot.y }, { x: foot.x + 20, y: foot.y + 2 })} stroke="#ff7a45" strokeWidth="19" />
      </>
    );
  };
  const arm = (k: number) => {
    const hand = { x: chest.x + Math.sin(ph + k * Math.PI) * 44 + 12, y: chest.y + 46 };
    return <path d={line(chest, joint(chest, hand, 35, -1), hand)} stroke="#f2bd95" strokeWidth="15" />;
  };
  const head = { x: chest.x + 14, y: chest.y - 48 };
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {arm(1)}{leg(1)}{leg(0)}
      <path d={line({ x: hip.x + 2, y: hip.y - 8 }, chest)} stroke="#1f35e0" strokeWidth="42" />
      <circle cx={head.x} cy={head.y} r="26" fill="#f2bd95" />
      <path d={`M${head.x - 27} ${head.y + 6}Q${head.x - 30} ${head.y - 30} ${head.x + 2} ${head.y - 29}T${head.x + 24} ${head.y - 8}Q${head.x - 2} ${head.y - 12} ${head.x - 12} ${head.y + 10}Z`} fill="#4b2f20" />
      {arm(0)}
    </g>
  );
}
/** The half marathon from start to finish. Dragging sets the position on the course. */
function Race({ f, labels }: Props) {
  const me = 650 + f.p * 110;
  const at = (km: number) => me + (km / RACE.km - f.p) * RACE.length;
  const back = -f.p * 700;
  const min = Math.floor(RACE.minutes * f.p + 0.001);
  const home = f.p > 0.995;
  const gate = (x: number, name: string) => (
    <g transform={`translate(${x.toFixed(1)} 0)`}>
      <path d="M-120 452V150M120 452V150" stroke={K} strokeWidth="14" />
      <rect x="-130" y="138" width="260" height="60" rx="6" fill={K} />
      <text y="178" textAnchor="middle" fill={W} className="as-gate">{name}</text>
    </g>
  );
  return (
    <>
      <g transform={`translate(${back.toFixed(1)} 0)`} fill={T} opacity="0.6">
        {Array.from({ length: 22 }, (_, n) => {
          const h = 90 + ((n * 67) % 120);
          return <path key={n} d={n % 4 === 2 ? `M${n * 104} 430V${430 - h}L${n * 104 + 48} ${390 - h}L${n * 104 + 96} ${430 - h}V430Z` : `M${n * 104} 430V${430 - h}H${n * 104 + 96}V430Z`} />;
        })}
      </g>
      <path d="M0 424H1440V520H0Z" fill={K} />
      <path d={`M${(-(f.p * RACE.length) % 80) - 80} 492H1600`} stroke={W} strokeWidth="6" strokeDasharray="46 34" />
      {[5, 10, 15, 20].map((km) => (
        <g key={km} transform={`translate(${at(km).toFixed(1)} 0)`}>
          <path d="M0 430V330" stroke={K} strokeWidth="8" />
          <rect x="-52" y="280" width="104" height="54" rx="8" fill={W} stroke={K} strokeWidth="6" />
          <text y="316" textAnchor="middle" fill={K}>{km} km</text>
        </g>
      ))}
      {gate(at(0) - 10, labels[0])}
      {gate(at(RACE.km) + 10, labels[1])}
      <g textAnchor="middle" fill={K}>
        <text x="720" y="82" className="as-clock">{Math.floor(min / 60)}:{String(min % 60).padStart(2, "0")}</text>
        <text x="720" y="118">{(RACE.km * f.p).toFixed(1).replace(".", labels[2])} km</text>
      </g>
      <ellipse cx={me} cy="462" rx="62" ry="9" fill="#000" opacity="0.35" />
      <g transform={`translate(${me.toFixed(1)} 460) scale(${f.dir * 0.9} 0.9)`}><Runner run={f.run} /></g>
      {home && Array.from({ length: 34 }, (_, n) => (
        <rect key={n} className="as-bit" x={490 + ((n * 137) % 470)} y="130" width="13" height="20" rx="2" fill={["#1f35e0", "#ff7a45", W, "#ff9ecb"][n % 4]} style={{ animationDelay: `${(n * 83) % 900}ms` }} />
      ))}
    </>
  );
}

const ALL: ((p: Props) => ReactNode)[] = [Bridge, Route, Train, Invoice, Grass, Ball, Race];

/** On phones the scroll steers: where the car, route, train, mower, ball and runner are at 0 and at 1. */
const PATHS = [[470, 980], [490, 905], [-110, 770], [0, 0], [470, 1000], [600, 600], [0, 0]];
const STAMPS: P[] = [{ x: 612, y: 440 }, { x: 738, y: 452 }, { x: 858, y: 436 }];

export default function BigScene({ i, labels, drive }: { i: number; labels: string[]; drive?: RefObject<number[]> }) {
  const svg = useRef<SVGSVGElement>(null);
  const aim = useRef({ x: 720, y: 250, at: -1e9, kick: false, held: false });
  const calm = useReducedMotion();
  const [marks, setMarks] = useState<P[]>(i === 3 && !drive ? [{ x: 812, y: 440 }] : []);
  const [f, setF] = useState<Frame>({ x: 560, y: 250, dir: 1, t: 0, ball: FLOOR, ballX: 560, run: 0, p: 0, cut: Array(BLADES).fill(-99) });

  useEffect(() => {
    let raf = 0;
    let before = performance.now();
    const start = before;
    const s = { x: 560, y: 250, dir: 1, t: 0, ball: FLOOR - 120, run: 0, v: 0, p: 0, ballX: 560, cut: Array<number>(BLADES).fill(-99) };
    const steer = () => clamp(drive?.current[i] ?? 0);
    const along = (k: number) => PATHS[i][0] + (PATHS[i][1] - PATHS[i][0]) * k;
    if (drive) {
      s.p = steer();
      s.x = s.ballX = i === 3 ? STAMPS[0].x : along(s.p);
    }
    let stamps = 0;
    let half = steer();
    let hold = 0;
    let shot: { x: number; y: number; t: number } | null = null;
    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - before) / 1000));
      before = now;
      s.t = calm ? 0 : (now - start) / 1000;
      const a = aim.current;
      const el = svg.current;
      const seen = el ? Math.min(1440, (el.clientWidth / el.clientHeight) * 520) : 1440;
      const reach = Math.min(400, seen * 0.36);
      // Nobody steering: wander across the part that is visible.
      let tx = a.x;
      let ty = a.y;
      const idle = a.held ? -1 : now - a.at - 2200;
      if (idle > 0 && !calm) {
        tx = 720 + Math.sin(s.t * 0.75 - 0.6) * reach;
        ty = 250 + Math.sin(s.t * 1.1) * 40;
      }
      const k = steer();
      if (drive) {
        const n = Math.min(3, Math.floor(k * 3.6));
        const next = STAMPS[Math.min(2, n)];
        tx = i === 3 ? next.x : along(k);
        ty = i === 3 ? next.y - 60 + 60 * Math.min(1, ((k * 3.6) % 1) * 1.6) : 250;
        if (i === 3 && n !== stamps) {
          stamps = n;
          setMarks(STAMPS.slice(0, n));
        }
        // A shot on the way in and another one before the scene leaves.
        if ([0.22, 0.62].some((x) => half < x && k >= x)) a.kick = true;
        half = k;
      }
      const was = s.x;
      const ease = calm ? 1 : 1 - Math.exp(-dt * (drive ? 11 : i === 3 ? 14 : idle > 0 ? Math.min(4.5, 0.8 + idle / 700) : 4.5));
      s.x += (tx - s.x) * ease;
      s.y += (ty - s.y) * ease;
      const dx = s.x - was;
      if (Math.abs(dx) > 0.4) s.dir = Math.sign(dx);
      if (i === 6) {
        const p = drive ? (Math.abs(k - s.p) < 0.002 ? k : s.p + (k - s.p) * ease) : clamp((s.x - 720 + reach * 0.94) / (reach * 1.88));
        if (drive && Math.abs(p - s.p) > 0.001) s.dir = Math.sign(p - s.p);
        // Legs go with the road; he jogs on the spot when the race stands still.
        s.run += Math.abs(p - s.p) * RACE.length * 0.4 + (calm ? 0 : dt * 110);
        s.p = p;
      }
      if (i === 4 && drive) {
        // Cut up to the mower, so scrolling back lets it grow again.
        for (let n = 0; n < BLADES; n++) s.cut[n] = n * BLADE < s.x + 62 ? s.t : -99;
      } else if (i === 4) {
        const from = Math.min(was, s.x) - 62;
        const to = Math.max(was, s.x) + 62;
        for (let n = Math.max(0, Math.ceil(from / BLADE)); n < BLADES && n * BLADE <= to; n++) s.cut[n] = s.t;
      }
      if (i === 5) {
        if (a.kick && !shot) {
          if (calm) setMarks((m) => [...m, RIM]);
          else shot = { x: s.ballX, y: s.ball, t: 0 };
        }
        a.kick = false;
        if (calm) {
          s.ball = FLOOR;
          s.ballX = s.x;
        } else if (shot) {
          shot.t += dt;
          const k = Math.min(1, shot.t / 0.85);
          const to = RIM.y + 30;
          s.ballX = shot.x + (RIM.x - shot.x) * k;
          // Parabola between the two heights, at least 190 above the higher one.
          s.ball = shot.y + (to - shot.y) * k - 4 * (190 + Math.abs(shot.y - to) * 0.2) * k * (1 - k);
          if (k === 1) {
            s.v = 260;
            s.x = RIM.x;
            shot = null;
            hold = 0.75;
            setMarks((m) => [...m, RIM]);
          }
        } else {
          // Straight down through the net first, then back to bouncing.
          hold -= dt;
          if (hold <= 0) s.ballX += (s.x - s.ballX) * (1 - Math.exp(-dt * 7));
          s.v += 1900 * dt;
          s.ball += s.v * dt;
          if (s.ball > FLOOR) {
            s.ball = FLOOR;
            // Never quite stops.
            s.v = -Math.max(690, Math.abs(s.v) * 0.75);
          }
        }
      }
      setF({ x: s.x, y: s.y, dir: s.dir, t: s.t, ball: s.ball, ballX: s.ballX, run: s.run, p: s.p, cut: s.cut });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [i, calm, drive]);

  // The whole panel steers, not only the drawing. Passing over it does nothing: press or drag to take over.
  // Only the stamp follows the cursor freely, because there it is the cursor.
  useEffect(() => {
    const panel = svg.current?.closest<HTMLElement>(".ab-panel");
    if (!panel || drive) return;
    const point = (e: PointerEvent): P | null => {
      const m = svg.current?.getScreenCTM();
      if (!m) return null;
      return { x: Math.min(1400, Math.max(40, (e.clientX - m.e) / m.a)), y: Math.min(470, Math.max(30, (e.clientY - m.f) / m.d)) };
    };
    const move = (e: PointerEvent) => {
      if (i !== 3 && !aim.current.held) return;
      const p = point(e);
      if (p) Object.assign(aim.current, p, { at: performance.now() });
    };
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest("button, a")) return;
      aim.current.held = true;
      move(e);
      aim.current.kick = true;
      const p = point(e);
      if (p && i === 3) setMarks((m) => [...m.slice(-23), p]);
    };
    const up = () => {
      if (!aim.current.held) return;
      aim.current.held = false;
      aim.current.at = performance.now();
    };
    panel.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    panel.addEventListener("pointerdown", down);
    return () => {
      panel.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      panel.removeEventListener("pointerdown", down);
    };
  }, [i, drive]);

  const Scene = ALL[i];
  return (
    <svg ref={svg} className="as" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" aria-hidden focusable="false">
      <Scene f={f} marks={marks} labels={labels} />
    </svg>
  );
}
