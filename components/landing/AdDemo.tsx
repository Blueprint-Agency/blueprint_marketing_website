"use client";

import { useState } from "react";
import { Glass, Kinds, Stack, Tick } from "./Kinds";

export type AdExample = { kind: string; query: string; who: string; ad: string; line: string; page: string };

/** One search, the ad on top of it, and the page that says the same thing. */
export default function AdDemo({ examples }: { examples: AdExample[] }) {
  const [pick, setPick] = useState(0);
  return (
    <div>
      <Kinds names={examples.map((e) => e.kind)} pick={pick} onPick={setPick} />
      <div className="hp-chat sp-search">
        <div className="sp-top sp-orange">
          <Glass />
          <Stack items={examples} pick={pick}>
            {(e) => e.query}
          </Stack>
        </div>
        <div className="sp-body" aria-live="polite">
          <p className="sp-where">Your ad, above the free results</p>
          <div className="sp-hit sp-ad">
            <Stack items={examples} pick={pick}>
              {(e) => (
                <>
                  <span>
                    <b>Sponsored</b> {e.who}
                  </span>
                  <strong>{e.ad}</strong>
                  <span>{e.line}</span>
                </>
              )}
            </Stack>
          </div>
          <p className="sp-where sp-next">The page it opens</p>
          <div className="sp-site">
            <Stack items={examples} pick={pick}>
              {(e) => (
                <>
                  <strong>{e.ad}</strong>
                  <span>{e.page}</span>
                </>
              )}
            </Stack>
            <i>WhatsApp us</i>
          </div>
        </div>
        <div className="hp-booked">
          <Tick />
          <span>New enquiry, with the ad and search it came from</span>
        </div>
      </div>
      <p className="hp-note">Example ads</p>
    </div>
  );
}
