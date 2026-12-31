"use client";

import Link from "next/link";
import { useState } from "react";

export type Problem = { says: string; why: string; start: [name: string, line: string, href: string][] };

/** Pick the problem, see where to start. The long version is the quiz below it. */
export default function Finder({ problems }: { problems: Problem[] }) {
  const [pick, setPick] = useState(0);
  return (
    <div className="hp-chat">
      <p className="sp-top">Which one sounds like you?</p>
      <div role="group" aria-label="Choose your problem" className="sp-finder">
        {problems.map((p, i) => (
          <button key={p.says} type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>
            {p.says}
          </button>
        ))}
      </div>
      <div className="sp-stack sp-start" aria-live="polite">
        {problems.map((p, i) => (
          <div key={p.says} data-off={i !== pick || undefined}>
            <p>{p.why}</p>
            {p.start.map(([name, line, href]) => (
              <Link key={name} href={href}>
                <strong>{name}</strong>
                <span>{line}</span>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
