"use client";

import { useState } from "react";
import { CHATS, SOURCES } from "@/lib/landing";

/** Four ways a customer arrives, one WhatsApp thread, one booking. */
const STREAMS: [string, string[]][] = [
  [SOURCES[0].colour, ["M0 44C60 44 50 176 100 176", "M0 54C56 54 46 183 100 183", "M0 64C52 64 42 190 100 190"]],
  [SOURCES[1].colour, ["M0 146C50 146 50 196 100 196", "M0 157C50 157 50 202 100 202"]],
  [SOURCES[2].colour, ["M0 246C50 246 50 208 100 208", "M0 257C50 257 50 214 100 214"]],
  [SOURCES[3].colour, ["M0 346C56 346 46 220 100 220", "M0 357C52 357 42 227 100 227"]],
];

export default function HeroDemo() {
  const [pick, setPick] = useState(0);
  const chat = CHATS[pick];

  return (
    <div>
      <div role="group" aria-label="Choose your kind of business" className="hp-kinds">
        <span className="hp-irun">I run a</span>
        {CHATS.map((c, i) => (
          <button key={c.kind} type="button" className="hp-pill" aria-pressed={i === pick} onClick={() => setPick(i)}>
            {c.kind}
          </button>
        ))}
      </div>

      <div className="hp-demo">
        <ul className="hp-sources">
          {SOURCES.map((s) => (
            <li key={s.name}>
              <span className="hp-source">
                <i style={{ background: s.colour }} aria-hidden="true" />
                {s.name}
              </span>
              <span className="hp-act">{s.act.replace("{ask}", chat.ask)}</span>
            </li>
          ))}
        </ul>
        <svg className="hp-flow" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true">
          {STREAMS.map(([colour, paths]) => (
            <g key={colour} stroke={colour}>
              {paths.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          ))}
        </svg>
        <div className="hp-chat">
          <div className="hp-chat-top">
            <span>{chat.who}</span>
            <span>9:41 pm</span>
          </div>
          <div className="hp-chat-body">
            <p>{chat.first}</p>
            <p className="ours">{chat.reply}</p>
            <span>Answered automatically</span>
            <p>{chat.then}</p>
          </div>
          <div className="hp-booked" aria-live="polite">
            <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
              <circle cx="13" cy="13" r="13" fill="#0E7A5A" />
              <path d="M7.5 13.4l3.7 3.7 7.3-7.6" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{chat.done}</span>
          </div>
        </div>
      </div>
      <p className="hp-note">Example conversation, for illustration.</p>
    </div>
  );
}
