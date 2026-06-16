export const profile = {
  name: "Landon Whitlow",
  brand: "Landon",
  handle: "@landonjwhitlow",
  location: "Des Moines, Iowa",
  roles: ["AI Developer", "Software Engineer", "Cybersecurity"],
  rotatingPhrases: [
    "Building intelligent systems.",
    "Automating the tedious.",
    "Securing what matters.",
    "Training models that think.",
    "Shipping software that scales.",
  ],
  tagline:
    "Aspiring AI Developer, Software Engineer, and Cybersecurity Professional — turning curiosity into systems that learn, automate, and defend.",
  email: "landon@example.com",
  socials: {
    github: "https://github.com/landonjwhitlow-dot",
    linkedin: "https://www.linkedin.com/in/landon-whitlow-59146a377/",
    email: "mailto:Landonjwhitlow@gmail.com",
  },
};

export const stats = [
  { label: "Languages", value: 4, suffix: "+" },
  { label: "TryHackMe rooms", value: 25, suffix: "+" },
  { label: "Dean's List terms", value: 1, suffix: "x" },
];

export type Skill = {
  name: string;
  level: number;
  blurb: string;
};

export const skills: Skill[] = [
  { name: "Artificial Intelligence", level: 85, blurb: "Agents, LLM tooling, prompt systems" },
  { name: "Machine Learning", level: 78, blurb: "Model training, evaluation, pipelines" },
  { name: "Python Development", level: 92, blurb: "Automation, bots, data tooling" },
  { name: "Java Development", level: 82, blurb: "OOP, backend services, algorithms" },
  { name: "Web Development", level: 88, blurb: "Next.js, React, TypeScript, Tailwind" },
  { name: "Cybersecurity", level: 75, blurb: "Recon, exploitation, defense (THM)" },
  { name: "Database Design", level: 80, blurb: "SQL, Oracle, schema modeling" },
  { name: "Discord Bot Development", level: 90, blurb: "Automation, moderation, integrations" },
];

export const techTags = [
  "Java", "Python", "Javascript", "SQL", "AI automation", "CSS", "HTML"
];

export type TimelineItem = {
  year: string;
  title: string;
  org: string;
  description: string;
  tag: string;
};

export const timeline: TimelineItem[] = [
  {
    year: "2024",
    title: "CISS DMACC",
    org: "Community College",
    description:
      "Began a Computer Science degree, building foundations in algorithms, data structures, and systems.",
    tag: "Education",
  },
  {
    year: "2025",
    title: "Dean's List Recipient",
    org: "Academic Honor",
    description:
      "Recognized for outstanding academic performance across a full course load.",
    tag: "Achievement",
  },
  {
    year: "2025",
    title: "Software Development Projects",
    org: "Independent",
    description:
      "Built AI bots, trading automation, and full-stack web apps — turning coursework into real products.",
    tag: "Engineering",
  },
  {
    year: "2026",
    title: "Cybersecurity Training",
    org: "TryHackMe",
    description:
      "Completed the Pre Security path and ongoing offensive/defensive rooms, building practical security skills.",
    tag: "Security",
  },
];

export type Cert = {
  title: string;
  issuer: string;
  status: "Completed" | "In Progress" | "Planned";
  description: string;
};

export const certifications: Cert[] = [
  {
    title: "Pre Security Path",
    issuer: "TryHackMe",
    status: "Completed",
    description:
      "Networking fundamentals, web basics, Linux, and an introduction to offensive security tooling.",
  },
  {
    title: "CompTIA Security+",
    issuer: "CompTIA",
    status: "Planned",
    description:
      "Industry-standard certification covering core security concepts, threats, and risk management.",
  },
  {
    title: "Jr Penetration Tester",
    issuer: "TryHackMe",
    status: "In Progress",
    description:
      "Practical exploitation, privilege escalation, and reporting across realistic target machines.",
  },
  {
    title: "Technical Training",
    issuer: "Self-directed",
    status: "In Progress",
    description:
      "Continuous learning across AI engineering, databases, and modern web development.",
  },
];

// Terminal commands for the interactive About terminal.
export const terminalCommands: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  whoami     - who is this?",
    "  skills     - core tech stack",
    "  edu        - education & honors",
    "  location   - where I am",
    "  socials    - find me online",
    "  goals      - what I'm building toward",
    "  clear      - clear the screen",
  ],
  whoami: [
    "landon_whitlow",
    "aspiring AI developer | software engineer | security learner",
  ],
  skills: [
    "python, java, javascript, typescript",
    "sql / oracle, next.js, react",
    "ai automation, discord bots, luau",
  ],
  edu: [
    "B.S. Computer Science - in progress",
    "Dean's List recipient",
  ],
  location: ["Des Moines, Iowa, USA"],
  socials: [
    "github   -> github.com/landonjwhitlow-dot",
    "linkedin -> linkedin.com/in/landon-whitlow-59146a377",
  ],
  goals: [
    "build AI that's genuinely useful",
    "ship production systems, not just demos",
    "do it with the rigor of a serious engineer",
  ],
};
