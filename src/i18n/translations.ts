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
      label: "Serviços",
      title: "Como posso te ajudar",
      sub: "Trabalho lado a lado com você, com conversa clara e sem jargão, para transformar a sua ideia em algo que funciona de verdade no dia a dia.",
      services: [
        {
          title: "Desenvolvimento sob medida",
          description:
            "Crio sistemas web e plataformas do zero, pensados para o seu jeito de trabalhar — e não um molde genérico que você precisa se encaixar.",
        },
        {
          title: "Parceria próxima",
          description:
            "Acompanho seu projeto de perto, do primeiro rascunho à entrega, com conversas francas e atualizações que você entende sem ser da área.",
        },
        {
          title: "Modernização de sistemas",
          description:
            "Reformulo, conecto e dou manutenção em sistemas que você já usa, para que voltem a acompanhar o ritmo do seu negócio.",
        },
        {
          title: "Suporte que continua",
          description:
            "Depois do lançamento eu não sumo. Continuo por perto para ajustar, melhorar e evoluir conforme a sua operação cresce.",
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
          subtitle: "CRM com copiloto de IA em tempo real",
          meta: "IA · Vendas · Qualificação automatizada",
          description:
            "CRM inteligente com assistente de IA embarcado que atua em tempo real durante reuniões de vendas. Transcreve conversas, preenche formulário BANT automaticamente, detecta objeções e sugere argumentos. Pipeline Kanban com movimentação automática de leads baseada em IA.",
          highlights: [
            "Copiloto de IA que transcreve e qualifica leads em tempo real",
            "Detecção automática de objeções com argumentos sugeridos",
            "Pipeline Kanban com dossiê gerado por IA ao final de cada reunião",
          ],
        },
        5: {
          subtitle: "Processamento PIX em lote para empresas",
          meta: "Fintech · Pagamentos em massa · Automação",
          description:
            "Plataforma de processamento de pagamentos PIX em lote para operações empresariais. Upload de planilhas com centenas de pagamentos, validação em massa, processamento assíncrono via fila e relatório consolidado. Reduz horas de trabalho manual para minutos.",
          highlights: [
            "Processamento de centenas de pagamentos PIX em uma única operação",
            "Validação em massa com relatório de erros antes do envio",
            "Fila assíncrona com status em tempo real e comprovantes consolidados",
          ],
        },
        6: {
          subtitle: "Mais de 10 portais — CMS multiplataforma",
          meta: "Mais de 10 projetos · Sites em produção",
          description:
            "Mais de 10 portais de notícias construídos e mantidos em um CMS multiplataforma de larga escala. Pipelines de publicação automatizados, responsividade mobile, acessibilidade e otimização de performance via Cloudflare e AWS.",
          highlights: [
            "Sistemas de conteúdo escalados com mais de 10 anos em produção",
            "Performance ajustada para entrega de notícias de alto tráfego",
            "Fluxos de publicação automatizados com CI/CD",
          ],
        },
        7: {
          subtitle: "Plataforma de agendamento de serviços",
          meta: "Full Stack · SaaS B2B · Docker",
          description:
            "Sistema completo de agendamento e gerenciamento de serviços com controle de acesso para clientes, prestadores e administradores. Oferece controle de disponibilidade em tempo real, filtragem dinâmica e painel administrativo.",
          highlights: [
            "Autenticação JWT com controle de acesso baseado em regras (RBAC)",
            "Gestão de horários e disponibilidade em tempo real por prestador",
            "Integração contínua e deploy simplificado via Docker",
          ],
        },
        8: {
          subtitle: "Simulação de blockchain com Proof-of-Work",
          meta: "Backend · Threading · Análise de performance",
          description:
            "Simulação simplificada de blockchain em Python com mineração por Proof-of-Work e análise de performance com múltiplas threads.",
          highlights: [
            "Mineração PoW com dificuldade ajustável e validação de integridade",
            "Mineração concorrente multi-thread com competição por nonce",
            "Gráficos de performance e análise de overhead do sistema operacional",
          ],
        },
        9: {
          subtitle: "Presente virtual para casais à distância",
          meta: "Projeto pessoal · WebRTC · Real-time",
          description:
            "Ambiente virtual isométrico para casais à distância com avatares em tempo real, vídeo e áudio via WebRTC e música de fundo.",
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
        { k: "5+", v: "Years Delivering Solutions" },
        { k: "25+", v: "Clients Served" },
        { k: "Full-stack", v: "Architecture to delivery" },
      ],
      talk: "Let's talk",
      work: "See my work",
    },
    stack: {
      label: "Services",
      title: "How I can help you",
      sub: "I work right alongside you, with clear talk and no jargon, to turn your idea into something that actually works day to day.",
      services: [
        {
          title: "Custom development",
          description:
            "I build web systems and platforms from scratch, shaped around the way you work — not a generic template you have to fit into.",
        },
        {
          title: "A close partnership",
          description:
            "I stay close to your project, from the first sketch to delivery, with honest conversations and updates you can follow without being technical.",
        },
        {
          title: "System modernization",
          description:
            "I rebuild, connect and maintain the systems you already use, so they keep up with the pace of your business again.",
        },
        {
          title: "Support that sticks around",
          description:
            "I don't disappear after launch. I stay around to adjust, improve and evolve things as your operation grows.",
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
          subtitle: "CRM with real-time AI copilot",
          meta: "AI · Sales · Automated qualification",
          description:
            "Intelligent CRM with an embedded AI assistant that operates in real time during sales meetings. Transcribes conversations, auto-fills BANT forms, detects objections and suggests counter-arguments. Kanban pipeline with AI-driven automatic lead movement.",
          highlights: [
            "AI copilot that transcribes and qualifies leads in real time",
            "Automatic objection detection with suggested arguments",
            "Kanban pipeline with AI-generated dossier after each meeting",
          ],
        },
        5: {
          subtitle: "Batch PIX processing for enterprises",
          meta: "Fintech · Mass payments · Automation",
          description:
            "Batch PIX payment processing platform for enterprise operations. Spreadsheet upload with hundreds of payments, mass validation, async queue processing and consolidated reporting. Reduces hours of manual work to minutes.",
          highlights: [
            "Process hundreds of PIX payments in a single operation",
            "Mass validation with error report before submission",
            "Async queue with real-time status and consolidated receipts",
          ],
        },
        6: {
          subtitle: "10+ portals — multiplatform CMS",
          meta: "10+ projects · Live production sites",
          description:
            "Over 10 news portals built and maintained on a large-scale multiplatform CMS. Automated publishing pipelines, mobile responsiveness, accessibility and performance optimization via Cloudflare and AWS.",
          highlights: [
            "Scaled content systems with 10+ years in production",
            "Performance tuned for high-traffic news delivery",
            "CI/CD automated publishing workflows",
          ],
        },
        7: {
          subtitle: "Service scheduling platform",
          meta: "Full Stack · B2B SaaS · Docker",
          description:
            "Comprehensive scheduling and service management system with role-based access for clients, providers, and administrators. Offers real-time availability tracking, dynamic filtering, and a powerful admin panel.",
          highlights: [
            "JWT authentication with role-based access control (RBAC)",
            "Real-time availability and schedule management per provider",
            "Continuous integration and simplified deployment using Docker",
          ],
        },
        8: {
          subtitle: "Proof-of-Work blockchain simulation",
          meta: "Backend · Threading · Performance analysis",
          description:
            "Simplified blockchain simulation in Python with Proof-of-Work mining and multi-thread performance analysis.",
          highlights: [
            "PoW mining with adjustable difficulty and integrity validation",
            "Concurrent multi-thread mining with nonce competition",
            "Performance graphs and OS scheduling overhead analysis",
          ],
        },
        9: {
          subtitle: "Virtual gift for long-distance couples",
          meta: "Personal project · WebRTC · Real-time",
          description:
            "Virtual isometric environment for long-distance couples with real-time avatars, video and audio via WebRTC and background music.",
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
        { k: "5+", v: "Años Entregando Soluciones" },
        { k: "25+", v: "Clientes Atendidos" },
        { k: "Full-stack", v: "De la arquitectura a la entrega" },
      ],
      talk: "Hablemos",
      work: "Ver mi trabajo",
    },
    stack: {
      label: "Servicios",
      title: "Cómo puedo ayudarte",
      sub: "Trabajo codo a codo contigo, con conversación clara y sin jerga, para convertir tu idea en algo que de verdad funciona en el día a día.",
      services: [
        {
          title: "Desarrollo a medida",
          description:
            "Creo sistemas web y plataformas desde cero, pensados para tu forma de trabajar — y no una plantilla genérica a la que tienes que adaptarte.",
        },
        {
          title: "Una colaboración cercana",
          description:
            "Acompaño tu proyecto de cerca, del primer boceto a la entrega, con conversaciones francas y actualizaciones que entiendes sin ser del área.",
        },
        {
          title: "Modernización de sistemas",
          description:
            "Renuevo, conecto y mantengo los sistemas que ya usas, para que vuelvan a seguir el ritmo de tu negocio.",
        },
        {
          title: "Soporte que se queda",
          description:
            "No desaparezco tras el lanzamiento. Sigo cerca para ajustar, mejorar y evolucionar a medida que tu operación crece.",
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
          subtitle: "CRM con copiloto de IA en tiempo real",
          meta: "IA · Ventas · Calificación automatizada",
          description:
            "CRM inteligente con asistente de IA integrado que opera en tiempo real durante reuniones de ventas. Transcribe conversaciones, completa formularios BANT automáticamente, detecta objeciones y sugiere contraargumentos. Pipeline Kanban con movimiento automático de leads basado en IA.",
          highlights: [
            "Copiloto de IA que transcribe y califica leads en tiempo real",
            "Detección automática de objeciones con argumentos sugeridos",
            "Pipeline Kanban con dosier generado por IA al final de cada reunión",
          ],
        },
        5: {
          subtitle: "Procesamiento PIX por lotes para empresas",
          meta: "Fintech · Pagos masivos · Automatización",
          description:
            "Plataforma de procesamiento de pagos PIX por lotes para operaciones empresariales. Carga de planillas con cientos de pagos, validación masiva, procesamiento asíncrono vía cola y reportes consolidados. Reduce horas de trabajo manual a minutos.",
          highlights: [
            "Procesamiento de cientos de pagos PIX en una sola operación",
            "Validación masiva con reporte de errores antes del envío",
            "Cola asíncrona con estado en tiempo real y comprobantes consolidados",
          ],
        },
        6: {
          subtitle: "Más de 10 portales — CMS multiplataforma",
          meta: "Más de 10 proyectos · Sitios en producción",
          description:
            "Más de 10 portales de noticias construidos y mantenidos en un CMS multiplataforma de gran escala. Pipelines de publicación automatizados, responsividad móvil, accesibilidad y optimización de rendimiento vía Cloudflare y AWS.",
          highlights: [
            "Sistemas de contenido escalados con más de 10 años en producción",
            "Rendimiento ajustado para entrega de noticias de alto tráfico",
            "Flujos de publicación automatizados con CI/CD",
          ],
        },
        7: {
          subtitle: "Plataforma de reserva de servicios",
          meta: "Full Stack · SaaS B2B · Docker",
          description:
            "Sistema completo de reservas y gestión de servicios con control de acceso para clientes, proveedores y administradores. Ofrece control de disponibilidad en tiempo real, filtrado dinámico y panel administrativo.",
          highlights: [
            "Autenticación JWT con control de acceso basado en reglas (RBAC)",
            "Gestión de horarios y disponibilidad en tempo real por proveedor",
            "Integración continua y despliegue simplificado mediante Docker",
          ],
        },
        8: {
          subtitle: "Simulación de blockchain con Proof-of-Work",
          meta: "Backend · Threading · Análisis de rendimiento",
          description:
            "Simulación simplificada de blockchain en Python con minería por Proof-of-Work y análisis de rendimiento con múltiples hilos.",
          highlights: [
            "Minería PoW con dificultad ajustable y validación de integridad",
            "Minería concurrente multi-hilo con competición por nonce",
            "Gráficos de rendimiento y análisis de overhead del sistema operativo",
          ],
        },
        9: {
          subtitle: "Regalo virtual para parejas a distancia",
          meta: "Proyecto personal · WebRTC · Tiempo real",
          description:
            "Entorno virtual isométrico para parejas a distancia con avatares en tiempo real, vídeo y audio vía WebRTC y música de fondo.",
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
