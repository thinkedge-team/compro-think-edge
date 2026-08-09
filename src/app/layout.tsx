import type { Metadata } from "next";
import { company } from "@/data/company";
import { siteUrl } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: { default: "Thinkedge — From Business Problems to Production-Ready Software", template: "%s | Thinkedge" }, description: company.description, alternates: { canonical: "/", languages: { en: "/en", id: "/id" } }, openGraph: { type: "website", siteName: company.name, title: company.tagline, description: company.description, url: siteUrl }, twitter: { card: "summary_large_image", title: company.tagline, description: company.description } };

const jsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "Organization", name: company.name, url: siteUrl, description: company.description, address: { "@type": "PostalAddress", addressCountry: "ID" } }, { "@type": "WebSite", name: company.name, url: siteUrl }] };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></body></html>; }
