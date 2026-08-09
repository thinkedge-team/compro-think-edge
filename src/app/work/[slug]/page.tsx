import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { ProjectCard } from "@/components/project/project-card";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { getProject, projects } from "@/data/projects";
import { whatsappUrl } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: `${project.name} — Thinkedge`, description: project.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 2);
  return <PageShell><section className={`project-hero shell ${project.tone}`}><Eyebrow><span>{project.number} / Selected work</span>{project.category}</Eyebrow><h1>{project.name}<span className="orange">.</span></h1><p>{project.description}</p><div className="project-hero-visual"><span className="project-mark">{project.name.slice(0, 1)}</span><span className="project-index">{project.industry}</span></div></section><section className="section shell case-study"><div className="case-intro"><Eyebrow>Project overview</Eyebrow><h2>Turning a real operational need into a clearer <em>software system.</em></h2></div><div className="case-grid"><div><Eyebrow>The challenge</Eyebrow><p>{project.challenge}</p></div><div><Eyebrow>The solution</Eyebrow><p>{project.solution}</p></div></div><div className="case-features"><div><Eyebrow>Key features</Eyebrow>{project.features.map((feature) => <p key={feature}>{feature}<span>↗</span></p>)}</div><div><Eyebrow>Technology direction</Eyebrow>{project.technologies.map((technology) => <p key={technology}>{technology}</p>)}</div></div><p className="placeholder-note">This is a representative placeholder project. Detailed client results and production evidence will be added when approved case-study material is available.</p></section><section className="section shell related-work"><Eyebrow>Keep exploring</Eyebrow><h2>More work from<br /><em>Thinkedge.</em></h2><div className="project-grid">{related.map((item) => <ProjectCard key={item.slug} project={item} />)}</div></section><section className="closing-cta"><div className="shell cta-inner"><Eyebrow light>Have a similar problem?</Eyebrow><h2>Let&apos;s talk about<br /><em>your next system.</em></h2><CtaLink href={whatsappUrl} target="_blank" rel="noreferrer">Start a conversation</CtaLink></div></section></PageShell>;
}
