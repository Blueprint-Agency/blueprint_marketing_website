"use client";

import { useState } from "react";
import { Kinds, Stack } from "./Kinds";

/** Each pair: how it is done today, and the part of the system that takes over. */
export type ToolsExample = { kind: string; pairs: [string, string][] };

const STREAMS = [50, 150, 250, 350].map((y) => {
  const to = 176 + (y - 50) / 7;
  return [`M0 ${y - 5}C56 ${y - 5} 44 ${to} 100 ${to}`, `M0 ${y + 5}C52 ${y + 5} 40 ${to + 6} 100 ${to + 6}`];
});

export default function ToolsDemo({ examples }: { examples: ToolsExample[] }) {
  const [pick, setPick] = useState(0);
  return (
    <div>
      <Kinds names={examples.map((e) => e.kind)} pick={pick} onPick={setPick} />
      <div className="hp-demo sp-tools">
        <ul className="hp-sources">
          {[0, 1, 2, 3].map((n) => (
            <li key={n} className="hp-source">
              <Stack items={examples} pick={pick}>
                {(e) => e.pairs[n][0]}
              </Stack>
            </li>
          ))}
        </ul>
        <svg className="hp-flow" viewBox="0 0 100 400" preserveAspectRatio="none" stroke="#1D4A94" aria-hidden="true">
          {STREAMS.flat().map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        <div className="hp-chat">
          <p className="sp-top">Your system</p>
          <ul className="sp-modules" aria-live="polite">
            {[0, 1, 2, 3].map((n) => (
              <li key={n}>
                <Stack items={examples} pick={pick}>
                  {(e) => e.pairs[n][1]}
                </Stack>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="hp-note">Examples of what we can build</p>
    </div>
  );
}
