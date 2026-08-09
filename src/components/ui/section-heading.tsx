import { Eyebrow } from "@/components/ui/eyebrow";

export function SectionHeading({ index, title, description, light = false }: { index: string; title: React.ReactNode; description?: string; light?: boolean }) {
  return <div className={`section-heading reveal${light ? " section-heading-light" : ""}`}><Eyebrow light={light}>{index}</Eyebrow><h2>{title}</h2>{description ? <p>{description}</p> : null}</div>;
}
