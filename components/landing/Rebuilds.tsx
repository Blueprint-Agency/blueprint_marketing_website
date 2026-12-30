"use client";

import Image from "next/image";
import { useState } from "react";
import { REBUILT } from "@/lib/landing";

export default function Rebuilds() {
  const [pick, setPick] = useState(0);
  return (
    <>
      <div className="hp-head">
        <h2 id="h-rebuilt" className="hp-h2 blue">
          Websites we rebuilt.
        </h2>
        <div role="group" aria-label="Choose a website" className="hp-kinds end">
          {REBUILT.map((w, i) => (
            <button key={w.name} type="button" className="hp-pill" aria-pressed={i === pick} onClick={() => setPick(i)}>
              {w.name}
            </button>
          ))}
        </div>
      </div>
      {REBUILT.map((w, i) => (
        <div key={w.name} className="hp-ba" hidden={i !== pick}>
          <figure>
            <figcaption>Before</figcaption>
            <Image
              className="before"
              src={w.before}
              alt={`${w.name} website before the rebuild`}
              width={900}
              height={1000}
              sizes="(max-width: 680px) 90vw, 36vw"
            />
          </figure>
          <figure>
            <figcaption className="blue">After</figcaption>
            <Image
              className="after"
              src={w.after}
              alt={`${w.name} website after the rebuild`}
              width={900}
              height={1000}
              sizes="(max-width: 680px) 90vw, 56vw"
            />
            <p>{w.note}</p>
          </figure>
        </div>
      ))}
    </>
  );
}
