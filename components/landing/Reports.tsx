"use client";

import Image from "next/image";
import { useState } from "react";
import { READINGS } from "@/lib/landing";

/** Every report is in the HTML; the buttons only choose which one shows. */
export default function Reports() {
  const [pick, setPick] = useState(0);
  return (
    <div className="hp-proof">
      <div role="group" aria-label="Choose a client’s report" className="hp-picks">
        {READINGS.map((r, i) => (
          <button key={r.img} type="button" className="hp-rep" aria-pressed={i === pick} onClick={() => setPick(i)}>
            <span>
              {r.who}, {r.span}
            </span>
            <strong>
              From {r.from} to {r.to}
            </strong>
            <span>{r.unit}</span>
          </button>
        ))}
      </div>
      <figure>
        {READINGS.map((r, i) => (
          <a key={r.img} href={r.img} target="_blank" rel="noopener" hidden={i !== pick} className="hp-shot">
            <Image src={r.img} alt={r.alt} width={r.width} height={r.height} sizes="(max-width: 1080px) 94vw, 940px" />
          </a>
        ))}
        <figcaption>
          Google Search Console, client name withheld. Daily figures are approximate four-week averages. An
          impression is one appearance in Google’s results.
        </figcaption>
      </figure>
    </div>
  );
}
