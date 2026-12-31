"use client";

import { useState } from "react";
import { Kinds, Stack, Tick } from "./Kinds";

export type Talk = { lang: string; name: string; first: string; reply: string; then: string; done: string };

/** The same late enquiry, answered in whichever language it arrives in. */
export default function LanguageDemo({ talks, saved }: { talks: Talk[]; saved: string[] }) {
  const [pick, setPick] = useState(0);
  return (
    <div>
      <Kinds
        label="Choose the customer’s language"
        lead="They write in"
        names={talks.map((t) => t.name)}
        pick={pick}
        onPick={setPick}
      />
      <div className="hp-chat sp-search">
        <div className="hp-chat-top">
          <span>Your business</span>
          <span>11:42 pm</span>
        </div>
        <div aria-live="polite">
          <Stack items={talks} pick={pick}>
            {(t) => (
              <div className="hp-chat-body" lang={t.lang}>
                <p>{t.first}</p>
                <p className="ours">{t.reply}</p>
                <span lang="en">Answered automatically</span>
                <p>{t.then}</p>
              </div>
            )}
          </Stack>
        </div>
        <div className="hp-booked">
          <Tick />
          <Stack items={talks} pick={pick}>
            {(t) => <span lang={t.lang}>{t.done}</span>}
          </Stack>
        </div>
        <p className="sp-saved">
          Saved to <strong>{saved.join(", ")}</strong>
        </p>
      </div>
      <p className="hp-note">Example conversation</p>
    </div>
  );
}
