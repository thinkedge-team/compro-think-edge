import type { Product } from "@/types/content";

export const products: Product[] = [
  { slug: "iot-monitoring", name: "IoT Monitoring", category: "Connected operations", description: "A product perspective on visibility across connected infrastructure.", projectSlug: "nexasense" },
  { slug: "bank-sampah", name: "Bank Sampah", category: "Community operations", description: "Tools for organizing circular-economy activity and local operations.", projectSlug: "sirkula" },
  { slug: "streamdonate", name: "StreamDonate", category: "Creator communities", description: "A contribution platform built around creators, communities, and supporters.", projectSlug: "streamdonate" },
  { slug: "pos", name: "POS", category: "Retail operations", description: "Daily retail tools designed to keep transactions moving.", projectSlug: "edgepos" },
  { slug: "appointment", name: "Appointment", category: "Service businesses", description: "Scheduling and customer management for appointment-led teams.", projectSlug: "appointly" },
  { slug: "cms", name: "CMS", category: "Digital publishing", description: "Structured content tools for teams that need a public presence that can evolve.", projectSlug: "flowcms" },
];
