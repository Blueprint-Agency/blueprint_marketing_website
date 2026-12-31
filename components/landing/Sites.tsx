"use client";

import Image from "next/image";
import { useState } from "react";
import { REBUILDS } from "@/lib/rebuilds";
import { Stack } from "./Kinds";

/** Every rebuilt page, whole. Each window scrolls, and the shorter page gets the
    shorter window, in the same proportion as the real ones. */
const PAGES = REBUILDS.flatMap((r) =>
  r.pages.map((p) => ({ ...p, id: `${r.slug}-${p.slug}`, client: r.client, label: r.pages.length > 1 && p.slug !== "home" ? `${r.client}, ${p.name.toLowerCase()}` : r.client })),
);

export default function Sites({ notes }: { notes: Record<string, string> }) {
  const [pick, setPick] = useState(0);
  return (
    <>
      <div className="hp-head">
        <h2 className="hp-h2">Websites we rebuilt</h2>
        <p>Scroll inside each window to see the full page.</p>
      </div>
      <div role="group" aria-label="Choose a website" className="hp-kinds">
        {PAGES.map((p, i) => (
          <button key={p.id} type="button" className="hp-pill" aria-pressed={i === pick} onClick={() => setPick(i)}>
            {p.label}
          </button>
        ))}
      </div>
      {PAGES.map((p, i) => {
        const tall = Math.max(p.before.height, p.after.height);
        return (
          <div key={p.id} id={p.id} className="sp-sites" hidden={i !== pick}>
            {([["Before", p.before], ["After", p.after]] as const).map(([tag, shot]) => (
              <figure key={tag}>
                <figcaption>{tag}</figcaption>
                <div
                  tabIndex={0}
                  role="group"
                  aria-label={`${p.label}, ${tag.toLowerCase()}. Scroll to see the full page.`}
                  style={{ "--share": shot.height / tall } as React.CSSProperties}
                >
                  <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 680px) 46vw, 640px" />
                </div>
              </figure>
            ))}
          </div>
        );
      })}
      <div className="sp-note">
        <Stack items={PAGES} pick={pick}>
          {(p) => notes[p.id]}
        </Stack>
      </div>
    </>
  );
}
