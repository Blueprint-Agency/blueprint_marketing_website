import Link from "next/link";
import MobileMenu from "@/components/v2/MobileMenu";
import { BRING_IN, TURN_INTO_BOOKINGS } from "@/lib/landing";
import { SITE, WA } from "@/lib/site";
import Name from "./Name";
import "./landing.css";

/**
 * The top bar and the footer every page in the new look shares. The menu always
 * points at the home page's sections; `home` keeps those links on the page. Each
 * page ends in its own #contact.
 */

export function Chat({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Bar({ home }: { home?: boolean }) {
  const at = home ? "" : "/";
  return (
    <header className="hp-bar">
      <div className="hp-wrap">
        <Link className="hp-name" href="/">
          Blueprint
        </Link>
        <nav aria-label="Main">
          <Link href={`${at}#services`}>Services</Link>
          <Link href={`${at}#results`}>Results</Link>
          <Link href={`${at}#who`}>Who we help</Link>
          <Link href={`${at}#faq`}>FAQ</Link>
          <Link href="/our-brand">Our brand</Link>
        </nav>
        <div className="hp-bar-end">
          <Chat className="hp-wa hp-compact" href={WA.general}>
            WhatsApp us
          </Chat>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

export function Foot({ home }: { home?: boolean }) {
  const at = home ? "" : "/";
  return (
    <footer className="hp-night hp-foot">
      <div className="hp-wrap">
        <Name />
        <div className="hp-foot-grid">
          <div>
            <p className="soft">
              Digital marketing agency in Malaysia
            </p>
          </div>
          {[
            { head: "Marketing", links: BRING_IN.map((s) => [s.name, s.href]) },
            { head: "Systems", links: TURN_INTO_BOOKINGS.map((s) => [s.name, s.href]) },
            {
              head: "Blueprint",
              links: [
                ["Our brand", "/our-brand"],
                ["All services", "/services"],
                ["Results", `${at}#results`],
                ["FAQ", `${at}#faq`],
                ["Contact", "#contact"],
              ],
            },
          ].map((g) => (
            <nav key={g.head} aria-label={g.head}>
              <p className="hp-foot-head">{g.head}</p>
              {g.links.map(([name, href]) => (
                <Link key={name} href={href}>
                  {name}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <p className="hp-legal">
          © {new Date().getFullYear()} {SITE.legalName}, company registration number {SITE.registration}. Malaysia and
          Singapore.
        </p>
      </div>
    </footer>
  );
}

/** Services as links, on the home page and on /services. */
export function Rows({ items }: { items: typeof BRING_IN }) {
  return (
    <ul className="hp-rows">
      {items.map((s) => (
        <li key={s.id}>
          <Link href={s.href}>
            <span className="name">{s.name}</span>
            <span>{s.line}</span>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}
