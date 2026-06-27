export type ProjectType = "ai" | "system" | "category" | "web";
export type ProjectBadge = "businessFlow" | "featureDemo" | "reference";

export type Project = {
  id: number;
  title: string;
  icon: string;
  type: ProjectType;
  badge: ProjectBadge;
  slides: number;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "CAIS Indicações",
    icon: "📊",
    type: "system",
    badge: "featureDemo",
    slides: 4,
    tags: ["Fastify", "React", "TanStack Router", "PostgreSQL", "Google OAuth"],
  },
  {
    id: 2,
    title: "AgroFlow",
    icon: "🌾",
    type: "ai",
    badge: "businessFlow",
    slides: 3,
    tags: ["TypeScript", "Node.js", "React", "PostgreSQL", "LLM Agents"],
  },
  {
    id: 3,
    title: "ChurchManager",
    icon: "⛪",
    type: "system",
    badge: "featureDemo",
    slides: 3,
    tags: ["NestJS", "React", "PostgreSQL", "Docker", "Asaas API"],
    repoUrl: "https://github.com/PauloRhyanK/ChurchManager",
  },
  {
    id: 4,
    title: "ClickBeard",
    icon: "💈",
    type: "web",
    badge: "featureDemo",
    slides: 3,
    tags: ["Next.js 15", "Prisma", "PostgreSQL", "JWT", "Docker"],
    repoUrl: "https://github.com/PauloRhyanK/ClickBeard_PauloKuster",
  },
  {
    id: 5,
    title: "CRM Microservices",
    icon: "🔀",
    type: "system",
    badge: "businessFlow",
    slides: 2,
    tags: ["Python", "Flask", "PostgreSQL", "Docker", "API Gateway"],
    repoUrl: "https://github.com/PauloRhyanK/CRM_Finance_in_Microservices",
  },
  {
    id: 6,
    title: "Blockchain PoW",
    icon: "⛓️",
    type: "ai",
    badge: "reference",
    slides: 2,
    tags: ["Python", "SHA-256", "Threading", "Matplotlib"],
    repoUrl: "https://github.com/PauloRhyanK/Blockchain",
  },
  {
    id: 7,
    title: "Web-Date",
    icon: "💑",
    type: "web",
    badge: "reference",
    slides: 2,
    tags: ["React", "Firebase", "WebRTC", "PeerJS", "Tailwind"],
    repoUrl: "https://github.com/PauloRhyanK/Web-Date",
  },
];
