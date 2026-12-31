"use client";

import Image from "next/image";
import { useState } from "react";
import type { Film as Data } from "@/lib/films";

/** Only what the page shows, so no client name reaches the browser. */
export type Shown = Pick<Data, "youtubeId" | "kind" | "industry" | "poster">;

/** A still until it is pressed: nothing loads from YouTube before that. */
export default function Film({ film, tall, first, sizes }: { film: Shown; tall?: boolean; first?: boolean; sizes: string }) {
  const [on, setOn] = useState(false);
  const name = film.industry ? `${film.industry}. ${film.kind}` : film.kind;
  return (
    <figure className="sp-film" data-tall={tall || undefined}>
      <div>
        {on ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={name}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button type="button" aria-label={`Play video: ${name}`} onClick={() => setOn(true)}>
            <Image src={film.poster} alt="" width={tall ? 720 : 1280} height={tall ? 1280 : 720} sizes={sizes} priority={first} />
            <svg width="58" height="58" viewBox="0 0 58 58" aria-hidden="true">
              <circle cx="29" cy="29" r="29" fill="#fff" />
              <path d="M23 18v22l18-11z" fill="#1D4A94" />
            </svg>
          </button>
        )}
      </div>
      <figcaption>
        <strong>{film.kind}</strong>
        {film.industry && <span>{film.industry}</span>}
      </figcaption>
    </figure>
  );
}
