"use client";

import { useEffect } from "react";

/* Links and bookmarks into sections this address used to have. The server never
   sees the part after #, so this cannot be a redirect in next.config.ts.
   #services, #who, #faq and #contact still exist here and need no help. */
export default function OldLinks() {
  useEffect(() => {
    const { hash } = window.location;
    if (/^#(fix|svc-.+)$/.test(hash)) window.location.replace(`/services${hash}`);
    else if (/^#(think|business|clients)$/.test(hash)) window.location.replace(`/our-brand${hash}`);
    else if (hash === "#proof") window.location.replace("#seo");
  }, []);
  return null;
}
