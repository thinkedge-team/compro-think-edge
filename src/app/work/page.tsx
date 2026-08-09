import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { ProjectCard } from "@/components/project/project-card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Our work — software and digital products | Thinkedge", description: "Explore Thinkedge's representative software projects across operations, platforms, products, and business systems." };

export default function WorkPage() { return <PageShell><section className="inner-hero shell"><Eyebrow><span>Thinkedge / 03</span> Selected work</Eyebrow><h1>Complex requirements.<br /><em>Usable software.</em></h1><p>These representative projects show the kinds of systems and products Thinkedge is structured to build. They are placeholders until real case studies are published.</p></section><section className="section shell work-index"><div className="project-grid">{projects.map((project) => <ProjectCard project={project} key={project.slug} />)}</div></section></PageShell>; }
