"use client";

import { useState } from "react";
import { Kinds, Stack } from "./Kinds";

/** `parts` answer ASKS in the same order. The last one is always the button. */
export type SiteExample = { kind: string; url: string; parts: [string, string, string] };
const ASKS = ["What do you do?", "Where are you?", "Can I trust you?", "How do I ask?"];

/** What a visitor wants to know, and the part of the page that answers it. */
export default function SiteDemo({ examples }: { examples: SiteExample[] }) {
  const [pick, setPick] = useState(0);
  return (
    <div>
      <Kinds names={examples.map((e) => e.kind)} pick={pick} onPick={setPick} />
      <div className="sp-asks">
        <div className="sp-url">
          <i />
          <i />
          <i />
          <Stack items={examples} pick={pick}>
            {(e) => e.url}
          </Stack>
        </div>
        <dl aria-live="polite">
          {ASKS.map((ask, n) => (
            <div key={ask}>
              <dt>{ask}</dt>
              <dd data-part={n}>
                {n < 3 ? (
                  <Stack items={examples} pick={pick}>
                    {(e) => e.parts[n]}
                  </Stack>
                ) : (
                  <span>WhatsApp us</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="hp-note">Example page</p>
    </div>
  );
}
