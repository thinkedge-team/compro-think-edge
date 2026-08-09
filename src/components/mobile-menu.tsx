"use client";

import { useState } from "react";
import { whatsappUrl } from "@/data/content";

const links = [
  ["Services", "#services"],
  ["Work", "#work"],
  ["About", "#about"],
] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mobile-nav">
      <button className={`menu-toggle ${open ? "is-open" : ""}`} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <div className={`mobile-panel ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-links">
          {links.map(([label, href], index) => (
            <a href={href} key={label} style={{ transitionDelay: `${index * 70}ms` }} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="mobile-cta" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Let&apos;s talk <span>↗</span></a>
        </div>
      </div>
    </div>
  );
}
