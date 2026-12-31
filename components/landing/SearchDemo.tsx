"use client";

import { useState } from "react";
import { SEARCHES } from "@/lib/seo-page";

/** One search, the two places it can find you, and the enquiry it ends in. All
    four examples are stacked in one cell, so choosing another never moves the page. */
export default function SearchDemo() {
  const [pick, setPick] = useState(0);
  const each = (show: (s: (typeof SEARCHES)[number]) => React.ReactNode) => (
    <div className="sp-stack">
      {SEARCHES.map((s, i) => (
        <div key={s.kind} data-off={i !== pick || undefined}>
          {show(s)}
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <div role="group" aria-label="Choose your kind of business" className="hp-kinds">
        <span className="hp-irun">I run a</span>
        {SEARCHES.map((s, i) => (
          <button key={s.kind} type="button" className="hp-pill" aria-pressed={i === pick} onClick={() => setPick(i)}>
            {s.kind}
          </button>
        ))}
      </div>

      <div className="hp-chat sp-search">
        <div className="sp-top">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M8.5 2.5a6 6 0 100 12 6 6 0 000-12zM13 13l5 5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          </svg>
          {each((s) => s.query)}
        </div>
        <div className="sp-body" aria-live="polite">
          <p className="sp-where">On Google</p>
          <div className="sp-hit">
            {each((s) => (
              <>
                <span>{s.who}</span>
                <strong>{s.title}</strong>
                <span>{s.line}</span>
              </>
            ))}
          </div>
          <div className="sp-rest" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <p className="sp-where">In an AI answer</p>
          {each((s) => (
            <>
              <p className="sp-ask">{s.ask}</p>
              <p className="sp-answer">{s.answer}</p>
            </>
          ))}
        </div>
        <div className="hp-booked">
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <circle cx="13" cy="13" r="13" fill="#0E7A5A" />
            <path d="M7.5 13.4l3.7 3.7 7.3-7.6" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>New enquiry on WhatsApp</span>
        </div>
      </div>
      <p className="hp-note">Example searches</p>
    </div>
  );
}
