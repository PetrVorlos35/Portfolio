"use client";

/** Splitee in miniature: real equal split in integer cents, real netting. */
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const PEOPLE = [
  { name: "Adam", color: "#c2410c" },
  { name: "Bára", color: "#0f766e" },
  { name: "Cyril", color: "#7e22ce" },
  { name: "Dana", color: "#1d4ed8" },
];
const COPY = {
  cs: {
    who: "Kdo platil",
    what: "Za co, dělí se rovným dílem",
    items: ["Pizza", "Benzín", "Lístky", "Kafe"],
    sends: "pošle",
    settle: "Vyrovnat",
    even: "Všichni jsou vyrovnaní. Přidejte výdaj.",
    log: "Zapsané výdaje",
    reset: "Smazat vše",
    list: "Kdo komu kolik",
  },
  en: {
    who: "Who paid",
    what: "What for, split equally",
    items: ["Pizza", "Petrol", "Tickets", "Coffee"],
    sends: "pays",
    settle: "Settle",
    even: "Everyone is even. Add an expense.",
    log: "Logged expenses",
    reset: "Clear all",
    list: "Who owes whom",
  },
};
const PRICES = [64900, 120000, 89000, 18700];

type Entry = { id: number; by: number; item?: number; to?: number; amount: number };

function balances(log: Entry[]) {
  const b = PEOPLE.map(() => 0);
  for (const e of log) {
    b[e.by] += e.amount;
    if (e.to !== undefined) b[e.to] -= e.amount;
    else {
      const base = Math.floor(e.amount / b.length);
      const rest = e.amount - base * b.length;
      // Leftover cents go to the first people in order, so nothing is lost.
      b.forEach((_, i) => (b[i] -= base + (i < rest ? 1 : 0)));
    }
  }
  return b;
}
function transfers(bal: number[]) {
  const b = [...bal];
  const out: { from: number; to: number; amount: number }[] = [];
  for (;;) {
    const from = b.indexOf(Math.min(...b));
    const to = b.indexOf(Math.max(...b));
    const amount = Math.min(-b[from], b[to]);
    if (amount <= 0) return out;
    out.push({ from, to, amount });
    b[from] += amount;
    b[to] -= amount;
  }
}

export default function SplitDemo() {
  const { language } = useLanguage();
  const c = COPY[language];
  const [by, setBy] = useState(1);
  const [log, setLog] = useState<Entry[]>([
    { id: 1, by: 0, item: 1, amount: PRICES[1] },
    { id: 2, by: 2, item: 0, amount: PRICES[0] },
  ]);
  const money = (n: number) =>
    (n / 100).toLocaleString(language, { minimumFractionDigits: n % 100 ? 2 : 0, maximumFractionDigits: 2 }) + " Kč";
  const bal = useMemo(() => balances(log), [log]);
  const debts = useMemo(() => transfers(bal), [bal]);
  const add = (e: Omit<Entry, "id">) => setLog((l) => [...l, { ...e, id: (l.at(-1)?.id ?? 0) + 1 }]);

  return (
    <div className="sd">
      <div className="sd-in">
        <h3>{c.who}</h3>
        <div className="sd-people">
          {PEOPLE.map((p, i) => (
            <button key={p.name} aria-pressed={by === i} onClick={() => setBy(i)}>
              <i style={{ color: p.color }}>{p.name[0]}</i>
              {p.name}
              <small>
                {bal[i] > 0 ? "+" : ""}
                {money(bal[i])}
              </small>
            </button>
          ))}
        </div>
        <h3>{c.what}</h3>
        <div className="sd-items">
          {c.items.map((n, i) => (
            <button key={n} onClick={() => add({ by, item: i, amount: PRICES[i] })}>
              {n} <b>{money(PRICES[i])}</b>
            </button>
          ))}
        </div>
        <div className="sd-log">
          <h3>{c.log}</h3>
          {log.length > 0 && <button onClick={() => setLog([])}>{c.reset}</button>}
          <ul>
            {log
              .slice(-3)
              .reverse()
              .map((e) => (
                <li key={e.id}>
                  <span>
                    {PEOPLE[e.by].name}{e.to === undefined ? `: ${c.items[e.item!]}` : ` → ${PEOPLE[e.to].name}`}
                  </span>
                  <b>{money(e.amount)}</b>
                </li>
              ))}
          </ul>
        </div>
      </div>
      <div className="sd-out" aria-live="polite">
        <h3>{c.list}</h3>
        <AnimatePresence mode="popLayout" initial={false}>
          {debts.map((d) => (
            <motion.div
              layout
              key={`${d.from}-${d.to}`}
              className="sd-stub"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ x: 120, rotate: 9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
            >
              <div>
                <p>
                  <i style={{ color: PEOPLE[d.from].color }}>{PEOPLE[d.from].name[0]}</i>
                  {PEOPLE[d.from].name} {c.sends}: {PEOPLE[d.to].name}
                </p>
                <strong>{money(d.amount)}</strong>
              </div>
              <button onClick={() => add({ by: d.from, to: d.to, amount: d.amount })}>{c.settle}</button>
            </motion.div>
          ))}
        </AnimatePresence>
        {debts.length === 0 && <p className="sd-even">{c.even}</p>}
      </div>
    </div>
  );
}
