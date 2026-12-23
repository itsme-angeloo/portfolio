import type { ProjectMediaConfig } from "@/components/ProjectMedia";

export type ProjectSummary = {
  slug: string;
  name: string;
  category: string;
  href: string;
  description: string;
  technologies: readonly string[];
  media: ProjectMediaConfig;
};

export const projects: readonly ProjectSummary[] = [
  {
    slug: "devflow-cli",
    name: "devflow-cli",
    category: "Developer Tool · CLI",
    href: "/work/devflow-cli",
    description:
      "A Node.js CLI that saves a project's editor, Git branch and startup commands as a reusable session, then starts the development setup with one command.",
    technologies: ["Node.js", "Git"],
    media: { type: "terminal" },
  },
  {
    slug: "zoho-lead-integration",
    name: "Zoho Lead Integration",
    category: "CRM Integration",
    href: "/work/zoho-lead-integration",
    description:
      "A Laravel-based lead capture flow that validates demo requests and creates Leads directly in Zoho CRM through a custom OAuth-authenticated integration.",
    technologies: ["Laravel 12", "Zoho CRM API", "OAuth"],
    media: {
      type: "image",
      src: "/projects/zoho-lead-integration/lead-capture-app.png",
      alt: "Lead capture demo request interface integrated with Zoho CRM",
      fit: "contain",
      width: 2786,
      height: 1498,
    },
  },
  {
    slug: "oppa-progtracker",
    name: "OPPA / Progress Tracker",
    category: "Project Management Tool",
    href: "/work/oppa-progtracker",
    description:
      "A single-owner project tracker with activity history, pause/resume context, deterministic next-work suggestions, and read-only sharing.",
    technologies: ["Next.js 16", "TypeScript", "Supabase", "PostgreSQL"],
    media: {
      type: "image",
      src: "/projects/oppa-progtracker/oppa-progrtracker.png",
      alt: "OPPA project progress dashboard interface",
      fit: "contain",
      width: 3420,
      height: 1926,
    },
  },
  {
    slug: "sk-nexus",
    name: "SK Nexus",
    category: "Community Platform",
    href: "/work/sk-nexus",
    description:
      "A community platform for public information, events, announcements, transparency records, officer profiles, and anonymous feedback.",
    technologies: ["Next.js 14", "TypeScript", "Supabase", "PostgreSQL"],
    media: {
      type: "image",
      src: "/projects/sk-nexus/sk-nexus-homepage.png",
      alt: "SK Nexus community platform homepage and dashboard preview",
      fit: "contain",
      width: 3420,
      height: 1974,
    },
  },
];
