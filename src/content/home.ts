// Home page copy. Facts are sourced from README.MD — keep the two in sync.

export type WorkItem = {
  company: string;
  title: string;
  role: string;
  outcome: string;
  tech: string[];
  // Set when src/content/work/<slug>.mdx exists; the card then links to /work/<slug>.
  slug?: string;
  period?: string;
};

export type ExperienceItem = {
  company: string;
  url?: string;
  role: string;
  // Add date ranges (e.g. "2021 — Present") once confirmed; rendered only when set.
  period?: string;
  summary: string;
  current?: boolean;
};

export type SideProject = {
  name: string;
  url?: string;
  summary: string;
  tech: string[];
};

export const profile = {
  name: "Matt Sobieray",
  title: "Senior Software Engineer",
  location: "Colorado",
  avatar: "/images/avatar-320.jpg",
  summary:
    "I own projects from the design doc through release. Lately I build agentic workflows with Claude Code that take on the repetitive parts of shipping, like scaffolding, migrations, tests and code review, so my teams spend their time on the hard problems.",
};

export const highlights = [
  { value: "10+ years", label: "Building across the web" },
  { value: "$25K+ MRR", label: "Increased Kinsta's revenue" },
  { value: "100K+ websites", label: "Scaled Kinsta's uptime monitiroing to handle" },
];

export const links = {
  github: "https://github.com/MSobieray",
  linkedin: "https://linkedin.com/in/mattsobieray",
};

export const selectedWork: WorkItem[] = [
  {
    company: "Quantum Metric",
    title: "Customer-Hosted KMS",
    role: "Senior Software Engineer",
    slug: "customer-hosted-kms",
    period: "2026",
    outcome:
      "Built customer-hosted key management end to end — settings UI, replay decryption, and a reference KMS service — so enterprise customers replay sessions without private keys ever reaching the browser.",
    tech: ["Go", "React", "TypeScript", "Node", "Express", "RSA-OAEP", "Docker"],
  },
  {
    company: "Quantum Metric",
    title: "Events V2 Migration",
    role: "Senior Software Engineer",
    slug: "events-v2-migration",
    period: "2026",
    outcome:
      "Built most of the new event settings UI and the backend cutover that took it live, then caught a bug silently dropping customer events and shipped an audit and automatic recovery.",
    tech: ["Go", "React", "TypeScript", "TanStack Table"],
  },
  {
    company: "Quantum Metric",
    title: "Adobe Experience Platform Integration",
    role: "Senior Software Engineer",
    slug: "adobe-experience-platform",
    period: "2025 — 2026",
    outcome:
      "Built most of the Adobe AEP/CJA schema wizard, so customers can send Quantum Metric data into Adobe with no custom work.",
    tech: ["Go", "React", "TypeScript", "Adobe AEP"],
  },
  {
    company: "Kinsta",
    title: "Premium Staging Environments",
    role: "Team Lead",
    slug: "kinsta-premium-staging-environments",
    outcome:
      "Led the team that built a staging environments add-on, generating over $25K in new monthly recurring revenue.",
    tech: ["React", "TypeScript", "GraphQL", "Stripe", "Ansible", "GCP"],
  },
  {
    company: "Kinsta",
    title: "Uptime Monitoring at Scale",
    role: "Team Lead",
    slug: "kinsta-uptime-monitoring",
    outcome:
      "Replaced a Node uptime service with the ELK stack to meet our SLA — scaling to 100,000+ sites checked every 2 minutes.",
    tech: ["ELK Stack", "Node", "Kubernetes", "GCP"],
  },
  {
    company: "HomeAdvisor",
    title: "Concierge Booking Flow",
    role: "Frontend Lead",
    slug: "homeadvisor-concierge-booking",
    outcome:
      "Led the frontend on a concierge booking and checkout flow for pre-priced home service packages.",
    tech: ["Vue.js", "Stripe"],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Quantum Metric",
    url: "https://www.quantummetric.com",
    role: "Senior Software Engineer",
    summary:
      "Enterprise security, the event settings platform, partner integrations, and analytics — from React UIs to the config services behind them.",
    current: true,
  },
  {
    company: "Kinsta",
    url: "https://kinsta.com",
    role: "Team Lead",
    summary:
      "Application performance monitoring, a staging environments add-on, and the uptime monitoring platform.",
  },
  {
    company: "HomeAdvisor",
    url: "https://www.homeadvisor.com",
    role: "Frontend Engineer",
    summary:
      "Led the frontend on a concierge booking flow and migrated legacy in-house JS apps to Vue.js.",
  },
  {
    company: "Monigle",
    url: "https://www.monigle.com",
    role: "Software Engineer",
    summary:
      "Built custom front ends for the BEAM brand asset management app and brought an agency-built React and Laravel app in-house.",
  },
  {
    company: "HyFyn",
    url: "https://hyfyn.com",
    role: "Founder",
    summary:
      "Built WordPress sites and full-stack web apps for clients with Laravel and Vue.js, then full-stack JavaScript.",
  },
  {
    company: "Agencies & startups",
    role: "WordPress Developer",
    summary:
      "Built WordPress sites with jQuery, PHP, and MySQL for advertising and design agencies and a tech startup.",
  },
];

export const sideProjects: SideProject[] = [
  {
    name: "TopKnot Pro",
    url: "https://pro.topknotwedding.com",
    summary:
      "A SaaS app for bridal hair stylists that started as a tool for my wife's business.",
    tech: ["React", "TypeScript", "Supabase", "Postgres", "Cloudflare"],
  },
  {
    name: "Cairn",
    summary:
      "A project management tool that ties tasks to a website's sitemap and architecture.",
    tech: ["Next.js", "TypeScript", "Postgres", "Drizzle", "Docker"],
  },
];

export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Go",
  "GraphQL",
  "PostgreSQL",
  "BigQuery",
  "Redis",
  "GCP",
  "Docker",
];

export const caseStudies = selectedWork.filter(
  (item): item is WorkItem & { slug: string } => Boolean(item.slug),
);
