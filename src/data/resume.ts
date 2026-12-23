export const resume = {
  name: "Angelo Garcia Loreno",
  title: "Software Development & Technical Support",
  supportingAreas: "Web Development · DevOps Support · Automation · Technical Operations",
  summary:
    "Software development and technical support professional with hands-on experience assisting development teams across web applications, DevOps, automation, technical operations, and research and development. Experienced in troubleshooting application issues, supporting system integrations, maintaining development environments, and contributing to software delivery. Comfortable working across frontend, backend, and technical support responsibilities, with an emphasis on problem-solving, continuous learning, and reliable implementation.",
  portrait: "/hero/angelo-loreno.png",
  contact: {
    email: "angelogarcialoreno@gmail.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/angelo-l-411b81246/" },
      { label: "GitHub", href: "https://github.com/itsme-angeloo" },
      { label: "DEV Community", href: "https://dev.to/itsmeangeloo" },
    ],
  },
  experience: [
    {
      role: "Technical Support Specialist",
      organization: "Argon Software",
      period: "October 2025 – September 2026",
      responsibilities: [
        "Assisted software development teams with implementation, debugging, testing, and technical troubleshooting.",
        "Supported DevOps activities, deployment workflows, environment configuration, and system maintenance.",
        "Contributed to automation, operational tasks, and research and development initiatives.",
        "Investigated and resolved application issues through independent debugging, code inspection, and systematic problem-solving.",
        "Collaborated with developers and project stakeholders to support software delivery and technical operations.",
      ],
    },
    {
      role: "Frontend Developer",
      organization: "Freelance",
      period: "December 2024 – June 2025",
      responsibilities: [
        "Developed an educational game application with a focus on interactive learning and user experience.",
        "Worked on frontend implementation and interface functionality.",
      ],
    },
    {
      role: "IT Support Engineer Intern",
      organization: "Concentrix",
      period: "June – July 2024",
      responsibilities: [
        "Assisted with hardware, software, and system troubleshooting.",
        "Supported application setup, maintenance, and documentation of technical issues.",
      ],
    },
  ],
  competencies: [
    {
      label: "Frontend Development",
      items: ["React", "Next.js", "TypeScript", "WordPress"],
    },
    {
      label: "Backend & Databases",
      items: ["Laravel", "Filament", "Supabase", "PostgreSQL"],
    },
    {
      label: "DevOps & Infrastructure",
      items: ["DigitalOcean", "Docker"],
    },
    {
      label: "Development Tools",
      items: ["Node.js", "Git"],
    },
    {
      label: "AI-Assisted Development & Automation",
      items: ["Codex", "Claude Code", "DeepSeek"],
    },
  ],
  education: {
    degree: "Bachelor of Science in Computer Engineering",
    institution: "Bicol University of Polangui",
    period: "2021 – 2025",
  },
  certifications: [
    { title: "Introduction to agent skills", issuer: "Anthropic", date: "April 2026" },
    { title: "Claude with the Anthropic API", issuer: "Anthropic", date: "May 2026" },
    { title: "Introduction to Model Context Protocol", issuer: "Anthropic", date: "May 2026" },
    { title: "Claude Code in Action", issuer: "Anthropic", date: "May 2026" },
    { title: "Cloud Technical Series — AI in Action", issuer: "Google", date: "April 2026" },
  ],
} as const;
