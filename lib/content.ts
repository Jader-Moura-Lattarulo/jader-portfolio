export const locales = ["pt", "en"] as const;
export type Lang = (typeof locales)[number];

export function hasLocale(value: string): value is Lang {
  return (locales as readonly string[]).includes(value);
}

type T = Record<Lang, string>;
type TList = Record<Lang, string[]>;

export const SITE_URL = "https://jader.orbiteksolutions.com.br";
export const EMAIL = "jader-dev@orbiteksolutions.com.br";
export const WHATSAPP = "https://wa.me/5511991779858";
export const GITHUB = "https://github.com/Jader-Moura-Lattarulo";
export const LINKEDIN = "https://www.linkedin.com/in/dev-jader/";
export const CV_PDF = "/cv/jader-moura-lattarulo-cv.pdf";
export const ORBITEK = "https://orbiteksolutions.com.br";
export const SOURCE_REPO = "https://github.com/Jader-Moura-Lattarulo/jader-portfolio";

export type Vinculo = "bf" | "freela" | "pessoal";

export const vinculoLabel: Record<Vinculo, T> = {
  bf: { pt: "Business Force", en: "Business Force" },
  freela: { pt: "Freelance", en: "Freelance" },
  pessoal: { pt: "Projeto pessoal", en: "Personal project" },
};

export type Project = {
  slug: string;
  name: string;
  vinculo: Vinculo;
  kind: T;
  summary: T;
  highlights: TList;
  stack: string[];
  video?: boolean;
  note?: T;
  /** Endereço público do app, quando está no ar */
  url?: string;
};

