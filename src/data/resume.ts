export const resume = {
  name: "Angelo Garcia Loreno",
  title: "Software Engineering · Technical Operations · AI Engineering",
  supportingAreas: "Web Development · Automation · Technical Support",
  summary:
    "Early-career technology professional with hands-on experience across web applications, automation, technical operations, and technical support. Interested in growing through software engineering and AI engineering work while contributing to reliable implementations, system integrations, development environments, and software delivery. Comfortable working across frontend, backend, and support responsibilities, with an emphasis on problem-solving and continuous learning.",
  portrait: "/hero/angelo-loreno.png",
  contact: {
    email: "angelogarcialoreno@gmail.com",
    additionalEmails: ["angelo.loreno@protonmail.com"],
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
      period: "October 2025 to September 2026",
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
      period: "December 2024 to June 2025",
      responsibilities: [
        "Developed an educational game application with a focus on interactive learning and user experience.",
        "Worked on frontend implementation and interface functionality.",
      ],
    },
    {
      role: "IT Support Engineer Intern",
      organization: "Concentrix",
      period: "June to July 2024",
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
    period: "2021 to 2025",
  },
  certifications: [
    { title: "Introduction to agent skills", issuer: "Anthropic", date: "April 2026" },
    { title: "Claude with the Anthropic API", issuer: "Anthropic", date: "May 2026" },
    { title: "Introduction to Model Context Protocol", issuer: "Anthropic", date: "May 2026" },
    { title: "Claude Code in Action", issuer: "Anthropic", date: "May 2026" },
    { title: "Cloud Technical Series, AI in Action", issuer: "Google", date: "April 2026" },
    { title: "Basic Cloud Computing", issuer: "DICT", date: "April 2024" },
    { title: "Intermediate Cloud Computing", issuer: "DICT", date: "May 2024" },
    { title: "Cloud Foundation", issuer: "Great Learning", date: "April 2024" },
    { title: "React JS", issuer: "Great Learning", date: "April 2024" },
    { title: "Responsive Web Design", issuer: "freeCodeCamp", date: "2024" },
    { title: "Membership", issuer: "Google Developer Group", date: "2024" },
  ],
} as const;
