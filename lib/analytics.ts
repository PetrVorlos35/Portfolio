// Own, cookie-less visit tracking. Events go to /_s/e, which Caddy on the VPS
// hands to the `stats` service (data lives in MariaDB, shown in the VPS panel).
// No cookies and no stored IPs, so no consent banner is needed.
//
// Opt out on your own devices: open the site once with ?notrack=1 (?notrack=0 undoes it).

type Props = Record<string, string | number | boolean>;

const ENDPOINT = "/_s/e";
const OPT_OUT_KEY = "vorlos:notrack";

let firstView = true;

export function optedOut(): boolean {
  try {
    const flag = new URLSearchParams(window.location.search).get("notrack");
    if (flag === "1") localStorage.setItem(OPT_OUT_KEY, "1");
    if (flag === "0") localStorage.removeItem(OPT_OUT_KEY);
    return localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
}

function send(name: string, props?: Props) {
  if (typeof window === "undefined" || process.env.NODE_ENV !== "production" || optedOut()) return;

  const search = new URLSearchParams(window.location.search);
  const body = JSON.stringify({
    n: name,
    u: window.location.pathname,
    // Only the landing view carries the referrer; client-side navigations
    // would otherwise repeat the original external referrer on every page.
    r: firstView ? document.referrer || undefined : undefined,
    s: firstView ? search.get("utm_source") ?? search.get("ref") ?? undefined : undefined,
    w: window.innerWidth,
    p: props,
  });
  if (name === "pageview") firstView = false;

  // text/plain keeps sendBeacon a "simple" request.
  const sent = navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "text/plain" }));
  if (!sent) fetch(ENDPOINT, { method: "POST", body, keepalive: true }).catch(() => {});
}

export const pageview = () => send("pageview");
export const track = (name: string, props?: Props) => send(name, props);
