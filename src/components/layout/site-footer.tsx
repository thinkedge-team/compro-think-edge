import { company } from "@/data/company";
import { whatsappUrl } from "@/data/site";

export function SiteFooter() {
  return <footer className="footer shell"><a href="/" className="wordmark"><i />thinkedge<span>.</span></a><p>Software engineering for real business.</p><div><a href="/services">Services</a><a href="/work">Work</a><a href="/about">About</a><a href={whatsappUrl} target="_blank" rel="noreferrer">Contact</a></div><small>© 2026 {company.name} / {company.location}</small></footer>;
}
