export type ProjectType = "ai" | "system" | "category" | "web";
export type ProjectBadge = "businessFlow" | "featureDemo" | "reference";

export type ProjectMedia = { type: "image" | "video"; src: string };

export type Project = {
  id: number;
  title: string;
  icon: string;
  type: ProjectType;
  badge: ProjectBadge;
  slides: number;
  tags: string[];
  media?: ProjectMedia[];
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
    media: [
      { type: "video", src: "/assets/projects/Cais/cais.webm" },
      { type: "image", src: "/assets/projects/Cais/leads.webp" },
      { type: "image", src: "/assets/projects/Cais/Vendas.webp" },
      { type: "image", src: "/assets/projects/Cais/TVpng.webp" },
    ],
  },
  {
    id: 2,
    title: "AgroFlow",
    icon: "🌾",
    type: "ai",
    badge: "businessFlow",
    slides: 6,
    tags: ["TypeScript", "Node.js", "React", "PostgreSQL", "LLM Agents"],
    media: [
      { type: "image", src: "/assets/projects/Agroflow/Home.webp" },
      { type: "image", src: "/assets/projects/Agroflow/App.webp" },
      { type: "image", src: "/assets/projects/Agroflow/Vendas.webp" },
      { type: "image", src: "/assets/projects/Agroflow/Estoque.webp" },
      { type: "image", src: "/assets/projects/Agroflow/Cargas.webp" },
      { type: "image", src: "/assets/projects/Agroflow/Rastreio.webp" },
    ],
  },
  {
    id: 3,
    title: "ChurchManager",
    icon: "⛪",
    type: "system",
    badge: "featureDemo",
    slides: 4,
    tags: ["NestJS", "React", "PostgreSQL", "Docker", "Asaas API"],
    media: [
      { type: "image", src: "/assets/projects/churhcmanager/Home.webp" },
      { type: "image", src: "/assets/projects/churhcmanager/Eventos.webp" },
      { type: "image", src: "/assets/projects/churhcmanager/Ingressos.webp" },
      { type: "image", src: "/assets/projects/churhcmanager/Relatorios.webp" },
    ],
    repoUrl: "https://github.com/PauloRhyanK/ChurchManager",
  },
  {
    id: 4,
    title: "CRM AI Assistant",
    icon: "🤖",
    type: "ai",
    badge: "businessFlow",
    slides: 5,
    tags: ["React", "TypeScript", "Tailwind", "Recharts", "LLM Agents"],
    media: [
      { type: "video", src: "/assets/projects/crm/crm-video.webm" },
      { type: "image", src: "/assets/projects/crm/crm-home.webp" },
      { type: "image", src: "/assets/projects/crm/crm-Pipeline.webp" },
      { type: "image", src: "/assets/projects/crm/crm-persona.webp" },
      { type: "image", src: "/assets/projects/crm/crm-posvenda.webp" },
    ],
  },
  {
    id: 5,
    title: "Batch PIX Processor",
    icon: "💸",
    type: "system",
    badge: "businessFlow",
    slides: 3,
    tags: ["Node.js", "TypeScript", "PIX API", "PostgreSQL", "Queue"],
    repoUrl: "https://github.com/PauloRhyanK/batch-pix-processor",
    media: [
      { type: "video", src: "/assets/projects/processpix/processpix-video.webm" },
      { type: "image", src: "/assets/projects/processpix/processpix.webp" },
      { type: "image", src: "/assets/projects/processpix/processpix-finish.webp" },
    ],
  },
  {
    id: 6,
    title: "News Portals",
    icon: "📰",
    type: "category",
    badge: "reference",
    slides: 4,
    tags: ["PHP", "JavaScript", "AWS", "Cloudflare", "Jenkins"],
    media: [
      { type: "image", src: "/assets/projects/sitenews/DP-home.webp" },
      { type: "image", src: "/assets/projects/sitenews/DP-Notice.webp" },
      { type: "image", src: "/assets/projects/sitenews/RP-Home.webp" },
      { type: "image", src: "/assets/projects/sitenews/RP-Notice.webp" },
    ],
  },
  {
    id: 7,
    title: "Scheduling Platform",
    icon: "💈",
    type: "web",
    badge: "featureDemo",
    slides: 1,
    tags: ["Next.js 15", "Prisma", "PostgreSQL", "JWT", "Docker"],
    repoUrl: "https://github.com/PauloRhyanK/ClickBeard_PauloKuster",
    media: [
      { type: "image", src: "/assets/projects/clickbear/image.webp" },
    ],
  },
  {
    id: 8,
    title: "Blockchain PoW",
    icon: "⛓️",
    type: "ai",
    badge: "reference",
    slides: 2,
    tags: ["Python", "SHA-256", "Threading", "Matplotlib"],
    repoUrl: "https://github.com/PauloRhyanK/Blockchain",
  },
  {
    id: 9,
    title: "Web-Date",
    icon: "💑",
    type: "web",
    badge: "reference",
    slides: 2,
    tags: ["React", "Firebase", "WebRTC", "PeerJS", "Tailwind"],
    repoUrl: "https://github.com/PauloRhyanK/Web-Date",
  },
];