export const projects: Project[] = [
  {
    slug: "monpaineis",
    name: "Monpainéis",
    vinculo: "freela",
    video: true,
    kind: {
      pt: "App de almoxarifado e expedição para tablet",
      en: "Warehouse and shipping app for tablets",
    },
    summary: {
      pt: "Leva para o tablet a operação de almoxarifado e chão de fábrica de uma indústria, integrada ao ERP. Substitui papel e planilha na separação, no inventário, na embalagem e na expedição.",
      en: "Brings a factory's warehouse and shop-floor work to the tablet, integrated with the ERP. It replaces paper and spreadsheets in picking, inventory, packing and shipping.",
    },
    highlights: {
      pt: [
        "PWA instalável, pensado para uso com uma mão no chão de fábrica",
        "Embalagem com fotos, canhoto digital e assinatura na expedição",
        "Perfis de acesso, etiquetas e relatórios a partir da API do ERP",
      ],
      en: [
        "Installable PWA, designed for one-handed use on the shop floor",
        "Packing with photos, digital delivery receipt and signature at shipping",
        "Access profiles, labels and reports built on the ERP's API",
      ],
    },
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "PWA"],
  },
  {
    slug: "central-sogamax",
    name: "Central Sogamax",
    vinculo: "freela",
    video: true,
    kind: {
      pt: "Base de conhecimento corporativa",
      en: "Corporate knowledge base",
    },
    summary: {
      pt: "Reúne processos e treinamentos que viviam em arquivos soltos. A busca encontra o trecho certo dentro de PDFs, documentos e transcrições de vídeo.",
      en: "Brings together processes and training material that lived in scattered files. Search finds the right passage inside PDFs, documents and video transcripts.",
    },
    highlights: {
      pt: [
        "Três níveis de acesso: diretoria, veteranos e equipe de base",
        "Sugestões de melhoria com fluxo de aprovação pelos líderes",
        "Formulários dinâmicos e player de vídeo próprio",
      ],
      en: [
        "Three access levels: directors, senior staff and frontline team",
        "Improvement suggestions with an approval flow for team leads",
        "Dynamic forms and a custom video player",
      ],
    },
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Docker"],
  },
  {
    slug: "cosesan",
    name: "Cosesan",
    vinculo: "bf",
    video: true,
    kind: {
      pt: "Gestão de ocorrências em campo",
      en: "Field incident management",
    },
    summary: {
      pt: "Painel web com mapas de calor e dashboards, mais um app para os agentes de campo registrarem vazamentos e irregularidades com localização, foto e relatório.",
      en: "A web dashboard with heat maps and charts, plus an app for field agents to log leaks and irregularities with location, photos and a report.",
    },
    highlights: {
      pt: [
        "App React Native com módulo nativo Android escrito em Java",
        "Pontos geolocalizados e metas de produtividade por agente",
        "Relatórios e gráficos no painel web para a coordenação",
      ],
      en: [
        "React Native app with a native Android module written in Java",
        "Geotagged records and productivity goals per agent",
        "Reports and charts in the web dashboard for coordinators",
      ],
    },
    stack: ["React Native", "Expo", "Java", "PHP", "JavaScript", "Chart.js", "MySQL"],
    note: {
      pt: "Demonstração gravada no ambiente de testes, com nomes e e-mails ocultados.",
      en: "Recorded in the test environment, with names and e-mails hidden.",
    },
  },
  {
    slug: "profassist",
    name: "ProfAssist+",
    vinculo: "pessoal",
    video: true,
    kind: {
      pt: "Provas impressas com correção pela câmera do celular",
      en: "Printed exams graded with the phone camera",
    },
    summary: {
      pt: "O professor monta a prova a partir do próprio banco de questões, gera versões embaralhadas e imprime. Na correção, aponta o celular para a folha de respostas: o QR Code diz qual versão é, e o leitor marca acertos e erros na própria imagem.",
      en: "Teachers build exams from their own question bank, generate shuffled versions and print them. To grade, they point the phone at the answer sheet: the QR code identifies the version, and the reader marks right and wrong answers on the image itself.",
    },
    highlights: {
      pt: [
        "Leitura de gabarito por foto (OMR) com Python e OpenCV",
        "Respostas duvidosas ou rasuradas vão para conferência, nunca para chute",
        "Testes automatizados com Jest e pytest; em produção",
      ],
      en: [
        "Answer-sheet reading from a photo (OMR) with Python and OpenCV",
        "Unclear or erased answers go to manual review instead of a guess",
        "Automated tests with Jest and pytest; running in production",
      ],
    },
    stack: ["React 19", "TypeScript", "Node.js", "Express", "Prisma", "Python", "Flask", "OpenCV", "MySQL"],
  },
  {
    slug: "controlmax",
    name: "Controlmax",
    vinculo: "bf",
    kind: {
      pt: "Assistência técnica industrial com IA",
      en: "AI-powered industrial technical support",
    },
    summary: {
      pt: "Assistente que responde dúvidas técnicas com base nos manuais dos equipamentos, usando RAG com busca vetorial. Inclui tutoriais guiados, downloads protegidos, assinaturas e interface em quatro idiomas.",
      en: "An assistant that answers technical questions from the equipment manuals, using RAG with vector search. Includes guided tutorials, protected downloads, subscriptions and a four-language interface.",
    },
    highlights: { pt: [], en: [] },
    stack: ["React 19", "TypeScript", "Python", "FastAPI", "SQLAlchemy", "Google Gemini", "Supabase Vector", "MySQL"],
  },
  {
    slug: "bitjuris",
    name: "BitJuris",
    vinculo: "bf",
    kind: {
      pt: "Plataforma para o mercado jurídico",
      en: "Platform for the legal market",
    },
    summary: {
      pt: "Painéis por perfil (advogado, estudante, cidadão e outros), academia com cursos e certificados, carteira digital com pagamentos via Mercado Pago, marketplace e validação de OAB. Versão Android com Capacitor.",
      en: "Role-based dashboards (lawyer, student, citizen and more), an academy with courses and certificates, a digital wallet with Mercado Pago payments, a marketplace and Bar registration checks. Android version with Capacitor.",
    },
    highlights: { pt: [], en: [] },
    stack: ["PHP", "JavaScript", "MySQL", "Mercado Pago", "Webhooks", "Capacitor"],
  },
  {
    slug: "aria",
    name: "Aria",
    vinculo: "freela",
    kind: {
      pt: "Plataforma IoT com dados em tempo real",
      en: "IoT platform with real-time data",
    },
    summary: {
      pt: "Fusão de três projetos em uma plataforma. Fiquei com o front-end: padronizei o layout, garanti a responsividade e criei do zero o painel administrativo com gráficos ao vivo.",
      en: "Three projects merged into one platform. I owned the front-end: unified the layout, made it responsive and built the admin dashboard with live charts from scratch.",
    },
    highlights: { pt: [], en: [] },
    stack: ["React", "Redux Toolkit", "Recharts", "Socket.IO", "Node.js", "MongoDB"],
  },
  {
    slug: "financ",
    name: "Financ",
    vinculo: "pessoal",
    kind: {
      pt: "Gestão administrativa e contábil",
      en: "Administrative and accounting management",
    },
    summary: {
      pt: "Dashboard financeiro com relatórios paginados em PDF, exportação para Excel e alertas automáticos por e-mail.",
      en: "Financial dashboard with paginated PDF reports, Excel export and automatic e-mail alerts.",
    },
    highlights: { pt: [], en: [] },
    stack: ["Next.js", "React 19", "TypeScript", "jsPDF", "Nodemailer", "MySQL"],
  },
  {
    slug: "athlo",
    name: "Athlo",
    vinculo: "pessoal",
    video: true,
    kind: {
      pt: "App de treinos para aluno e professor",
      en: "Workout app for students and coaches",
    },
    summary: {
      pt: "O aluno segue as fichas no celular: animação de cada exercício, carga por série, descanso cronometrado e evolução de carga e peso. Funciona sem internet e sincroniza com a API quando a conexão volta. O professor monta as fichas e acompanha cada aluno vinculado.",
      en: "Students follow their plans on the phone: an animation for each exercise, load per set, a rest timer and load and weight progress. Works without internet and syncs with the API when the connection returns. Coaches build the plans and follow each linked student.",
    },
    highlights: {
      pt: [
        "Vínculo por código: o professor monta fichas que o aluno não pode alterar",
        "CREF verificado pela administração, com revalidação e auditoria",
        "APK Android com aviso de descanso e atualização sem reinstalar",
      ],
      en: [
        "Code-based linking: coaches build plans that students can't change",
        "Coach registration (CREF) checked by admins, with revalidation and an audit log",
        "Android APK with rest alerts and updates without reinstalling",
      ],
    },
    stack: ["JavaScript", "PHP 8", "MySQL", "PWA", "Service Worker", "Capacitor"],
    note: {
      pt: "Demonstração com uma conta fictícia e dados de exemplo.",
      en: "Recorded with a fictitious account and sample data.",
    },
  },
  {
    slug: "respira",
    name: "Respira",
    vinculo: "pessoal",
    video: true,
    url: "https://respira.orbiteksolutions.com.br",
    kind: {
      pt: "App de exercícios de respiração guiados",
      en: "Guided breathing exercise app",
    },
    summary: {
      pt: "Um disco cresce e diminui no ritmo da respiração, com sinais sonoros e voz em português. A pessoa escolhe um padrão pronto ou cria o seu, segue um plano de progressão e acompanha sequência de dias e histórico. Gratuito, no ar e mantido por doações via Pix.",
      en: "A disc grows and shrinks with the breath, guided by sound cues and a Portuguese voice. Users pick a ready-made pattern or build their own, follow a progression plan and track their streak and history. Free, live and funded by Pix donations.",
    },
    highlights: {
      pt: [
        "Motor de respiração e sons sintetizados na hora com Web Audio",
        "Mini-player: o exercício continua enquanto a pessoa navega pelo app",
        "Técnica Wim-Hof com rodadas, retenção livre ou guiada e registro das retenções",
      ],
      en: [
        "Breathing engine with sounds synthesized on the fly through Web Audio",
        "Mini-player: the exercise keeps running while users move around the app",
        "Wim Hof technique with rounds, free or guided holds and a log of each hold",
      ],
    },
    stack: ["Laravel 12", "Inertia", "React 19", "TypeScript", "Tailwind CSS", "Web Audio", "MySQL"],
    note: {
      pt: "Demonstração com uma conta fictícia e dados de exemplo.",
      en: "Recorded with a fictitious account and sample data.",
    },
  },
];

