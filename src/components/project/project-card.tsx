import type { Project } from "@/types/content";

export function ProjectCard({ project }: { project: Project }) {
  return <a className={`project-card ${project.tone} reveal`} href={`/work/${project.slug}`}><div className="project-visual"><span className="project-index">{project.number}</span><div className="mini-interface"><i /><i /><i /></div><span className="project-mark">{project.name.slice(0, 1)}</span></div><div className="project-info"><p>{project.category}</p><h3>{project.name}</h3><span>{project.description}</span><div className="tags">{project.tags.map((tag) => <b key={tag}>{tag}</b>)}</div></div></a>;
}
