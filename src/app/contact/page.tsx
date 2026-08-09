import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { whatsappUrl } from "@/data/site";

export const metadata: Metadata = { title: "Contact Thinkedge — let's build something useful", description: "Start a conversation with Thinkedge about a software project, product idea, system improvement, or technical problem." };

export default function ContactPage() { return <PageShell><section className="contact-hero shell"><Eyebrow><span>Thinkedge / 05</span> Contact</Eyebrow><h1>Tell us what you&apos;re<br /><em>trying to solve.</em></h1><p>Share what you&apos;re trying to build, improve, or fix. We&apos;ll figure out the technical path together.</p><CtaLink href={whatsappUrl} target="_blank" rel="noreferrer">Start a conversation on WhatsApp</CtaLink></section><section className="section shell contact-notes"><div><Eyebrow>What to bring</Eyebrow><h2>A problem is<br /><em>enough to start.</em></h2></div><div className="beliefs beliefs-single"><p><b>What is happening now?</b>Tell us where the current workflow, system, or product is getting in the way.</p><p><b>What should be different?</b>Describe the outcome you want, even if the technical answer is not clear yet.</p><p><b>Who is involved?</b>Share the people, teams, or customers the software needs to support.</p></div></section></PageShell>; }
