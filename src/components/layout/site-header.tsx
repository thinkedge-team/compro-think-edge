"use client";

import { useEffect, useState } from "react";
import { siteNavigation, whatsappUrl } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => { const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false); document.addEventListener("keydown", close); return () => document.removeEventListener("keydown", close); }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return <><a className="skip-link" href="#main-content">Skip to content</a><header className="nav shell"><a href="/" className="wordmark" aria-label="Thinkedge home"><i />thinkedge<span>.</span></a><nav className="nav-links" aria-label="Primary navigation">{siteNavigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}</nav><a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer">Let&apos;s talk <span className="arrow">↗</span></a><button className={`menu-toggle ${open ? "is-open" : ""}`} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><span /><span /></button></header><div id="mobile-navigation" className={`mobile-panel ${open ? "is-open" : ""}`} aria-hidden={!open}><nav className="mobile-links" aria-label="Mobile navigation">{siteNavigation.map((item, index) => <a href={item.href} key={item.href} style={{ transitionDelay: `${index * 70}ms` }} onClick={() => setOpen(false)}>{item.label}</a>)}<a className="mobile-cta" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Let&apos;s talk <span>↗</span></a></nav></div></>;
}
