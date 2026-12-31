"use client";

import { useState } from "react";
import { Tick } from "./Kinds";

export type Class = { time: string; name: string; seats: number; taken: number };

/** One day at a studio. Each dot is one place; booking fills it. */
export default function SeatDemo({ classes, credits }: { classes: Class[]; credits: number }) {
  const [mine, setMine] = useState<number[]>([]);
  const last = mine.at(-1);
  return (
    <div>
      <div className="hp-chat">
        <div className="sp-top sp-day">
          <span>Wednesday</span>
          <span aria-live="polite">{credits - mine.length} credits left</span>
        </div>
        <ul className="sp-classes">
          {classes.map((c, i) => {
            const booked = mine.includes(i),
              taken = c.taken + (booked ? 1 : 0),
              full = c.taken >= c.seats;
            return (
              <li key={c.name}>
                <p>
                  <span>{c.time}</span>
                  <strong>{c.name}</strong>
                </p>
                <svg viewBox={`0 0 ${c.seats * 20} 20`} style={{ width: c.seats * 20 }} role="img" aria-label={`${taken} of ${c.seats} places booked`}>
                  {Array.from({ length: c.seats }, (_, n) => (
                    <circle
                      key={n}
                      cx={n * 20 + 10}
                      cy="10"
                      r={n < taken ? 7 : 6}
                      fill={n < c.taken ? "#1D4A94" : n < taken ? "#0E7A5A" : "none"}
                      stroke={n < taken ? "none" : "#8E99A6"}
                      strokeWidth="1.6"
                    />
                  ))}
                </svg>
                {full ? (
                  <span className="sp-full">Full</span>
                ) : (
                  <button
                    type="button"
                    className="hp-pill"
                    aria-pressed={booked}
                    aria-label={`${booked ? "Cancel" : "Book"} ${c.name}, ${c.time}`}
                    onClick={() => setMine(booked ? mine.filter((m) => m !== i) : [...mine, i])}
                  >
                    {booked ? "Booked" : "Book"}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        <div className="hp-booked" aria-live="polite">
          {last === undefined ? (
            <span>Book a class to see how it works</span>
          ) : (
            <>
              <Tick />
              <span>
                Booked: {classes[last].name}, {classes[last].time}
              </span>
            </>
          )}
        </div>
      </div>
      <p className="hp-note">Example timetable. Each dot is one place.</p>
    </div>
  );
}
