"use client";

/** Journeo in miniature: pick cities, watch the route draw, let it find the shortest order. */
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useTicker } from "./useTicker";

// x/y come from the same conic projection as public/redesign/evropa.svg.
type City = { id: string; cs: string; en: string; lon: number; lat: number; x: number; y: number; wide?: boolean };
// `wide` cities only fit on larger screens, on phones they would overlap or fall off the edge.
const CITIES: City[] = [
  { id: "praha", cs: "Praha", en: "Prague", lon: 14.42, lat: 50.09, x: 687, y: 405 },
  { id: "viden", cs: "Vídeň", en: "Vienna", lon: 16.37, lat: 48.21, x: 742, y: 476 },
  { id: "benatky", cs: "Benátky", en: "Venice", lon: 12.33, lat: 45.44, x: 637, y: 591 },
  { id: "berlin", cs: "Berlín", en: "Berlin", lon: 13.4, lat: 52.52, x: 658, y: 309 },
  { id: "kodan", cs: "Kodaň", en: "Copenhagen", lon: 12.57, lat: 55.68, x: 636, y: 183 },
  { id: "amsterdam", cs: "Amsterdam", en: "Amsterdam", lon: 4.9, lat: 52.37, x: 452, y: 310 },
  { id: "pariz", cs: "Paříž", en: "Paris", lon: 2.35, lat: 48.86, x: 374, y: 443 },
  { id: "rim", cs: "Řím", en: "Rome", lon: 12.5, lat: 41.9, x: 645, y: 732 },
  { id: "krakov", cs: "Krakov", en: "Kraków", lon: 19.94, lat: 50.06, x: 828, y: 395 },
  { id: "budapest", cs: "Budapešť", en: "Budapest", lon: 19.04, lat: 47.5, x: 816, y: 498 },
  { id: "split", cs: "Split", en: "Split", lon: 16.44, lat: 43.51, x: 757, y: 663 },
  { id: "lyon", cs: "Lyon", en: "Lyon", lon: 4.84, lat: 45.76, x: 429, y: 572 },
  { id: "london", cs: "Londýn", en: "London", lon: -0.13, lat: 51.51, x: 325, y: 330, wide: true },
  { id: "brussels", cs: "Brusel", en: "Brussels", lon: 4.35, lat: 50.85, x: 433, y: 369 },
  { id: "barcelona", cs: "Barcelona", en: "Barcelona", lon: 2.17, lat: 41.39, x: 335, y: 738 },
  { id: "marseille", cs: "Marseille", en: "Marseille", lon: 5.37, lat: 43.3, x: 437, y: 671 },
  { id: "ajaccio", cs: "Ajaccio", en: "Ajaccio", lon: 8.74, lat: 41.92, x: 533, y: 731, wide: true },
  { id: "munich", cs: "Mnichov", en: "Munich", lon: 11.58, lat: 48.14, x: 615, y: 484, wide: true },
  { id: "gothenburg", cs: "Göteborg", en: "Gothenburg", lon: 11.97, lat: 57.71, x: 621, y: 102 },
  { id: "gdańsk", cs: "Gdaňsk", en: "Gdańsk", lon: 18.65, lat: 54.35, x: 778, y: 228 },
  { id: "warsaw", cs: "Varšava", en: "Warsaw", lon: 21.01, lat: 52.23, x: 844, y: 306 },
  { id: "riga", cs: "Riga", en: "Riga", lon: 24.11, lat: 56.95, x: 886, y: 108 },
  { id: "belgrade", cs: "Bělehrad", en: "Belgrade", lon: 20.46, lat: 44.79, x: 867, y: 601, wide: true },
  { id: "tirana", cs: "Tirana", en: "Tirana", lon: 19.82, lat: 41.33, x: 865, y: 740 },
  { id: "dublin", cs: "Dublin", en: "Dublin", lon: -6.26, lat: 53.35, x: 192, y: 231, wide: true },
  { id: "edinburgh", cs: "Edinburgh", en: "Edinburgh", lon: -3.19, lat: 55.95, x: 283, y: 143, wide: true },
  { id: "bordeaux", cs: "Bordeaux", en: "Bordeaux", lon: -0.58, lat: 44.84, x: 274, y: 591, wide: true },
  { id: "madrid", cs: "Madrid", en: "Madrid", lon: -3.7, lat: 40.42, x: 154, y: 749, wide: true },
  { id: "zurich", cs: "Curych", en: "Zurich", lon: 8.54, lat: 47.37, x: 534, y: 514, wide: true },
  { id: "hamburg", cs: "Hamburk", en: "Hamburg", lon: 9.99, lat: 53.55, x: 576, y: 269, wide: true },
  { id: "vilnius", cs: "Vilnius", en: "Vilnius", lon: 25.28, lat: 54.69, x: 928, y: 193, wide: true },
  { id: "sofia", cs: "Sofie", en: "Sofia", lon: 23.32, lat: 42.7, x: 960, y: 672, wide: true },
  { id: "dubrovnik", cs: "Dubrovník", en: "Dubrovnik", lon: 18.09, lat: 42.65, x: 808, y: 693, wide: true },
];
const get = (id: string) => CITIES.find((c) => c.id === id)!;

