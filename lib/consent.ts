// Heatmaps and recordings by Microsoft Clarity. Nothing is loaded before the visitor agrees.
// Results are at clarity.microsoft.com, project "Portfolio"; the ID is public.
import { optedOut } from "./analytics";

const CLARITY_ID = "zu5jbitb5d";
const KEY = "vorlos:consent";
const CHANGE = "vorlos:consent-change";
const DAY = 864e5;
// Clarity treats consent as valid for 9 months. After a refusal we leave people alone for half a year.
const VALID = { granted: 270 * DAY, denied: 182 * DAY };

export type Choice = keyof typeof VALID;

/** "off" means that this device opted out with ?notrack=1. */
export function choice(): Choice | "unset" | "off" {
  if (optedOut()) return "off";
  try {
    const [value, at] = (localStorage.getItem(KEY) ?? "").split(":");
    if ((value === "granted" || value === "denied") && Date.now() - Number(at) < VALID[value]) return value;
    return "unset";
  } catch {
    return "off";
  }
}

export function onChoice(run: () => void) {
  window.addEventListener(CHANGE, run);
  return () => window.removeEventListener(CHANGE, run);
}

export function decide(value: Choice) {
  const before = choice();
  try {
    localStorage.setItem(KEY, `${value}:${Date.now()}`);
  } catch {}
  if (before === "granted" && value === "denied") {
    // Clarity drops its cookies on this call; the reload then gets rid of the running script.
    clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
    for (const name of ["_clck", "_clsk"])
      for (const domain of ["", `; domain=.${location.hostname.replace(/^www\./, "")}`])
        document.cookie = `${name}=; path=/; max-age=0${domain}`;
    window.location.reload();
    return;
  }
  window.dispatchEvent(new Event(CHANGE));
}

type Clarity = ((...args: unknown[]) => void) & { q?: unknown[] };

export function clarity(...args: unknown[]) {
  (window as unknown as { clarity?: Clarity }).clarity?.(...args);
}

/** Loads Clarity once. Recordings are for the live site only, so development skips it. */
export function startClarity(language: string) {
  const w = window as unknown as { clarity?: Clarity };
  if (process.env.NODE_ENV !== "production" || choice() !== "granted") return;
  if (!w.clarity) {
    // Calls wait in a queue until the script arrives, so the consent is its first message.
    const queue: Clarity = (...args) => { (queue.q ??= []).push(args); };
    w.clarity = queue;
    clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
    document.head.append(script);
  }
  // Czech and English have different text lengths, so their heatmaps need to be told apart.
  clarity("set", "language", language);
}
