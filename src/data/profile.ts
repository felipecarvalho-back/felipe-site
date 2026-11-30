export interface SocialLinks {
  github: string
  githubUsername: string
  linkedin: string
  linkedinHandle: string
  email: string
  cvUrl?: string
}

export interface SkillGroup {
  category: string
  command: string
  items: string[]
}

export interface ProjectItem {
  name: string
  slug: string
  status: 'production' | 'in-dev' | 'open-source'
  subtitle?: string
  description: string
  highlights: string[]
  stack: string[]
  repoUrl?: string
  liveUrl?: string
}

export interface TimelineItem {
  period: string
  type: 'work' | 'education' | 'cert'
  role: string
  organization: string
  location?: string
  summary: string
  tags?: string[]
}

export interface ProfileData {
  name: string
  fullName: string
  handle: string
  role: string
  headline: string
  location: string
  availableForWork: boolean
  about: string[]
  yamlSpecs: {
    formacao: string[]
    foco: string[]
    idiomas: string[]
  }
  metrics: { label: string; value: string }[]
  socials: SocialLinks
  skills: SkillGroup[]
  projects: ProjectItem[]
  timeline: TimelineItem[]
}

// ============================================================================
// DADOS DO PORTFÓLIO — Felipe Carvalho Coronado Oropeza
// ============================================================================
export const profile: ProfileData = {
  name: 'Felipe Oropeza',
  fullName: 'Felipe Carvalho Coronado Oropeza',
  handle: 'felipecarvalho-back',
  role: 'Em busca de Estágio / Júnior em Back-end ou Full Stack',
  headline:
    'Graduando em Análise e Desenvolvimento de Sistemas (FATEC) e Técnico em DS (ETEC), construindo projetos práticos com APIs REST, Node.js, PHP/Laravel, SQL e Docker em busca da minha primeira oportunidade como desenvolvedor.',
  location: 'Caieiras, SP · Brasil',
  availableForWork: true,

  about: [
    'Sou estudante de Análise e Desenvolvimento de Sistemas na FATEC Carapicuíba, Técnico em Desenvolvimento de Sistemas pela ETEC Basilides de Godoy e atualmente atuo como Estagiário de TI na SEDUC-SP. Meu objetivo atual é conquistar minha primeira oportunidade profissional especificamente como Desenvolvedor (Estágio ou Júnior — Back-end ou Full Stack).',
    'Ao longo da minha formação técnica e superior, venho desenvolvendo projetos práticos completos — incluindo meu TCC apresentado no XIX SIMGETEC (Sentinela) — construindo APIs REST e sistemas web em arquitetura MVC com Node.js (Express), PHP 8+ (Laravel, CodeIgniter 4, Slim 4), ASP.NET (C#) e Python (FastAPI).',
    'Tenho base sólida em bancos de dados relacionais (PostgreSQL, MySQL) e NoSQL (MongoDB), autenticação segura (JWT, sessões, RBAC), Docker e Git/GitHub, além de vivência real de atendimento a usuários, resolução de problemas e responsabilidade operacional.',
  ],

  yamlSpecs: {
    formacao: [
      'ADS — FATEC Carapicuíba (2024–2027)',
      'Técnico em DS — ETEC Basilides de Godoy',
    ],
    foco: [
      'APIs RESTful & Arquitetura MVC',
      'Autenticação (JWT, Sessões, RBAC)',
      'Modelagem SQL (PostgreSQL / MySQL) & MongoDB',
      'Containers Docker & Integração Full Stack',
    ],
    idiomas: ['Português (Nativo)', 'Inglês (Leitura técnica)'],
  },

  metrics: [
    { label: 'Back-end Core', value: 'Node.js · PHP 8+ · C#' },
    { label: 'Bancos de Dados', value: 'PostgreSQL · MySQL · Mongo' },
    { label: 'Formação', value: 'FATEC & ETEC' },
  ],

  socials: {
    github: 'https://github.com/felipecarvalho-back',
    githubUsername: 'felipecarvalho-back',
    linkedin: 'https://www.linkedin.com/in/felipeoropeza',
    linkedinHandle: 'in/felipeoropeza',
    email: 'felipe2006.co@gmail.com',
    cvUrl: `${import.meta.env.BASE_URL}Curriculo_Felipe_Oropeza.pdf`,
  },

  skills: [
    {
      category: 'Back-end & APIs REST',
      command: 'ls ./skills/backend',
      items: [
        'Node.js (Express)',
        'PHP 8+',
        'Laravel',
        'CodeIgniter 4',
        'Slim 4',
        'ASP.NET (C#)',
        'Python (FastAPI)',
        'Arquitetura MVC',
        'JWT / Cookies / bcrypt',
        'RBAC',
      ],
    },
    {
      category: 'Bancos de Dados & SQL',
      command: 'ls ./skills/database',
      items: [
        'PostgreSQL',
        'Supabase',
        'MySQL',
        'MongoDB',
        'Modelagem Relacional',
        'Consultas SQL (JOIN, GROUP BY)',
        'Otimização & Consistência',
      ],
    },
    {
      category: 'Front-end & Mobile',
      command: 'ls ./skills/frontend',
      items: [
        'JavaScript (ES6+)',
        'TypeScript',
        'Vue 3',
        'Livewire',
        'Alpine.js',
        'Tailwind CSS',
        'Bootstrap',
        'HTML5 & CSS3',
        'NativePHP',
      ],
    },
    {
      category: 'DevOps & Ferramentas',
      command: 'ls ./skills/devops',
      items: [
        'Git & GitHub (PRs, Branches)',
        'Docker',
        'Docker Compose',
        'Postman',
        'NPM & Composer',
        'GitHub Actions',
      ],
    },
  ],

  projects: [
    {
      name: 'Sentinela — Monitoramento de Acesso Veicular',
      slug: 'sentinela-acesso-veicular',
      status: 'production',
      subtitle: 'TCC / XIX SIMGETEC — FATEC Carapicuíba',
      description:
        'Plataforma completa de controle e monitoramento de acesso veicular integrando API REST, painel administrativo reativo, aplicativo móvel e reconhecimento óptico de placas (OCR).',
      highlights: [
        'Integração entre API REST em Laravel, painel em Livewire, app móvel (NativePHP) e OCR em Python (FastAPI + EasyOCR)',
        'Persistência em PostgreSQL (Supabase) e controle de acesso por papéis (RBAC) restrito a docentes e administração',
        'Levantamento de requisitos com usuários finais e documentação de arquitetura e contingência',
      ],
      stack: [
        'PHP 8+',
        'Laravel',
        'Livewire',
        'NativePHP',
        'Python',
        'FastAPI',
        'EasyOCR',
        'PostgreSQL',
      ],
      repoUrl: 'https://github.com/felipecarvalho-back',
    },
    {
      name: 'APIs RESTful & Aplicações Web Full Stack',
      slug: 'apis-mvc-fullstack',
      status: 'open-source',
      subtitle: 'Node.js / Express, PHP & Bancos Relacionais',
      description:
        'Conjunto de APIs REST e sistemas web estruturados no padrão MVC com foco em autenticação segura, persistência relacional otimizada e padronização em containers.',
      highlights: [
        'Autenticação e controle de sessão com JWT, Cookies e hash bcrypt',
        'Consultas SQL estruturadas (JOINs, agregações e validação de integridade) em MySQL e PostgreSQL',
        'Ambientes reproduzíveis configurados com Docker e Docker Compose',
      ],
      stack: [
        'Node.js',
        'Express',
        'PHP',
        'CodeIgniter 4',
        'Laravel',
        'MySQL',
        'PostgreSQL',
        'Docker',
      ],
      repoUrl: 'https://github.com/felipecarvalho-back',
    },
    {
      name: 'felipe-site (Portfólio Dev CLI)',
      slug: 'felipe-site',
      status: 'production',
      subtitle: 'Portfólio Pessoal & Integração GitHub API',
      description:
        'Portfólio interativo inspirado em terminais Unix/Dev, com CLI funcional no navegador, listagem dinâmica de repositórios via API do GitHub e CI/CD no GitHub Pages.',
      highlights: [
        'Terminal interativo com comandos para explorar perfil, stack, projetos e contato',
        'Pipeline automatizado via GitHub Actions a cada push na branch principal',
      ],
      stack: ['Vue 3', 'TypeScript', 'Vite', 'GitHub Actions'],
      repoUrl: 'https://github.com/felipecarvalho-back/felipe-site',
    },
  ],

  timeline: [
    {
      period: '2026',
      type: 'work',
      role: 'Estagiário de Tecnologia da Informação (PROATI)',
      organization: 'Secretaria da Educação do Estado de São Paulo (SEDUC-SP)',
      location: 'São Paulo, SP',
      summary:
        'Atendimento direto a usuários finais (docentes, gestores e equipe administrativa), diagnóstico de falhas técnicas com comunicação clara, gerenciamento de ativos de TI e suporte à operação crítica durante exames oficiais (Provão Paulista — Resolução SEDUC 58/2026).',
      tags: ['Suporte de TI', 'Gestão de Ativos', 'Operação Crítica', 'SEDUC-SP'],
    },
    {
      period: 'Ago/2024 – Jul/2027',
      type: 'education',
      role: 'Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS)',
      organization: 'FATEC Carapicuíba',
      location: 'Em andamento',
      summary:
        'Graduação tecnológica com foco em engenharia de software, arquitetura de sistemas, bancos de dados, desenvolvimento web/mobile e projeto aplicado (Sentinela — XIX SIMGETEC).',
      tags: ['Engenharia de Software', 'APIs', 'Banco de Dados', 'TCC Sentinela'],
    },
    {
      period: 'Jul/2024 · Mai/2024 · Nov/2023',
      type: 'cert',
      role: 'Formações Complementares em Back-end & Dados',
      organization: 'Senac Lapa Tito · SENAI Roberto Simonsen · IFMG',
      summary:
        'Cursos intensivos de aperfeiçoamento técnico: Desenvolvedor Web Back-End Node.js (Senac Lapa Tito, Jul/2024), Programação de Banco de Dados (SENAI Roberto Simonsen, Mai/2024) e JavaScript Básico (IFMG, Nov/2023).',
      tags: ['Node.js', 'SQL & Bancos de Dados', 'JavaScript'],
    },
    {
      period: 'Fev/2021 – Dez/2023',
      type: 'education',
      role: 'Ensino Médio Integrado ao Técnico em Desenvolvimento de Sistemas',
      organization: 'ETEC Basilides de Godoy',
      location: 'Concluído',
      summary:
        'Base técnica sólida em lógica de programação, orientação a objetos, desenvolvimento web (PHP, C#, JS), modelagem de bancos de dados relacionais e projetos práticos em equipe.',
      tags: ['Lógica & POO', 'PHP & C#', 'SQL', 'Desenvolvimento Web'],
    },
  ],
}
