"use client";

import { useState } from "react";
import { SITE, whatsapp } from "@/lib/site";

/** The address goes into the first WhatsApp message. Without script the form
    still opens WhatsApp, with the address as the message. */
export default function AuditForm({
  what = "a free website audit",
  label = "Your website",
  placeholder = "yourbusiness.com.my",
  address = "website",
  id = "audit-site",
}: {
  what?: string;
  label?: string;
  placeholder?: string;
  address?: string;
  /** A page with two forms needs two ids. */
  id?: string;
}) {
  const [site, setSite] = useState("");
  return (
    <form
      className="sp-form"
      action={`https://wa.me/${SITE.whatsappNumber}`}
      method="get"
      target="_blank"
      onSubmit={(e) => {
        e.preventDefault();
        const text = `Hi Blueprint, I'd like ${what}. My ${address} is: ${site.trim()}`;
        window.open(whatsapp(text), "_blank", "noopener,noreferrer");
      }}
    >
      <label htmlFor={id}>{label}</label>
      <div>
        <input
          id={id}
          name="text"
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={placeholder}
          value={site}
          onChange={(e) => setSite(e.target.value)}
        />
        <button className="hp-wa" type="submit">
          Get my free audit
        </button>
      </div>
    </form>
  );
}

/** The line under the form, for people who would rather just message. */
export function OrMessage({ href }: { href: string }) {
  return (
    <p className="sp-or">
      Opens WhatsApp. Or message{" "}
      <a className="hp-number" href={href} target="_blank" rel="noopener noreferrer">
        {SITE.whatsappDisplay}
      </a>
    </p>
  );
}
