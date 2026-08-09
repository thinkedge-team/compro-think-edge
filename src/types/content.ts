export type Service = {
  slug: string;
  number: string;
  title: string;
  description: string;
  problems: string[];
  capabilities: string[];
  engagement: string;
  relatedProjectSlugs: string[];
};

export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  industry: string;
  description: string;
  challenge: string;
  solution: string;
  features: string[];
  technologies: string[];
  tags: string[];
  tone: string;
  status: "placeholder" | "internal" | "client";
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  projectSlug: string;
};
