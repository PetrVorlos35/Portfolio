import type { CSSProperties, ReactNode } from "react";

/** An iPhone drawn in CSS at real proportions (71.5 × 149.6 mm): frame, side buttons, island, status bar. */
export default function Phone({ label, className = "", style, children }: { label: string; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={`ip ${className}`} role="group" aria-label={label} style={style}>
      <i className="ip-key ip-key--action" aria-hidden />
      <i className="ip-key ip-key--up" aria-hidden />
      <i className="ip-key ip-key--down" aria-hidden />
      <i className="ip-key ip-key--side" aria-hidden />
      <div className="ip-screen">
        <div className="ip-status" aria-hidden>
          <span>9:41</span>
          <i />
          <span>
            <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
            <svg viewBox="0 0 17 12"><path d="M8.5 2.4c2.3 0 4.4.9 6 2.4l1.2-1.2A10.300 10.300 0 0 0 8.500.7 10.300 10.300 0 0 0 1.300 3.600l1.200 1.200a8.600 8.600 0 0 1 6-2.400Zm0 3.800c1.300 0 2.500.5 3.400 1.300l1.200-1.200a6.700 6.700 0 0 0-9.200 0l1.200 1.200c.9-.8 2.100-1.300 3.400-1.300Zm2 2.800a3 3 0 0 0-4 0l2 2.100 2-2.100Z" /></svg>
            <svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="22" height="11" rx="3.500" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="19" height="8" rx="2.200" /><path d="M24 4v4c.9-.3 1.500-1.100 1.500-2S24.900 4.300 24 4Z" opacity=".5" /></svg>
          </span>
        </div>
        {children}
        <i className="ip-home" aria-hidden />
      </div>
    </div>
  );
}
