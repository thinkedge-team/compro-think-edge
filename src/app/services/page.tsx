import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { services } from "@/data/services";
import { whatsappUrl } from "@/data/site";

export const metadata: Metadata = { title: "Software development services | Thinkedge", description: "Application development, product development, modernization, consulting, and long-term engineering support from Thinkedge." };

export default function ServicesPage() { return <PageShell><section className="inner-hero shell"><Eyebrow><span>Thinkedge / 02</span> Services</Eyebrow><h1>Build what the<br /><em>business needs.</em></h1><p>We help organizations turn unclear problems, evolving products, and operational friction into software that can move forward.</p></section><section className="service-detail-list shell">{services.map((service) => <article className="service-detail reveal" id={service.slug} key={service.slug}><div className="detail-heading"><span className="service-number">{service.number}</span><h2>{service.title}</h2><p>{service.description}</p></div><div className="detail-columns"><div><Eyebrow>Problems we solve</Eyebrow><ul>{service.problems.map((item) => <li key={item}>{item}</li>)}</ul></div><div><Eyebrow>What we bring</Eyebrow><ul>{service.capabilities.map((item) => <li key={item}>{item}</li>)}</ul></div><div><Eyebrow>Typical engagement</Eyebrow><p>{service.engagement}</p></div></div></article>)}</section><section className="closing-cta"><div className="shell cta-inner reveal"><Eyebrow light>Start with the problem</Eyebrow><h2>Let&apos;s find the<br /><em>technical path.</em></h2><CtaLink href={whatsappUrl} target="_blank" rel="noreferrer">Start a conversation</CtaLink></div></section></PageShell>; }
