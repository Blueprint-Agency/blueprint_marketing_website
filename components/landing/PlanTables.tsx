import { COMPETITORS, COMPETITORS_CHECKED, COMPETITORS_FX, MATRIX, PLANS } from "@/lib/pricing";

/** How five platforms charge for a second studio. The date and the exchange rate
    must stay: these are other companies' prices on one day. */
export function Rivals() {
  return (
    <>
      <div className="sp-scroll" tabIndex={0} role="group" aria-label="Booking platforms compared">
        <table className="sp-table sp-rivals">
          <thead>
            <tr>
              <th scope="col">Platform</th>
              <th scope="col">Lowest plan, a month</th>
              <th scope="col">A second studio</th>
            </tr>
          </thead>
          <tbody>
            {COMPETITORS.map((c) => (
              <tr key={c.name} data-pick={c.ours || undefined}>
                <th scope="row">
                  {c.name}
                  <span>{c.where}</span>
                </th>
                <td>{c.entry.replace("RM ", "RM")}</td>
                <td>{c.billing.replace(/RM /g, "RM")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="hp-note">
        Published prices, checked {COMPETITORS_CHECKED}. Dollar prices converted at {COMPETITORS_FX.replace("RM ", "RM")}. Check
        each platform for its current price.
      </p>
    </>
  );
}

const cell = (c: boolean | string) =>
  c === true ? (
    <>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M3 9.6l4 4 8-9" fill="none" stroke="#1D4A94" strokeWidth="2.6" />
      </svg>
      <span className="sr-only">Included</span>
    </>
  ) : c === false ? (
    <>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M5 9h8" stroke="#8E99A6" strokeWidth="2" />
      </svg>
      <span className="sr-only">Not included</span>
    </>
  ) : (
    c
  );

export function Matrix() {
  return (
    <details className="sp-more">
      <summary>Compare every feature</summary>
      <div className="sp-scroll" tabIndex={0} role="group" aria-label="Every plan compared">
        <table className="sp-table">
          <thead>
            <tr>
              <th scope="col">Feature</th>
              {PLANS.map((p) => (
                <th key={p.id} scope="col">
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          {MATRIX.map((g) => (
            <tbody key={g.group}>
              <tr>
                <th scope="colgroup" colSpan={PLANS.length + 1} className="sp-group">
                  {g.group}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">
                    {r.label}
                    {r.note && <span>{r.note}</span>}
                  </th>
                  {r.cells.map((c, i) => (
                    <td key={PLANS[i].id}>{cell(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </details>
  );
}