export type Job = {
  period: string;
  company: string;
  role: T;
  place?: T;
  points: TList;
};

export const jobs: Job[] = [
  {
    period: "2024 – hoje|2024 – now",
    company: "Business Force",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    points: {
      pt: [
        "Projetei e desenvolvi 8 sistemas com arquitetura desacoplada: aplicações web, APIs REST e apps mobile.",
        "Implementei ERPs e mais de 20 módulos de negócio, com mapas, agendamentos, relatórios e dashboards.",
        "Liderei a migração de 3 projetos de plataformas low-code para código próprio, com mais controle sobre integrações e infraestrutura.",
        "Criei mais de 6 automações com CI/CD, cron jobs e mensageria via WhatsApp (Baileys), tirando trabalho manual da equipe.",
      ],
      en: [
        "Designed and built 8 systems with decoupled architectures: web applications, REST APIs and mobile apps.",
        "Delivered ERPs and more than 20 business modules, including maps, scheduling, reports and dashboards.",
        "Led the migration of 3 projects from low-code platforms to custom code, gaining control over integrations and infrastructure.",
        "Built more than 6 automations with CI/CD, cron jobs and WhatsApp messaging (Baileys), removing manual work from the team.",
      ],
    },
  },
  {
    period: "2023 – 2024",
    company: "DesenvolvendoMe",
    role: { pt: "Desenvolvedor, programa de mentoria prática", en: "Developer, hands-on mentorship program" },
    points: {
      pt: ["Mais de 15 funcionalidades e 8 integrações REST em equipe ágil, com Ruby on Rails, PostgreSQL, AWS e Gitflow."],
      en: ["More than 15 features and 8 REST integrations in an agile team, with Ruby on Rails, PostgreSQL, AWS and Gitflow."],
    },
  },
  {
    period: "2020 – 2023",
    company: "JD Bordados Computadorizados",
    role: { pt: "Fundador", en: "Founder" },
    points: {
      pt: ["Cuidei de caixa, vendas, equipe e produção. Foi aqui que comecei a estudar engenharia de software. Vendi a empresa por quatro vezes o valor investido."],
      en: ["Ran cash flow, sales, staff and production. This is where I started studying software engineering. Sold the company for four times the initial investment."],
    },
  },
  {
    period: "2018 – 2020",
    company: "OD Mais Healthcare",
    role: { pt: "Consultor de negócios", en: "Business consultant" },
    points: {
      pt: ["Consultoria para empresas de saúde: modelo de negócio, controles financeiros e capital humano."],
      en: ["Consulting for healthcare companies: business model, financial controls and human capital."],
    },
  },
  {
    period: "2017 – 2018",
    company: "Greystone College",
    role: { pt: "Business Communication", en: "Business Communication" },
    place: { pt: "Vancouver, Canadá", en: "Vancouver, Canada" },
    points: {
      pt: ["Estudei comunicação empresarial e liderei equipes em ambiente multicultural, em inglês."],
      en: ["Studied business communication and led teams in a multicultural, English-speaking environment."],
    },
  },
  {
    period: "2011 – 2017",
    company: "JOTA",
    role: { pt: "Microempresário", en: "Small business owner" },
    points: {
      pt: ["Primeira empresa própria: finanças, clientes, estoque e produção."],
      en: ["First company of my own: finance, clients, inventory and production."],
    },
  },
  {
    period: "2008 – 2010",
    company: "Atual Uniformes",
    role: { pt: "Encarregado de produção", en: "Production supervisor" },
    points: {
      pt: ["Planejamento da produção, controle de qualidade e redução de desperdício numa fábrica de uniformes."],
      en: ["Production planning, quality control and waste reduction at a uniform factory."],
    },
  },
  {
    period: "2004 – 2007",
    company: "WDM",
    role: { pt: "Assistente administrativo", en: "Administrative assistant" },
    points: {
      pt: ["Meus primeiros programas: desenhos para máquinas de bordado computadorizado, ponto a ponto."],
      en: ["My first programs: designs for computerized embroidery machines, stitch by stitch."],
    },
  },
];

