import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export function PageShell({ children }: { children: React.ReactNode }) {
  return <><div className="noise" /><SiteHeader /><ScrollReveal><main id="main-content">{children}</main></ScrollReveal><SiteFooter /></>;
}
