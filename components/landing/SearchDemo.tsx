"use client";

import { useState } from "react";
import { SEARCHES } from "@/lib/seo-page";
import { Glass, Kinds, Stack, Tick } from "./Kinds";

/** One search, the two places it can find you, and the enquiry it ends in. */
export default function SearchDemo() {
  const [pick, setPick] = useState(0);
  return (
    <div>
      <Kinds names={SEARCHES.map((s) => s.kind)} pick={pick} onPick={setPick} />
      <div className="hp-chat sp-search">
        <div className="sp-top">
          <Glass />
          <Stack items={SEARCHES} pick={pick}>
            {(s) => s.query}
          </Stack>
        </div>
        <div className="sp-body" aria-live="polite">
          <p className="sp-where">On Google</p>
          <div className="sp-hit">
            <Stack items={SEARCHES} pick={pick}>
              {(s) => (
                <>
                  <span>{s.who}</span>
                  <strong>{s.title}</strong>
                  <span>{s.line}</span>
                </>
              )}
            </Stack>
          </div>
          <div className="sp-rest" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <p className="sp-where">In an AI answer</p>
          <Stack items={SEARCHES} pick={pick}>
            {(s) => (
              <>
                <p className="sp-ask">{s.ask}</p>
                <p className="sp-answer">{s.answer}</p>
              </>
            )}
          </Stack>
        </div>
        <div className="hp-booked">
          <Tick />
          <span>New enquiry on WhatsApp</span>
        </div>
      </div>
      <p className="hp-note">Example searches</p>
    </div>
  );
}