export const education: { period: string; title: T; school: string }[] = [
  { period: "2024 – 2026", title: { pt: "MBA em Engenharia de Software", en: "MBA in Software Engineering" }, school: "Universidade UNG" },
  { period: "2024 – 2025", title: { pt: "Formação em Ciência da Computação", en: "Computer Science track" }, school: "Alura" },
  { period: "2025", title: { pt: "Oracle Next Education (332 h)", en: "Oracle Next Education (332 h)" }, school: "Alura + Oracle" },
  { period: "2025 – 2026", title: { pt: "React, TypeScript, APIs com Node.js e Arquitetura de Software", en: "React, TypeScript, Node.js APIs and Software Architecture" }, school: "Escola DNC" },
  { period: "2017 – 2018", title: { pt: "Business Communication", en: "Business Communication" }, school: "Greystone College, Vancouver" },
  { period: "2013 – 2016", title: { pt: "Bacharelado em Administração de Empresas", en: "Bachelor's in Business Administration" }, school: "Universidade Anhembi Morumbi" },
];

export const stack: { group: T; items: string[] }[] = [
  {
    group: { pt: "Front-end e mobile", en: "Front-end and mobile" },
    items: ["React", "Next.js", "React Native", "Expo", "TypeScript", "JavaScript", "Tailwind CSS", "Vite", "PWA", "Capacitor"],
  },
  {
    group: { pt: "Back-end", en: "Back-end" },
    items: ["Node.js", "Express", "PHP", "Python", "FastAPI", "Flask", "Java", "Ruby on Rails", "APIs REST", "JWT"],
  },
  {
    group: { pt: "Dados", en: "Data" },
    items: ["MySQL", "PostgreSQL", "Supabase", "pgvector", "Prisma", "SQLAlchemy", "MongoDB", "SQLite"],
  },
  {
    group: { pt: "IA, automação e infraestrutura", en: "AI, automation and infrastructure" },
    items: ["Google Gemini", "RAG", "OpenCV", "CI/CD", "Cron jobs", "Docker", "AWS", "Linux", "Git e Gitflow"],
  },
];

