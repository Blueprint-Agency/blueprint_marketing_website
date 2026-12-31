"use client";

import { useState } from "react";
import { Kinds, Stack, Tick } from "./Kinds";

export type FeedExample = { kind: string; who: string; video: string; line: string; first: string };

/** One ad in the feed and the WhatsApp message it starts. */
export default function FeedDemo({ examples }: { examples: FeedExample[] }) {
  const [pick, setPick] = useState(0);
  return (
    <div>
      <Kinds names={examples.map((e) => e.kind)} pick={pick} onPick={setPick} />
      <div className="hp-chat sp-search" aria-live="polite">
        <div className="sp-feed-top">
          <i aria-hidden="true" />
          <Stack items={examples} pick={pick}>
            {(e) => (
              <>
                <strong>{e.who}</strong>
                <span>Sponsored</span>
              </>
            )}
          </Stack>
        </div>
        <div className="sp-video">
          <Stack items={examples} pick={pick}>
            {(e) => e.video}
          </Stack>
          <svg width="58" height="58" viewBox="0 0 58 58" aria-hidden="true">
            <circle cx="29" cy="29" r="29" fill="#fff" />
            <path d="M23 18v22l18-11z" fill="#7B4BC2" />
          </svg>
        </div>
        <div className="sp-feed-act">
          <Stack items={examples} pick={pick}>
            {(e) => e.line}
          </Stack>
          <i>Send message</i>
        </div>
        <div className="sp-body sp-first">
          <p className="sp-where">Their first WhatsApp message</p>
          <Stack items={examples} pick={pick}>
            {(e) => <p className="sp-answer">{e.first}</p>}
          </Stack>
        </div>
        <div className="hp-booked">
          <Tick />
          <span>New enquiry, with the ad it came from</span>
        </div>
      </div>
      <p className="hp-note">Example ads</p>
    </div>
  );
}
