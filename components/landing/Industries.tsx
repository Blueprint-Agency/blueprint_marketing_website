"use client";

import { useState } from "react";
import { Kinds, Stack } from "./Kinds";

export type Industry = { name: string; modules: [name: string, does: string, replaces: string][]; note?: React.ReactNode };

export default function Industries({ items }: { items: Industry[] }) {
  const [pick, setPick] = useState(0);
  return (
    <>
      <Kinds label="Choose your industry" lead="" names={items.map((i) => i.name)} pick={pick} onPick={setPick} />
      <div className="sp-industries">
        <Stack items={items} pick={pick}>
          {(ind) => (
            <>
              <ul className="sp-points" data-across={3}>
                {ind.modules.map(([name, does, replaces]) => (
                  <li key={name}>
                    <h3 className="hp-h3">{name}</h3>
                    <p>{does}</p>
                    <p className="sp-was">Replaces {replaces}</p>
                  </li>
                ))}
              </ul>
              {ind.note && <p className="sp-after">{ind.note}</p>}
            </>
          )}
        </Stack>
      </div>
    </>
  );
}
