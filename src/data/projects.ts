export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string;
  repoUrl: string;
};

export const mockProjects: Project[] = [
  {
    id: 1,
    title: "BLOCKCHAIN EM GO",
    description:
      "Ledger distribuído para rastreabilidade de cadeia de suprimentos suportando 10k TPS.",
    tags: ["Go", "gRPC", "Docker", "PostgreSQL"],
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop",
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    id: 2,
    title: "CMS MULTIPLATAFORMA",
    description:
      "Sistema headless construído do zero para servir conteúdo via GraphQL para web e mobile.",
    tags: ["Next.js", "Node.js", "GraphQL", "Redis"],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    id: 3,
    title: "MOTOR DE PAGAMENTOS",
    description:
      "Microserviço de reconciliação financeira integrado com Stripe e PayPal.",
    tags: ["Python", "FastAPI", "AWS", "Kafka"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    liveUrl: "#",
    repoUrl: "#",
  },
];