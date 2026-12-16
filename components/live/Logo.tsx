"use client";

import { useState } from "react";

/**
 * The mark: a rounded P wearing the háček from „Vorlíček“, which is also the V.
 * P takes currentColor, the háček takes --hk. app/icon.svg holds the same shapes.
 */
export const P_PATH =
  "M18 28.25a4.75 4.75 0 0 1 4.75-4.75H32.75a13.25 13.25 0 0 1 0 26.5H28.75a1.25 1.25 0 0 0-1.25 1.25V54a4.75 4.75 0 0 1-9.5 0ZM29 33a1.5 1.5 0 0 0-1.5 1.5V39a1.5 1.5 0 0 0 1.5 1.5H32.75a3.75 3.75 0 0 0 0-7.5Z";
export const HACEK_PATH = "M22.5 8.5L32 15.8L41.5 8.5";

const stroke = { fill: "none", stroke: "var(--hk)", strokeWidth: 7.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={`logo ${className}`} viewBox="17 4 30 56" aria-hidden="true" focusable="false">
      <path fill="currentColor" fillRule="evenodd" d={P_PATH} />
      <path className="logo-hk" d={HACEK_PATH} {...stroke} />
    </svg>
  );
}

/** „Petr Vorlíček“ for the hero: real text, only the háček above c is drawn like in the mark. */
export function BigName() {
  // The hop runs to its end once started, so leaving with the mouse never cuts it short.
  const [hop, setHop] = useState(false);
  return (
    <>
      Petr{" "}
      <span className="nm" onPointerEnter={() => setHop(true)}>
        Vorlí
        <span className="nm-c">
          <span>č</span>
          <i className="nm-hk">
            <svg className={hop ? "is-hop" : ""} onAnimationEnd={() => setHop(false)} viewBox="18.75 4.75 26.5 14.8" aria-hidden="true" focusable="false">
              <path d={HACEK_PATH} {...stroke} />
            </svg>
          </i>
        </span>
        ek
      </span>
    </>
  );
}

/** The háček on its own, used as a „down“ arrow. */
export function Hacek({ className = "" }: { className?: string }) {
  return (
    <svg className={`hacek ${className}`} viewBox="18.75 4.75 26.5 14.8" aria-hidden="true" focusable="false">
      <path d={HACEK_PATH} {...stroke} />
    </svg>
  );
}
