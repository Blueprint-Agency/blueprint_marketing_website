"use client";

import { useState } from "react";
import { SITE, whatsapp } from "@/lib/site";

/** The address goes into the first WhatsApp message. Without script the form
    still opens WhatsApp, with the address as the message. */
export default function AuditForm() {
  const [site, setSite] = useState("");
  return (
    <form
      className="sp-form"
      action={`https://wa.me/${SITE.whatsappNumber}`}
      method="get"
      target="_blank"
      onSubmit={(e) => {
        e.preventDefault();
        const text = `Hi Blueprint, I'd like a free website audit. My website is: ${site.trim()}`;
        window.open(whatsapp(text), "_blank", "noopener,noreferrer");
      }}
    >
      <label htmlFor="audit-site">Your website</label>
      <div>
        <input
          id="audit-site"
          name="text"
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="yourbusiness.com.my"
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
