/* ============ Portfolio data + i18n ============ */
export const PORTFOLIO = {
  meta: {
    name: "Breno Amorim",
    email: "brenocesarsamorim@gmail.com",
    phone: "+55 81 99495-6483",
    location: "Camaragibe, PE",
    github: "https://github.com/Brenin0",
    githubUser: "Brenin0",
    linkedin: "https://linkedin.com/in/breno-amorim-98653b24a",
    linkedinUser: "breno-amorim",
  },

  // roles cycled in the hero typewriter
  roles: {
    pt: ["Desenvolvedor Full Stack", "Engenheiro de Automação", "Construtor de soluções com IA", "Estagiário de TI"],
    en: ["Full Stack Developer", "Automation Engineer", "AI Solutions Builder", "IT Intern"],
  },

  i18n: {
    pt: {
      nav: { about: "Sobre", projects: "Projetos", experience: "Experiência", skills: "Competências", education: "Formação", contact: "Contato" },
      hero: {
        status: "Disponível para novas oportunidades",
        h1a: "Desenvolvedor", h1b: "Full Stack & IA",
        desc: "Construo sistemas web do back ao front, automatizo processos e crio soluções inteligentes com machine learning e agentes autônomos.",
        ctaPrimary: "Ver projetos", ctaGhost: "Entrar em contato",
        stats: [
          { num: "5", lbl: "projetos reais" },
          { num: "6+", lbl: "linguagens" },
          { num: "2", lbl: "formações" },
        ],
      },
      about: {
        eyebrow: "Sobre mim",
        title: "Versátil por natureza, técnico por escolha",
        p1: "Sou <strong>Desenvolvedor Full Stack</strong> com experiência prática em Python, TypeScript e Node.js, atuando atualmente como <strong>Estagiário de TI</strong> na A Nova Educação.",
        p2: "Meu perfil é versátil: desenvolvo sistemas web completos, trabalho com análise de dados e construo soluções com <strong>IA e automação inteligente</strong>. Gosto de transformar problemas reais em sistemas que funcionam sozinhos.",
        p3: "Sou <strong>Tecnólogo em Análise e Desenvolvimento de Sistemas</strong> (UNINASSAU) e curso <strong>Engenharia de Software</strong> na Jala University. Inglês avançado.",
        tag: "Camaragibe, PE · Brasil",
        chips: ["Full Stack", "IA & Automação", "Machine Learning", "Análise de Dados", "Inglês Avançado"],
      },
      projects: {
        eyebrow: "Projetos",
        title: "5 projetos reais em órbita",
        sub: "Clique em um nó para explorar. Projetos conectados compartilham tecnologia.",
        hint: "→ clique nos nós · arraste para pausar a rotação · clique no fundo para fechar",
      },
      experience: { eyebrow: "Experiência", title: "Onde eu atuo", current: "Atual" },
      skills: { eyebrow: "Competências", title: "Stack técnica" },
      education: { eyebrow: "Formação & Idiomas", title: "Base acadêmica", langTitle: "Idiomas", forecast: "Previsão", done: "Concluído", current: "Cursando" },
      contact: {
        eyebrow: "Contato",
        title1: "Vamos construir", title2: "algo juntos",
        sub: "Estou aberto a estágios, projetos freelance e oportunidades full stack. Respondo rápido.",
        cta: "Enviar e-mail", resume: "Baixar currículo",
      },
      footer: "Construído com código, café e curiosidade.",
    },
    en: {
      nav: { about: "About", projects: "Projects", experience: "Experience", skills: "Skills", education: "Education", contact: "Contact" },
      hero: {
        status: "Open to new opportunities",
        h1a: "Full Stack", h1b: "& AI Developer",
        desc: "I build web systems from back to front, automate processes and craft intelligent solutions with machine learning and autonomous agents.",
        ctaPrimary: "View projects", ctaGhost: "Get in touch",
        stats: [
          { num: "5", lbl: "real projects" },
          { num: "6+", lbl: "languages" },
          { num: "2", lbl: "degrees" },
        ],
      },
      about: {
        eyebrow: "About me",
        title: "Versatile by nature, technical by choice",
        p1: "I'm a <strong>Full Stack Developer</strong> with hands-on experience in Python, TypeScript and Node.js, currently working as an <strong>IT Intern</strong> at A Nova Educação.",
        p2: "My profile is versatile: I build complete web systems, work with data analysis and craft solutions with <strong>AI and intelligent automation</strong>. I love turning real problems into systems that run on their own.",
        p3: "I hold a <strong>Technologist degree in Systems Analysis & Development</strong> (UNINASSAU) and I'm pursuing <strong>Software Engineering</strong> at Jala University. Advanced English.",
        tag: "Camaragibe, PE · Brazil",
        chips: ["Full Stack", "AI & Automation", "Machine Learning", "Data Analysis", "Advanced English"],
      },
      projects: {
        eyebrow: "Projects",
        title: "5 real projects in orbit",
        sub: "Click a node to explore. Connected projects share technology.",
        hint: "→ click the nodes · drag to pause rotation · click background to close",
      },
      experience: { eyebrow: "Experience", title: "Where I work", current: "Current" },
      skills: { eyebrow: "Skills", title: "Technical stack" },
      education: { eyebrow: "Education & Languages", title: "Academic base", langTitle: "Languages", forecast: "Expected", done: "Completed", current: "In progress" },
      contact: {
        eyebrow: "Contact",
        title1: "Let's build", title2: "something together",
        sub: "I'm open to internships, freelance projects and full stack opportunities. I reply fast.",
        cta: "Send email", resume: "Download résumé",
      },
      footer: "Built with code, coffee and curiosity.",
    },
  },

  // projects for the orbital timeline. relatedIds connect by shared tech/domain
  projects: [
    {
      id: 1, icon: "cards", status: "completed", energy: 95,
      title: { pt: "API Uno", en: "Uno API" },
      tag: { pt: "Jogo Full Stack", en: "Full Stack Game" },
      date: "2025",
      desc: {
        pt: "Sistema completo do jogo Uno com todas as regras e comunicação em tempo real. Back-end Node + Socket.IO, front React, versão desktop com Electron e testes com Jest.",
        en: "Complete Uno card game with full rules and real-time communication. Node + Socket.IO back-end, React front, desktop build with Electron and Jest tests.",
      },
      stack: ["TypeScript", "React", "Node.js", "Socket.IO", "Prisma", "MySQL", "Electron", "Jest"],
      relatedIds: [4],
      repo: "https://github.com/Brenin0",
    },
    {
      id: 2, icon: "agent", status: "completed", energy: 88,
      title: { pt: "Agente de IA · Prospecção", en: "AI Agent · Prospecting" },
      tag: { pt: "Agente Autônomo", en: "Autonomous Agent" },
      date: "2025",
      desc: {
        pt: "Agente autônomo na plataforma Google Antigravity que automatiza pesquisa e qualificação de leads de restaurantes em 4 cidades dos EUA, com agentes assíncronos coletando e estruturando dados.",
        en: "Autonomous agent on Google Antigravity automating research and lead qualification for restaurants across 4 US cities, with async agents collecting and structuring data.",
      },
      stack: ["Google Antigravity", "Python", "Async Agents", "Browser Automation"],
      relatedIds: [3, 5],
      repo: "https://github.com/Brenin0",
    },
    {
      id: 3, icon: "bot", status: "completed", energy: 82,
      title: { pt: "Bot Mercado Livre + WhatsApp", en: "Mercado Livre + WhatsApp Bot" },
      tag: { pt: "Automação / Scraping", en: "Automation / Scraping" },
      date: "2025",
      desc: {
        pt: "Robô autônomo de web scraping que conecta ao Mercado Livre, pesquisa produtos, gera links de afiliado e envia mensagens personalizadas via WhatsApp com imagem, título, preço e link.",
        en: "Autonomous web-scraping bot that connects to Mercado Livre, searches products, generates affiliate links and sends personalized WhatsApp messages with image, title, price and link.",
      },
      stack: ["Python", "Selenium", "Web Scraping", "WhatsApp API"],
      relatedIds: [2],
      repo: "https://github.com/Brenin0",
    },
    {
      id: 4, icon: "brain", status: "completed", energy: 90,
      title: { pt: "Chatbot Educacional com IA", en: "Educational AI Chatbot" },
      tag: { pt: "Machine Learning", en: "Machine Learning" },
      date: "2024",
      desc: {
        pt: "Chatbot para ensino de inglês com modelo de IA treinado do zero pela equipe (sem API de terceiros). Gera respostas em texto e imagens educacionais. Ciclo completo de ML: coleta, treino e deploy.",
        en: "English-teaching chatbot with an AI model trained from scratch by the team (no third-party API). Generates both text answers and educational images. Full ML cycle: data, training and deploy.",
      },
      stack: ["Python", "Machine Learning", "NLP", "Model Training", "Text/Image Gen"],
      relatedIds: [1, 5],
      repo: "https://github.com/Brenin0",
    },
    {
      id: 5, icon: "chart", status: "completed", energy: 78,
      title: { pt: "Recomendação de Jogos", en: "Game Recommender" },
      tag: { pt: "Análise de Dados", en: "Data Analysis" },
      date: "2024",
      desc: {
        pt: "Sistema que analisa preferências do usuário e sugere jogos por similaridade usando dados reais. Análise exploratória de dados e algoritmos de recomendação.",
        en: "System that analyzes user preferences and suggests games by similarity using real data. Exploratory data analysis and recommendation algorithms.",
      },
      stack: ["Python", "pandas", "Data Analysis", "Recommendation"],
      relatedIds: [2, 4],
      repo: "https://github.com/Brenin0",
    },
  ],

  experience: [
    {
      role: "Estagiário de TI", roleEn: "IT Intern",
      company: "A Nova Educação",
      when: { pt: "Jan 2026 — Atual", en: "Jan 2026 — Present" },
      where: { pt: "Recife, PE · Remoto", en: "Recife, PE · Remote" },
      bullets: {
        pt: [
          "Desenvolvimento e atualização de sistemas de intranet e avaliação institucional, garantindo melhorias contínuas.",
          "Gerenciamento completo do site WordPress corporativo: conteúdo, manutenção técnica e otimizações.",
          "Administração da plataforma Hostinger: hospedagem, domínios e configurações técnicas.",
          "Suporte técnico aos usuários, incluindo controle de acessos e resolução de problemas.",
        ],
        en: [
          "Developed and maintained intranet and institutional assessment systems, ensuring continuous improvements.",
          "Full management of the corporate WordPress site: content, technical maintenance and optimizations.",
          "Administration of the Hostinger platform: hosting, domains and technical settings.",
          "Technical support to users, including access control and troubleshooting.",
        ],
      },
      tech: ["WordPress", "Hostinger", "PHP", "MySQL", "Intranet"],
    },
  ],

  skills: [
    { icon: "code", title: { pt: "Linguagens", en: "Languages" }, items: ["Python", "TypeScript", "JavaScript", "Node.js", "Java", "C#"] },
    { icon: "layout", title: { pt: "Front-end", en: "Front-end" }, items: ["React", "Next.js", "HTML", "CSS"] },
    { icon: "server", title: { pt: "Back-end", en: "Back-end" }, items: ["Node.js", "Express", "Django", "Spring Boot", "REST APIs"] },
    { icon: "database", title: { pt: "Bancos de Dados", en: "Databases" }, items: ["MySQL", "PostgreSQL", "MongoDB"] },
    { icon: "ai", title: { pt: "IA & ML", en: "AI & ML" }, items: ["Machine Learning", "Autonomous Agents", "GenAI", "n8n"] },
    { icon: "chart", title: { pt: "Dados & BI", en: "Data & BI" }, items: ["Power BI", "pandas", "matplotlib", "Data Analysis"] },
    { icon: "tool", title: { pt: "DevOps & Ferramentas", en: "DevOps & Tools" }, items: ["Git", "GitHub", "Docker", "WordPress", "Prisma ORM"] },
    { icon: "flow", title: { pt: "Metodologias", en: "Methodologies" }, items: ["Scrum", "Kanban", "Agile"] },
  ],

  education: [
    {
      degree: { pt: "Bacharelado em Engenharia de Software", en: "B.Sc. in Software Engineering" },
      school: "Jala University",
      when: "Jul 2023 — Jul 2027",
      status: "current",
    },
    {
      degree: { pt: "Tecnólogo em Análise e Desenvolvimento de Sistemas", en: "Technologist in Systems Analysis & Development" },
      school: "UNINASSAU",
      when: "Fev 2022 — Mai 2026",
      status: "done",
    },
  ],

  languages: [
    { name: { pt: "Português", en: "Portuguese" }, level: { pt: "Nativo", en: "Native" }, pct: 100 },
    { name: { pt: "Inglês", en: "English" }, level: { pt: "Avançado", en: "Advanced" }, pct: 85 },
    { name: { pt: "Espanhol", en: "Spanish" }, level: { pt: "Básico", en: "Basic" }, pct: 35 },
  ],
};
