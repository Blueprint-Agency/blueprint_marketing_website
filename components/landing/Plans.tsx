"use client";

import { useState } from "react";
import { annualMonthly, annualTotal, MONTHS_FREE, PLANS, ringgit } from "@/lib/pricing";
import { Kinds } from "./Kinds";

/** The figures all come from lib/pricing.ts. Opens on yearly, as it always has. */
export default function Plans({ href }: { href: string }) {
  const [pick, setPick] = useState(1);
  const yearly = pick === 1;
  return (
    <>
      <div className="hp-head">
        <h2 className="hp-h2 blue">Booking system prices</h2>
        <div className="end">
          <Kinds label="Billing" lead="" names={["Monthly", `Yearly, ${MONTHS_FREE} months free`]} pick={pick} onPick={setPick} />
        </div>
      </div>
      <ul className="sp-plans">
        {PLANS.map((p) => (
          <li key={p.id} data-pick={p.popular || undefined}>
            <h3 className="hp-h3">{p.name}</h3>
            <p>{p.locations}</p>
            <p className="hp-money">
              {p.monthly === null ? "By quote" : `RM${ringgit(yearly ? annualMonthly(p.monthly) : p.monthly)}`}
            </p>
            <p className="sp-per" aria-live="polite">
              {p.monthly === null
                ? "Flat price, billed yearly"
                : yearly
                  ? `a month, RM${ringgit(annualTotal(p.monthly))} billed yearly`
                  : "a month"}
            </p>
            <a className={p.popular ? "hp-wa" : "hp-ghost"} href={href} target="_blank" rel="noopener noreferrer">
              Book a demo
            </a>
            <p className="sp-label">{p.listLabel}</p>
            <ul>
              {p.list.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
