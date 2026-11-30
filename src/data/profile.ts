export interface SocialLinks {
  github: string
  githubUsername: string
  linkedin: string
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
  handle: string
  role: string
  headline: string
  location: string
  availableForWork: boolean
  about: string[]
  metrics: { label: string; value: string }[]
  socials: SocialLinks
  skills: SkillGroup[]
  projects: ProjectItem[]
  timeline: TimelineItem[]
}

// ============================================================================
// EDITE SEUS DADOS AQUI — Todo o site é alimentado por este arquivo!
// ============================================================================
export const profile: ProfileData = {
  name: 'Felipe Carvalho',
  handle: 'felipecarvalho-back',
  role: 'Desenvolvedor Backend & Full Stack',
  headline:
    'Construindo APIs robustas, arquiteturas escaláveis e aplicações web modernas de ponta a ponta.',
  location: 'Brasil · Remoto',
  availableForWork: true,

  about: [
    'Desenvolvedor focado em engenharia de software Backend e Full Stack, apaixonado por resolver problemas reais com código limpo, seguro e bem arquitetado.',
    'Experiência na criação de APIs RESTful, modelagem de bancos de dados relacionais e não-relacionais, autenticação/autorização, integrações entre serviços e interfaces reativas com Vue e TypeScript.',
    'Sempre buscando boas práticas como SOLID, Clean Architecture, testes automatizados e automação de deploy (CI/CD).',
  ],

  metrics: [
    { label: 'Foco Principal', value: 'Backend & APIs' },
    { label: 'Arquitetura', value: 'REST · Clean Arch' },
    { label: 'Deploy & Infra', value: 'Docker · CI/CD' },
  ],

  socials: {
    github: 'https://github.com/felipecarvalho-back',
    githubUsername: 'felipecarvalho-back',
    linkedin: 'https://linkedin.com/in/seu-perfil',
    email: 'seuemail@exemplo.com',
    cvUrl: '', // Coloque o link para seu PDF (ex: '/curriculo-felipe.pdf' na pasta public/)
  },

  skills: [
    {
      category: 'Backend & Linguagens',
      command: 'ls ./skills/backend',
      items: ['Node.js', 'TypeScript', 'JavaScript', 'Java / C# / Python', 'REST APIs', 'JWT & OAuth2'],
    },
    {
      category: 'Banco de Dados & Cache',
      command: 'ls ./skills/database',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma / TypeORM', 'Modelagem SQL'],
    },
    {
      category: 'Frontend & Integração',
      command: 'ls ./skills/frontend',
      items: ['Vue 3', 'Vite', 'HTML5 & CSS3', 'Tailwind CSS', 'Consumo de APIs'],
    },
    {
      category: 'DevOps & Ferramentas',
      command: 'ls ./skills/devops',
      items: ['Git & GitHub', 'Docker', 'GitHub Actions', 'Linux / Bash', 'Postman / Insomnia'],
    },
  ],

  projects: [
    {
      name: 'API de Gestão & Autenticação',
      slug: 'auth-core-api',
      status: 'open-source',
      description:
        'API RESTful completa com autenticação JWT + Refresh Token, controle de permissões (RBAC), validação de dados e documentação Swagger/OpenAPI.',
      highlights: [
        'Arquitetura em camadas (Controller, Service, Repository)',
        'Rate limiting, hash seguro de senhas e logs estruturados',
        'Containerizado com Docker + PostgreSQL',
      ],
      stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'JWT'],
      repoUrl: 'https://github.com/felipecarvalho-back',
    },
    {
      name: 'Sistema Full Stack de Controle Financeiro',
      slug: 'finances-fullstack',
      status: 'in-dev',
      description:
        'Plataforma web para controle de receitas, despesas e relatórios mensais, integrando backend escalável a um dashboard reativo em Vue 3.',
      highlights: [
        'Filtros por período, categorias e indicadores consolidados',
        'Integração tipada ponta a ponta com TypeScript',
      ],
      stack: ['Vue 3', 'TypeScript', 'REST API', 'SQL'],
      repoUrl: 'https://github.com/felipecarvalho-back',
    },
    {
      name: 'felipe-site (Portfólio CLI)',
      slug: 'felipe-site',
      status: 'production',
      description:
        'Este próprio portfólio pessoal inspirado em terminais Unix/Dev, com terminal interativo integrado e deploy automatizado via GitHub Actions.',
      highlights: [
        'Terminal interativo com comandos customizados (help, skills, projects)',
        'Integração em tempo real com a API pública do GitHub',
      ],
      stack: ['Vue 3', 'TypeScript', 'Vite', 'GitHub Pages'],
      repoUrl: 'https://github.com/felipecarvalho-back/felipe-site',
    },
  ],

  timeline: [
    {
      period: 'Atual',
      type: 'work',
      role: 'Desenvolvedor Backend / Full Stack',
      organization: 'Projetos & Desenvolvimento Contínuo',
      location: 'Remoto',
      summary:
        'Desenvolvimento de APIs REST, microsserviços, automações e aplicações Full Stack utilizando ecossistema moderno de TypeScript, bancos relacionais e containers.',
      tags: ['APIs', 'Backend', 'Arquitetura', 'Docker'],
    },
    {
      period: '2024 — Presente',
      type: 'education',
      role: 'Formação em Tecnologia / Engenharia de Software',
      organization: 'Sua Instituição de Ensino (Edite em profile.ts)',
      summary:
        'Estudos aprofundados em estruturas de dados, algoritmos, bancos de dados, redes de computadores, engenharia de software e padrões de projeto.',
      tags: ['Algoritmos', 'SQL', 'POO', 'Engenharia de Software'],
    },
  ],
}