export const repos: { name: string; url: string; live?: string; lang: string; desc: T }[] = [
  {
    name: "BookFlow",
    url: "https://github.com/Jader-Moura-Lattarulo/BookFlow",
    lang: "Node.js · SQLite",
    desc: {
      pt: "API de empréstimo de livros entre pessoas: máquina de estados, fila de espera, reputação por pontualidade e relatórios com CTEs e window functions.",
      en: "Peer-to-peer book lending API: state machine, waiting list, punctuality reputation and reports with CTEs and window functions.",
    },
  },
  {
    name: "BigDataCorp_DesafioBatch",
    url: "https://github.com/Jader-Moura-Lattarulo/BigDataCorp_DesafioBatch",
    lang: "C# · .NET",
    desc: {
      pt: "Processador em lote que higieniza um arquivo JSONL e gera CSVs normalizados de clubes e jogadores.",
      en: "Batch processor that cleans a JSONL file and outputs normalized club and player CSVs.",
    },
  },
  {
    name: "Orbyte-ERP",
    url: "https://github.com/Jader-Moura-Lattarulo/Orbyte-ERP",
    lang: "JavaScript",
    desc: {
      pt: "ERP com cadastros, faturamento via Stripe, autenticação com Supabase e dashboards em Recharts.",
      en: "ERP with records, Stripe billing, Supabase authentication and Recharts dashboards.",
    },
  },
  {
    name: "500-algoritmos",
    url: "https://github.com/Jader-Moura-Lattarulo/500-algoritmos",
    lang: "C# · Java · PHP · Python",
    desc: {
      pt: "Os exercícios do livro de Anita Lopes e Guto Garcia resolvidos em quatro linguagens, para comparar soluções.",
      en: "The exercises from Anita Lopes and Guto Garcia's book solved in four languages, to compare approaches.",
    },
  },
  {
    name: "ArqFusion",
    url: "https://github.com/Jader-Moura-Lattarulo/ArqFusion",
    live: "https://arq-fusion-jmdev.vercel.app",
    lang: "React · Vite",
    desc: {
      pt: "Site bilíngue para um escritório de arquitetura, consumindo API própria.",
      en: "Bilingual site for an architecture studio, backed by its own API.",
    },
  },
];