const COPY = {
  cs: {
    total: "vzdušnou čarou tam i zpět",
    best: "Zkrátit trasu",
    saved: (n: number) => `Ušetřeno ${n.toLocaleString("cs")} km`,
    already: "Kratší pořadí už neznám",
    clear: "Začít znovu",
    add: (n: string) => `Přidat do trasy: ${n}`,
    remove: (n: string) => `Odebrat z trasy: ${n}`,
    map: "Mapa Evropy. Klikáním na města skládáte trasu.",
  },
  en: {
    total: "round trip as the crow flies",
    best: "Shorten the route",
    saved: (n: number) => `${n.toLocaleString("en")} km saved`,
    already: "I can't find a shorter order",
    clear: "Start over",
    add: (n: string) => `Add to route: ${n}`,
    remove: (n: string) => `Remove from route: ${n}`,
    map: "Map of Europe. Click cities to build a route.",
  },
};

function km(a: City, b: City) {
  const r = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
    Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
const length = (ids: string[]) => ids.reduce((s, id, i) => s + km(get(id), get(ids[(i + 1) % ids.length])), 0);

/**
 * Shortens the loop: starts from the current order and from a nearest-neighbour
 * tour out of every city, then reverses and moves stretches until nothing helps.
 * Works on indices and a distance table so 30+ cities don't freeze the page.
 */
function shorten(ids: string[]) {
  const n = ids.length;
  const d = ids.map((a) => ids.map((b) => km(get(a), get(b))));
  const len = (t: number[]) => t.reduce((s, c, i) => s + d[c][t[(i + 1) % n]], 0);

  const improve = (t: number[]) => {
    for (let better = true; better; ) {
      better = false;
      for (let i = 1; i < n; i++)
        for (let j = 1; j < n; j++) {
          const c = t[i];
          const before = t[i - 1];
          const after = t[(i + 1) % n];
          const end = t[(j + 1) % n];
          if (j > i && d[before][t[j]] + d[c][end] < d[before][c] + d[t[j]][end] - 0.01) {
            t.splice(i, j - i + 1, ...t.slice(i, j + 1).reverse());
            better = true;
          } else if (j !== i && j !== i - 1) {
            const gain = d[before][c] + d[c][after] - d[before][after];
            if (d[t[j]][c] + d[c][end] - d[t[j]][end] < gain - 0.01) {
              t.splice(i, 1);
              t.splice(j > i ? j : j + 1, 0, c);
              better = true;
            }
          }
        }
    }
    return t;
  };

  const starts = [ids.map((_, i) => i)];
  for (let s = 0; s < n; s++) {
    const tour = [s];
    while (tour.length < n) {
      const from = d[tour[tour.length - 1]];
      let next = -1;
      for (let k = 0; k < n; k++) if (!tour.includes(k) && (next < 0 || from[k] < from[next])) next = k;
      tour.push(next);
    }
    const at = tour.indexOf(0);
    starts.push([...tour.slice(at), ...tour.slice(0, at)]);
  }
  const best = starts.map(improve).reduce((a, b) => (len(b) < len(a) - 0.5 ? b : a));
  return best.map((i) => ids[i]);
}

export default function RouteDemo({ note }: { note: string }) {
  const { language } = useLanguage();
  const c = COPY[language];
  const calm = useReducedMotion();
  const [route, setRoute] = useState(["praha", "split", "amsterdam", "viden", "pariz", "benatky"]);
  const [msg, setMsg] = useState("");
  const total = Math.round(length(route));
  const shown = useTicker(total);

  const d = useMemo(() => {
    if (route.length < 2) return "";
    const pts = [...route, route[0]].map(get);
    return pts
      .slice(1)
      .map((p, i) => {
        const a = pts[i];
        // Every leg bows a little to its left, like a flight path.
        const mx = (a.x + p.x) / 2 + (p.y - a.y) * 0.14;
        const my = (a.y + p.y) / 2 - (p.x - a.x) * 0.14;
        return `${i ? "" : `M${a.x} ${a.y}`}Q${mx} ${my} ${p.x} ${p.y}`;
      })
      .join("");
  }, [route]);

  const toggle = (id: string) => {
    setMsg("");
    if (id === "praha") return;
    setRoute((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));
  };

  return (
    <div className="rd">
      <div className="rd-map" role="group" aria-label={c.map}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/redesign/evropa.svg" alt="" draggable={false} />
        <svg viewBox="0 0 1200 900" aria-hidden>
          {d && (
            <>
              <motion.path
                key={d}
                d={d}
                className="rd-line"
                initial={{ pathLength: calm ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
              />
              {!calm && (
                <g key={`p${d}`} className="rd-plane">
                  <path d="M16 0L-9 -10L-4 0L-9 10Z" />
                  <animateMotion dur={`${Math.max(5, total / 320)}s`} repeatCount="indefinite" rotate="auto" path={d} />
                </g>
              )}
            </>
          )}
        </svg>
        {CITIES.map((x) => {
          const at = route.indexOf(x.id);
          const name = x[language];
          return (
            <button
              key={x.id}
              className={`rd-city ${x.wide ? "is-wide" : ""}`}
              aria-pressed={at >= 0}
              aria-label={at >= 0 ? c.remove(name) : c.add(name)}
              onClick={() => toggle(x.id)}
              disabled={x.id === "praha"}
              style={{ left: `${x.x / 12}%`, top: `${x.y / 9}%` }}
            >
              <b>{at >= 0 ? at + 1 : ""}</b>
              <span>{name}</span>
            </button>
          );
        })}
      </div>
      <div className="rd-bar">
        <p className="rd-total">
          <strong>{Math.round(shown).toLocaleString(language)} km</strong>
          <span>{c.total}</span>
        </p>
        <div className="rd-actions">
          <button
            className="lv-btn lv-btn--solid"
            disabled={route.length < 4}
            onClick={() => {
              const next = shorten(route);
              const diff = total - Math.round(length(next));
              setMsg(diff > 0 ? c.saved(diff) : c.already);
              setRoute(next);
            }}
          >
            {c.best}
          </button>
          <button
            className="lv-btn"
            onClick={() => {
              setRoute(["praha"]);
              setMsg("");
            }}
          >
            {c.clear}
          </button>
        </div>
        <p className="rd-msg" aria-live="polite">
          {msg || note}
        </p>
      </div>
    </div>
  );
}
