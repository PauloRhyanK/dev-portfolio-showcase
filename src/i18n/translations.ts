export type Lang = "pt" | "en" | "es";

export const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: "pt", label: "Português", flag: "🇧🇷" },
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇪🇸" },
];

type Dict = {
  nav: { services: string; projects: string; cta: string };
  hero: {
    badge: string;
    role: string;
    bio: string;
    talk: string;
    work: string;
    projectsCta: string;
    stats: { k: string; v: string }[];
  };
  stack: {
    label: string;
    title: string;
    sub: string;
    services: { title: string; description: string }[];
  };
  projects: {
    label: string;
    title: string;
    sub: string;
    all: string;
    empty: string;
    view: string;
    repo: string;
    close: string;
    matter: string;
    stack: string;
    typeLabels: Record<"ai" | "system" | "category" | "web", string>;
    badges: Record<"businessFlow" | "featureDemo" | "reference", string>;
    items: Record<
      number,
      {
        subtitle: string;
        meta: string;
        description: string;
        highlights: string[];
      }
    >;
  };
  contact: {
    label: string;
    title: string;
    sub: string;
    links: { email: string; linkedin: string; github: string; whatsapp: string };
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      send: string;
    };
  };
  footer: { rights: string };
};

export const translations: Record<Lang, Dict> = {
  pt: {
    nav: { services: "Serviços", projects: "Projetos", cta: "Fale comigo" },
    hero: {
      badge: "Disponível para novos projetos",
      role: "Engenheiro de Software & Tech Lead",
      bio: "Construo sistemas de software escaláveis e atuo como parceiro técnico embarcado para empresas que precisam de tecnologia bem feita — da arquitetura à entrega, sem o custo de um time interno completo.",
      projectsCta: "Ver Projetos",
      stats: [
        { k: "5+", v: "Anos Entregando Soluções" },
        { k: "25+", v: "Clientes Atendidos" },
        { k: "Full-stack", v: "Da arquitetura à entrega" },
      ],
      talk: "Vamos conversar",
      work: "Veja meu trabalho",
    },
    stack: {
      label: "Como eu ajudo",
      title: "Tecnologia que move o seu negócio",
      sub: "Um parceiro de tecnologia que entende de negócio — da estratégia à entrega, com a tranquilidade de quem tem a solução nas mãos.",
      services: [
        {
          title: "Parceiro técnico embarcado",
          description:
            "Atuo como o braço de tecnologia da sua empresa — sem o custo e a complexidade de montar um time interno completo.",
        },
        {
          title: "Da ideia à produção",
          description:
            "Cuido de todo o ciclo: arquitetura, desenvolvimento, infraestrutura e entrega. Você foca no negócio, eu cuido da tecnologia.",
        },
        {
          title: "Feito para escalar",
          description:
            "Sistemas construídos para crescer com a sua operação, com performance e confiabilidade desde o primeiro dia.",
        },
        {
          title: "Foco em resultado",
          description:
            "Tecnologia a serviço de objetivos reais de negócio — não soluções complicadas, mas o que de fato gera valor.",
        },
      ],
    },
    projects: {
      label: "Trabalhos selecionados",
      title: "Projetos",
      sub: "Sistemas construídos para operações reais. Clique em um projeto para ver os detalhes.",
      all: "Todos",
      empty: "Nenhum projeto nesta categoria",
      view: "Ver projeto",
      repo: "Repositório",
      close: "Fechar",
      matter: "Por que importa",
      stack: "Stack",
      typeLabels: {
        ai: "IA",
        system: "Sistema",
        category: "Categoria",
        web: "Web",
      },
      badges: {
        businessFlow: "Fluxo de negócio",
        featureDemo: "Demo de recurso",
        reference: "Referência",
      },
      items: {
        1: {
          subtitle: "Plataforma de CRM e funil de vendas",
          meta: "Sistema interno · Parceiro embarcado · Ativo",
          description:
            "Plataforma de CRM e gestão de vendas para uma operação de consórcio. Gerencia cadeias de indicação, qualificação de leads, funis de venda e sincronização com Google Calendar — com acesso por perfil para assessores, gestores e administradores.",
          highlights: [
            "Funil completo da indicação ao fechamento em um só sistema",
            "Sincronização com Google Calendar via OAuth para toda a equipe",
            "Elimina a dependência de ferramentas pesadas como o Salesforce",
          ],
        },
        2: {
          subtitle: "SaaS B2B para a cadeia agrícola",
          meta: "SaaS B2B · IA · Edital FAPES 08/2026",
          description:
            "Gestão de cadeia de suprimentos para produtos agrícolas perecíveis. Um sistema multi-agente baseado em LLM automatiza decisões operacionais — do agendamento da colheita à logística de entrega — construído para o setor agrícola do Espírito Santo.",
          highlights: [
            "Núcleo de IA multi-agente que replaneja a logística em tempo real",
            "Financiado por edital público — trilha de inovação FAPES",
            "Reduz perdas por deterioração ao longo da cadeia do frio",
          ],
        },
        3: {
          subtitle: "CMS para gestão de igrejas",
          meta: "Monorepo · Pagamentos · Open Source",
          description:
            "Sistema de gestão eclesiástica com painel administrativo, gestão financeira integrada com a plataforma Asaas, gerenciamento de eventos e site público. Monorepo com NestJS no backend e React no frontend.",
          highlights: [
            "Integração com gateway de pagamento Asaas e webhooks financeiros",
            "Monorepo full stack com Docker para dev e produção",
            "Controle de acesso baseado em papéis para administradores e líderes",
          ],
        },
        4: {
          subtitle: "App de agendamento para barbearias",
          meta: "Full Stack · Transferência com cliente · Docker",
          description:
            "Sistema completo de agendamento para barbearias com gestão de clientes, barbeiros e administradores. Filtragem dinâmica por especialidade, histórico de agendamentos e cancelamento em tempo real. Projeto construído para demonstração de transferência técnica com cliente.",
          highlights: [
            "Autenticação JWT com acesso por perfil (cliente, barbeiro, admin)",
            "Disponibilidade em tempo real por barbeiro e especialidade",
            "Deploy automatizado: Vercel + Render + Neon",
          ],
        },
        5: {
          subtitle: "CRM financeiro em microserviços",
          meta: "Trabalho de conclusão · Arquitetura distribuída",
          description:
            "Migração de um CRM monolítico para arquitetura de microserviços. Quatro serviços independentes (Auth, Customer, Product, Interaction) com banco de dados isolados, API Gateway e orquestração via Docker Compose.",
          highlights: [
            "Padrão database-per-service com PostgreSQL isolado por serviço",
            "API Gateway com roteamento e autenticação JWT centralizada",
            "Demonstração acadêmica de bifurcação por componentes",
          ],
        },
        6: {
          subtitle: "Simulação de blockchain com Proof-of-Work",
          meta: "Backend · Threading · Análise de performance",
          description:
            "Simulação simplificada de blockchain em Python com mineração por Proof-of-Work e análise de performance com múltiplas threads. Explora como o paralelismo afeta a mineração considerando limitações reais como o GIL do Python.",
          highlights: [
            "Mineração PoW com dificuldade ajustável e validação de integridade",
            "Mineração concorrente multi-thread com competição por nonce",
            "Gráficos de performance e análise de overhead do sistema operacional",
          ],
        },
        7: {
          subtitle: "Presente virtual para casais à distância",
          meta: "Projeto pessoal · WebRTC · Real-time",
          description:
            "Ambiente virtual isométrico para casais à distância com avatares em tempo real, vídeo e áudio via WebRTC e música de fundo. Conexão peer-to-peer por salas com link compartilhável.",
          highlights: [
            "Vídeo e áudio peer-to-peer via PeerJS/WebRTC",
            "Avatares com movimentação em tempo real via Firebase",
            "Projeto criativo feito como presente pessoal",
          ],
        },
      },
    },
    contact: {
      label: "Contato",
      title: "Vamos construir algo juntos",
      sub: "Aberto a parcerias embarcadas, arquitetura de sistemas e desenvolvimento de produto de longo prazo. Vamos falar sobre o seu projeto.",
      links: {
        email: "Email",
        linkedin: "LinkedIn",
        github: "GitHub",
        whatsapp: "WhatsApp",
      },
      form: {
        name: "Nome completo",
        namePlaceholder: "Nome e sobrenome",
        email: "Email profissional",
        emailPlaceholder: "voce@suaempresa.com",
        message: "Como posso ajudar?",
        messagePlaceholder:
          "Conte um pouco sobre a sua empresa, o desafio que você quer resolver e o prazo esperado.",
        send: "Enviar mensagem",
      },
    },
    footer: { rights: "Paulo Kuster · Santa Maria de Jetibá, ES" },
  },

  en: {
    nav: { services: "Services", projects: "Projects", cta: "Get in touch" },
    hero: {
      badge: "Available for new projects",
      role: "Software Engineer & Tech Lead",
      bio: "I build scalable software systems and act as an embedded tech partner for companies that need technology done right — from architecture to deployment, without the overhead of a full in-house team.",
      projectsCta: "View Projects",
      stats: [
        { k: "7+", v: "Projects shipped" },
        { k: "3", v: "Languages" },
        { k: "Full-stack", v: "Architecture to delivery" },
      ],
      talk: "Let's talk",
      work: "See my work",
    },
    stack: {
      label: "How I help",
      title: "Technology that moves your business",
      sub: "A tech partner who understands business — from strategy to delivery, with the peace of mind of having the solution in good hands.",
      services: [
        {
          title: "Embedded tech partner",
          description:
            "I act as your company's technology arm — without the cost and complexity of building a full in-house team.",
        },
        {
          title: "From idea to production",
          description:
            "I handle the entire cycle: architecture, development, infrastructure and delivery. You focus on the business, I handle the tech.",
        },
        {
          title: "Built to scale",
          description:
            "Systems built to grow with your operation, with performance and reliability from day one.",
        },
        {
          title: "Results-focused",
          description:
            "Technology serving real business goals — not complicated solutions, but what actually creates value.",
        },
      ],
    },
    projects: {
      label: "Selected Work",
      title: "Projects",
      sub: "Systems built for real operations. Click a project to see the details.",
      all: "All",
      empty: "No projects in this category",
      view: "View project",
      repo: "Repository",
      close: "Close",
      matter: "What makes it matter",
      stack: "Stack",
      typeLabels: {
        ai: "AI",
        system: "System",
        category: "Category",
        web: "Web",
      },
      badges: {
        businessFlow: "Business flow",
        featureDemo: "Feature demo",
        reference: "Reference",
      },
      items: {
        1: {
          subtitle: "CRM and sales pipeline platform",
          meta: "Internal system · Embedded partner · Active",
          description:
            "CRM and sales management platform for a consórcio operation. Handles referral chains, lead qualification, sales pipelines and Google Calendar sync — with role-based access for assessors, managers and admins.",
          highlights: [
            "Full referral-to-close pipeline in one system",
            "Google Calendar OAuth sync for the whole team",
            "Replaces dependency on heavy tools like Salesforce",
          ],
        },
        2: {
          subtitle: "B2B SaaS for agricultural supply chain",
          meta: "B2B SaaS · AI-powered · FAPES Grant 08/2026",
          description:
            "Supply chain management for perishable agricultural goods. An LLM-based multi-agent system automates operational decisions from harvest scheduling to delivery logistics — built for Espírito Santo's agricultural sector.",
          highlights: [
            "Multi-agent AI core that replans logistics in real time",
            "Government grant funded — FAPES innovation track",
            "Reduces spoilage loss across the cold chain",
          ],
        },
        3: {
          subtitle: "Church management CMS",
          meta: "Monorepo · Payments · Open Source",
          description:
            "Church management system with admin panel, financial management integrated with the Asaas payment platform, event scheduling and public website. Monorepo with NestJS backend and React frontend.",
          highlights: [
            "Asaas payment gateway integration with financial webhooks",
            "Full stack monorepo with Docker for dev and production",
            "Role-based access control for administrators and leaders",
          ],
        },
        4: {
          subtitle: "Barbershop scheduling app",
          meta: "Full Stack · Client handoff · Docker",
          description:
            "Full scheduling system for barbershops with client, barber and admin management. Dynamic specialty filtering, appointment history and real-time cancellation. Built as a client handoff demonstration project.",
          highlights: [
            "JWT auth with role-based access (client, barber, admin)",
            "Real-time availability per barber and specialty",
            "Automated deploy: Vercel + Render + Neon",
          ],
        },
        5: {
          subtitle: "Financial CRM in microservices",
          meta: "Graduation thesis · Distributed architecture",
          description:
            "Migration of a monolithic CRM to microservices architecture. Four independent services (Auth, Customer, Product, Interaction) with isolated databases, API Gateway and Docker Compose orchestration.",
          highlights: [
            "Database-per-service pattern with isolated PostgreSQL instances",
            "API Gateway with centralized JWT routing and authentication",
            "Academic demonstration of component-based bifurcation",
          ],
        },
        6: {
          subtitle: "Proof-of-Work blockchain simulation",
          meta: "Backend · Threading · Performance analysis",
          description:
            "Simplified blockchain simulation in Python with Proof-of-Work mining and multi-thread performance analysis. Explores how parallelism affects mining considering real-world limitations like Python's GIL.",
          highlights: [
            "PoW mining with adjustable difficulty and integrity validation",
            "Concurrent multi-thread mining with nonce competition",
            "Performance graphs and OS scheduling overhead analysis",
          ],
        },
        7: {
          subtitle: "Virtual gift for long-distance couples",
          meta: "Personal project · WebRTC · Real-time",
          description:
            "Virtual isometric environment for long-distance couples with real-time avatars, video and audio via WebRTC and background music. Peer-to-peer room connection with shareable link.",
          highlights: [
            "Peer-to-peer video and audio via PeerJS/WebRTC",
            "Real-time avatar movement via Firebase",
            "Creative project made as a personal gift",
          ],
        },
      },
    },
    contact: {
      label: "Contact",
      title: "Let's build something together",
      sub: "Open to embedded partnerships, system architecture and long-term product development. Let's talk about your project.",
      links: {
        email: "Email",
        linkedin: "LinkedIn",
        github: "GitHub",
        whatsapp: "WhatsApp",
      },
      form: {
        name: "Full name",
        namePlaceholder: "First and last name",
        email: "Work email",
        emailPlaceholder: "you@yourcompany.com",
        message: "How can I help?",
        messagePlaceholder:
          "Tell me a bit about your company, the challenge you want to solve and your expected timeline.",
        send: "Send message",
      },
    },
    footer: { rights: "Paulo Kuster · Santa Maria de Jetibá, ES" },
  },

  es: {
    nav: { services: "Servicios", projects: "Proyectos", cta: "Hablemos" },
    hero: {
      badge: "Disponible para nuevos proyectos",
      role: "Ingeniero de Software & Tech Lead",
      bio: "Construyo sistemas de software escalables y actúo como socio técnico integrado para empresas que necesitan tecnología bien hecha — de la arquitectura a la implementación, sin el coste de un equipo interno completo.",
      projectsCta: "Ver Proyectos",
      stats: [
        { k: "7+", v: "Proyectos entregados" },
        { k: "3", v: "Idiomas" },
        { k: "Full-stack", v: "De la arquitectura a la entrega" },
      ],
      talk: "Hablemos",
      work: "Ver mi trabajo",
    },
    stack: {
      label: "Cómo ayudo",
      title: "Tecnología que impulsa tu negocio",
      sub: "Un socio tecnológico que entiende de negocio — de la estrategia a la entrega, con la tranquilidad de tener la solución en buenas manos.",
      services: [
        {
          title: "Socio técnico integrado",
          description:
            "Actúo como el brazo tecnológico de tu empresa — sin el coste y la complejidad de montar un equipo interno completo.",
        },
        {
          title: "De la idea a producción",
          description:
            "Me encargo de todo el ciclo: arquitectura, desarrollo, infraestructura y entrega. Tú te enfocas en el negocio, yo en la tecnología.",
        },
        {
          title: "Hecho para escalar",
          description:
            "Sistemas construidos para crecer con tu operación, con rendimiento y fiabilidad desde el primer día.",
        },
        {
          title: "Enfocado en resultados",
          description:
            "Tecnología al servicio de objetivos reales de negocio — no soluciones complicadas, sino lo que de verdad genera valor.",
        },
      ],
    },
    projects: {
      label: "Trabajos seleccionados",
      title: "Proyectos",
      sub: "Sistemas construidos para operaciones reales. Haz clic en un proyecto para ver los detalles.",
      all: "Todos",
      empty: "Ningún proyecto en esta categoría",
      view: "Ver proyecto",
      repo: "Repositorio",
      close: "Cerrar",
      matter: "Por qué importa",
      stack: "Stack",
      typeLabels: {
        ai: "IA",
        system: "Sistema",
        category: "Categoría",
        web: "Web",
      },
      badges: {
        businessFlow: "Flujo de negocio",
        featureDemo: "Demo de función",
        reference: "Referencia",
      },
      items: {
        1: {
          subtitle: "Plataforma de CRM y embudo de ventas",
          meta: "Sistema interno · Socio integrado · Activo",
          description:
            "Plataforma de CRM y gestión de ventas para una operación de consorcio. Gestiona cadenas de referidos, calificación de leads, embudos de venta y sincronización con Google Calendar — con acceso por rol para asesores, gerentes y administradores.",
          highlights: [
            "Embudo completo del referido al cierre en un solo sistema",
            "Sincronización con Google Calendar vía OAuth para todo el equipo",
            "Elimina la dependencia de herramientas pesadas como Salesforce",
          ],
        },
        2: {
          subtitle: "SaaS B2B para la cadena agrícola",
          meta: "SaaS B2B · IA · Subvención FAPES 08/2026",
          description:
            "Gestión de la cadena de suministro de productos agrícolas perecederos. Un sistema multiagente basado en LLM automatiza decisiones operativas — desde la programación de la cosecha hasta la logística de entrega — construido para el sector agrícola de Espírito Santo.",
          highlights: [
            "Núcleo de IA multiagente que replanifica la logística en tiempo real",
            "Financiado por subvención pública — vía de innovación FAPES",
            "Reduce las pérdidas por deterioro en la cadena de frío",
          ],
        },
        3: {
          subtitle: "CMS para gestión de iglesias",
          meta: "Monorepo · Pagos · Open Source",
          description:
            "Sistema de gestión eclesiástica con panel administrativo, gestión financiera integrada con la plataforma de pagos Asaas, gestión de eventos y sitio público. Monorepo con NestJS en backend y React en frontend.",
          highlights: [
            "Integración con pasarela de pagos Asaas y webhooks financieros",
            "Monorepo full stack con Docker para desarrollo y producción",
            "Control de acceso por roles para administradores y líderes",
          ],
        },
        4: {
          subtitle: "App de reservas para barberías",
          meta: "Full Stack · Entrega al cliente · Docker",
          description:
            "Sistema completo de reservas para barberías con gestión de clientes, barberos y administradores. Filtrado dinámico por especialidad, historial de citas y cancelación en tiempo real. Construido como demostración de transferencia técnica al cliente.",
          highlights: [
            "Autenticación JWT con acceso por rol (cliente, barbero, admin)",
            "Disponibilidad en tiempo real por barbero y especialidad",
            "Deploy automatizado: Vercel + Render + Neon",
          ],
        },
        5: {
          subtitle: "CRM financiero en microservicios",
          meta: "Trabajo de grado · Arquitectura distribuida",
          description:
            "Migración de un CRM monolítico a arquitectura de microservicios. Cuatro servicios independientes (Auth, Customer, Product, Interaction) con bases de datos aisladas, API Gateway y orquestación con Docker Compose.",
          highlights: [
            "Patrón database-per-service con PostgreSQL aislado por servicio",
            "API Gateway con enrutamiento y autenticación JWT centralizada",
            "Demostración académica de bifurcación por componentes",
          ],
        },
        6: {
          subtitle: "Simulación de blockchain con Proof-of-Work",
          meta: "Backend · Threading · Análisis de rendimiento",
          description:
            "Simulación simplificada de blockchain en Python con minería por Proof-of-Work y análisis de rendimiento con múltiples hilos. Explora cómo el paralelismo afecta la minería considerando limitaciones reales como el GIL de Python.",
          highlights: [
            "Minería PoW con dificultad ajustable y validación de integridad",
            "Minería concurrente multi-hilo con competición por nonce",
            "Gráficos de rendimiento y análisis de overhead del sistema operativo",
          ],
        },
        7: {
          subtitle: "Regalo virtual para parejas a distancia",
          meta: "Proyecto personal · WebRTC · Tiempo real",
          description:
            "Entorno virtual isométrico para parejas a distancia con avatares en tiempo real, vídeo y audio vía WebRTC y música de fondo. Conexión peer-to-peer por salas con enlace compartible.",
          highlights: [
            "Vídeo y audio peer-to-peer vía PeerJS/WebRTC",
            "Movimiento de avatares en tiempo real vía Firebase",
            "Proyecto creativo hecho como regalo personal",
          ],
        },
      },
    },
    contact: {
      label: "Contacto",
      title: "Construyamos algo juntos",
      sub: "Abierto a colaboraciones integradas, arquitectura de sistemas y desarrollo de producto a largo plazo. Hablemos de tu proyecto.",
      links: {
        email: "Email",
        linkedin: "LinkedIn",
        github: "GitHub",
        whatsapp: "WhatsApp",
      },
      form: {
        name: "Nombre completo",
        namePlaceholder: "Nombre y apellido",
        email: "Email profesional",
        emailPlaceholder: "tu@tuempresa.com",
        message: "¿Cómo puedo ayudarte?",
        messagePlaceholder:
          "Cuéntame un poco sobre tu empresa, el desafío que quieres resolver y el plazo esperado.",
        send: "Enviar mensaje",
      },
    },
    footer: { rights: "Paulo Kuster · Santa Maria de Jetibá, ES" },
  },
};