export const ui = {
  pt: {
    metaTitle: "Jader Moura · Desenvolvedor Full Stack",
    metaDesc:
      "Portfólio de Jader Moura Lattarulo, desenvolvedor full stack em São Paulo. React, Next.js, React Native, Node.js, PHP e Python, do banco de dados à interface.",
    skip: "Pular para o conteúdo",
    nav: { projects: "Projetos", path: "Trajetória", stack: "Stack", contact: "Contato" },
    switchLang: "English",
    switchLangShort: "EN",
    cv: "Currículo (PDF)",
    role: "Desenvolvedor full stack em São Paulo",
    heroLead:
      "Construo sistemas web, aplicativos e APIs do banco de dados à interface, com React, Node.js, PHP e Python.",
    heroStory:
      "Antes do código, programei máquinas de bordar, chefiei produção numa fábrica e tive duas empresas.",
    heroNow: "Hoje na Business Force, desde 2024.",
    seeProjects: "Ver projetos",
    photoAlt: "Foto de Jader Moura",
    aboutTitle: "Fui empresário antes de ser desenvolvedor",
    about: [
      "Comecei a trabalhar aos 14 anos numa confecção. Cheguei a encarregado de produção, me formei em Administração, morei em Vancouver e abri duas empresas. Na segunda, uma bordadeira, me apaixonei por engenharia de software. Vendi o negócio por quatro vezes o valor investido e mudei de carreira.",
      "Isso pesa no jeito como eu trabalho. Antes de abrir o editor, quero entender o caixa, a equipe e o cliente de quem vai usar o sistema. Uma decisão técnica só é boa se resolve o problema da operação.",
    ],
    facts: [
      { n: "8", t: "sistemas projetados e entregues na Business Force" },
      { n: "20+", t: "módulos de negócio, de ERP a mapas e relatórios" },
      { n: "3", t: "migrações de plataformas low-code para código próprio" },
      { n: "6+", t: "automações que tiraram trabalho manual da equipe" },
    ],
    projectsTitle: "Projetos",
    projectsLead:
      "Sistemas em produção, de chão de fábrica a mercado jurídico. Os vídeos usam dados fictícios ou de teste.",
    filterLabel: "Filtrar projetos",
    filterAll: "Todos",
    watch: "Assistir demonstração",
    openApp: "Abrir o app",
    close: "Fechar",
    videoFallback: "Seu navegador não reproduz este vídeo.",
    moreProjects: "Outros projetos",
    noProjects: "Nenhum projeto neste filtro.",
    pathTitle: "Trajetória",
    pathLead: "Do bordado computadorizado ao software, sempre perto da operação.",
    eduTitle: "Formação",
    langsTitle: "Idiomas",
    langs: "Português nativo e inglês fluente.",
    stackTitle: "Stack",
    stackLead: "O que uso no dia a dia, agrupado por camada.",
    reposTitle: "Código aberto",
    reposLead:
      "A maior parte do meu trabalho está em repositórios privados de clientes. Estes são públicos:",
    live: "Site no ar",
    contactTitle: "Vamos conversar",
    contactLead: "Tem uma vaga ou um projeto em mente? Escreva por aqui ou pelos canais ao lado.",
    form: {
      name: "Nome",
      email: "E-mail",
      message: "Mensagem",
      send: "Enviar mensagem",
      sending: "Enviando…",
      ok: "Mensagem enviada. Vou responder no e-mail que você informou.",
      invalid: "Preencha nome, um e-mail válido e a mensagem.",
      fail: "Não foi possível enviar agora. Escreva direto para",
    },
    channels: "Outros canais",
    customProjects: "Projetos sob medida",
    footer: "Também desenvolvo sistemas sob medida:",
    source: "Código deste site",
  },
  en: {
    metaTitle: "Jader Moura · Full Stack Developer",
    metaDesc:
      "Portfolio of Jader Moura Lattarulo, full stack developer based in São Paulo, Brazil. React, Next.js, React Native, Node.js, PHP and Python, from database to interface.",
    skip: "Skip to content",
    nav: { projects: "Projects", path: "Background", stack: "Stack", contact: "Contact" },
    switchLang: "Português",
    switchLangShort: "PT",
    cv: "Résumé (PDF, Portuguese)",
    role: "Full stack developer in São Paulo, Brazil",
    heroLead:
      "I build web systems, mobile apps and APIs from the database to the interface, with React, Node.js, PHP and Python.",
    heroStory:
      "Before code, I programmed embroidery machines, supervised a factory floor and ran two companies.",
    heroNow: "At Business Force since 2024.",
    seeProjects: "See projects",
    photoAlt: "Photo of Jader Moura",
    aboutTitle: "I ran businesses before I wrote software",
    about: [
      "I started working at 14 in a garment factory. I became production supervisor, earned a degree in Business Administration, lived in Vancouver and founded two companies. At the second one, an embroidery shop, I fell for software engineering. I sold it for four times the initial investment and changed careers.",
      "That shapes how I work. Before opening the editor, I want to understand the cash flow, the team and the customers of whoever will use the system. A technical decision is only good if it solves the operation's problem.",
    ],
    facts: [
      { n: "8", t: "systems designed and delivered at Business Force" },
      { n: "20+", t: "business modules, from ERP to maps and reports" },
      { n: "3", t: "migrations from low-code platforms to custom code" },
      { n: "6+", t: "automations that removed manual work from the team" },
    ],
    projectsTitle: "Projects",
    projectsLead:
      "Systems in production, from factory floors to the legal market. Videos use fictitious or test data.",
    filterLabel: "Filter projects",
    filterAll: "All",
    watch: "Watch demo",
    openApp: "Open the app",
    close: "Close",
    videoFallback: "Your browser can't play this video.",
    moreProjects: "More projects",
    noProjects: "No projects match this filter.",
    pathTitle: "Background",
    pathLead: "From computerized embroidery to software, always close to operations.",
    eduTitle: "Education",
    langsTitle: "Languages",
    langs: "Native Portuguese and fluent English.",
    stackTitle: "Stack",
    stackLead: "What I use day to day, grouped by layer.",
    reposTitle: "Open source",
    reposLead: "Most of my work lives in private client repositories. These are public:",
    live: "Live site",
    contactTitle: "Let's talk",
    contactLead: "Have a role or a project in mind? Write here or use the channels alongside.",
    form: {
      name: "Name",
      email: "E-mail",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      ok: "Message sent. I'll reply to the e-mail you provided.",
      invalid: "Fill in your name, a valid e-mail and the message.",
      fail: "The message couldn't be sent right now. Write directly to",
    },
    channels: "Other channels",
    customProjects: "Custom projects",
    footer: "I also build custom software:",
    source: "Source code of this site",
  },
};

export type UI = (typeof ui)["pt"];

export function periodFor(period: string, lang: Lang) {
  const [pt, en] = period.split("|");
  return lang === "en" && en ? en : pt;
}
