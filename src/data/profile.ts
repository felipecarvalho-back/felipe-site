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

export interface RepoLink {
  label: string
  url: string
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
  repos?: RepoLink[]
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
    'Graduando em Análise e Desenvolvimento de Sistemas (FATEC) e Técnico em DS (ETEC), construindo APIs REST, microsserviços, bibliotecas reativas e aplicações Web/Mobile em busca da minha primeira oportunidade como desenvolvedor.',
  location: 'Caieiras, SP · Brasil',
  availableForWork: true,

  about: [
    'Sou estudante de Análise e Desenvolvimento de Sistemas na FATEC Carapicuíba, Técnico em Desenvolvimento de Sistemas pela ETEC Basilides de Godoy e atualmente atuo como Estagiário de TI na SEDUC-SP. Meu objetivo atual é conquistar minha primeira oportunidade profissional especificamente como Desenvolvedor (Estágio ou Júnior — Back-end ou Full Stack).',
    'Gosto de entender como as ferramentas funcionam por baixo dos panos: além de desenvolver sistemas completos com Laravel, NestJS, Node.js/Express, CodeIgniter 4, Slim 4 e FastAPI, construí do zero meu próprio microframework PHP MVC (Forge MVC) e uma biblioteca de componentes reativos inspirada no Livewire (PhpWire).',
    'Tenho base sólida em bancos de dados relacionais (PostgreSQL, MySQL, SQLite) e NoSQL (MongoDB), autenticação segura (JWT, Sessões, RBAC), tempo real (Socket.IO e Mercure SSE), testes automatizados (Pest/PHPUnit) e Docker.',
  ],

  yamlSpecs: {
    formacao: [
      'ADS — FATEC Carapicuíba (2024–2027)',
      'Técnico em DS — ETEC Basilides de Godoy',
    ],
    foco: [
      'APIs RESTful, Clean Arch & MVC',
      'Autenticação (JWT, Sessões, RBAC)',
      'Tempo Real (WebSockets / Socket.IO & Mercure)',
      'Modelagem SQL (PostgreSQL / MySQL) & Prisma ORM',
    ],
    idiomas: ['Português (Nativo)', 'Inglês (Leitura técnica)'],
  },

  metrics: [
    { label: 'Back-end Core', value: 'PHP 8+ · Node/NestJS · Python' },
    { label: 'Bancos & ORMs', value: 'PostgreSQL · MySQL · Prisma' },
    { label: 'Repositórios Públicos', value: '28 Projetos no GitHub' },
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
        'PHP 8+ (Laravel, CodeIgniter 4, Slim 4)',
        'Node.js (Express & NestJS)',
        'Python (FastAPI)',
        'ASP.NET (C#)',
        'Arquitetura MVC & Clean Arch',
        'JWT / Sessões / RBAC',
        'Socket.IO & Mercure SSE',
        'Swagger / OpenAPI',
      ],
    },
    {
      category: 'Bancos de Dados & ORMs',
      command: 'ls ./skills/database',
      items: [
        'PostgreSQL (Supabase)',
        'MySQL / MariaDB',
        'SQLite',
        'MongoDB',
        'Eloquent & Prisma ORM',
        'PDO & Query Builder',
        'Modelagem & Otimização SQL',
      ],
    },
    {
      category: 'Front-end, Reatividade & Mobile',
      command: 'ls ./skills/frontend',
      items: [
        'TypeScript & JavaScript (ES6+)',
        'Vue 3 & Vite',
        'Livewire 4 & Alpine.js',
        'HTMX',
        'NativePHP (Mobile & Electron)',
        'Tailwind CSS & Bootstrap 5',
      ],
    },
    {
      category: 'Qualidade, DevOps & Ferramentas',
      command: 'ls ./skills/devops',
      items: [
        'Docker & Docker Compose',
        'FrankenPHP & Caddy',
        'Git & GitHub Actions',
        'Pest PHP & PHPUnit',
        'PHPStan (Level 8)',
        'Postman, NPM & Composer',
      ],
    },
  ],

  projects: [
    {
      name: 'Sentinela — Monitoramento de Acesso Veicular',
      slug: 'sentinela-ecossistema',
      status: 'production',
      subtitle: 'TCC / XIX SIMGETEC — FATEC Carapicuíba',
      description:
        'Ecossistema completo para controle de portaria e reconhecimento automático de placas (Mercosul e padrão antigo), integrando painel web em tempo real, aplicativo móvel nativo e microsserviço de Visão Computacional (OCR).',
      highlights: [
        'Painel da guarita e API central em Laravel 13 + Livewire 4 com RBAC e armazenamento híbrido (Cloudinary/Local)',
        'API OCR em Python (FastAPI + EasyOCR) otimizada com quantização INT8 em Docker (~1s de inferência)',
        'App mobile em NativePHP Mobile v4 com captura segura de câmera privada e autenticação Bearer JWT',
      ],
      stack: [
        'Laravel 13',
        'Livewire 4',
        'NativePHP Mobile',
        'Python',
        'FastAPI',
        'EasyOCR',
        'PostgreSQL',
        'Docker',
      ],
      repos: [
        { label: 'web-tcc', url: 'https://github.com/felipecarvalho-back/web-tcc' },
        { label: 'api-alpr', url: 'https://github.com/felipecarvalho-back/api-alpr' },
        { label: 'mobile-tcc', url: 'https://github.com/felipecarvalho-back/mobile-tcc' },
      ],
    },
    {
      name: 'Forge MVC & Sistema Escolar Real-Time',
      slug: 'forge-mvc-framework',
      status: 'open-source',
      subtitle: 'Microframework PHP 8.5+ Autoral + Aplicação Real',
      description:
        'Microframework MVC full-stack construído do zero para dominar os internos de um framework moderno — colocado à prova em um Sistema Escolar real de ocorrências pedagógicas em tempo real.',
      highlights: [
        'Container IoC com Autowiring via Reflection API, roteamento por PHP 8 Attributes e pipeline PSR-15',
        'Active Record ORM com Eager Loading anti-N+1, DTOs validados, filas Redis/DB e CLI própria (php forge)',
        'Sistema Escolar integrado com FrankenPHP Worker Mode, HTMX e notificações instantâneas via Mercure SSE',
      ],
      stack: [
        'PHP 8.5+',
        'Reflection API',
        'PDO ORM',
        'FrankenPHP',
        'Mercure SSE',
        'HTMX',
        'Redis',
        'Docker',
      ],
      repos: [
        { label: 'forge-mvc', url: 'https://github.com/felipecarvalho-back/forge-mvc' },
        { label: 'sistema-escolar', url: 'https://github.com/felipecarvalho-back/sistema-escolar' },
      ],
    },
    {
      name: 'PhpWire — Componentes Reativos Server-Side',
      slug: 'phpwire',
      status: 'open-source',
      subtitle: 'Biblioteca PHP inspirada no Laravel Livewire',
      description:
        'Biblioteca leve em PHP puro para criar interfaces dinâmicas e reativas sincronizadas entre navegador e servidor sem escrever JavaScript, compatível com PHP procedural, Slim ou CodeIgniter 4.',
      highlights: [
        'Sincronização de estado via wire:snapshot, diretivas wire:* e compilação de templates com BladeOne',
        'Segurança robusta com assinatura HMAC de estado, atributo #[Locked] e validação declarativa #[Validate]',
        'Qualidade assegurada com análise estática máxima (PHPStan Level 8) e suíte de testes PHPUnit',
      ],
      stack: ['PHP 8.1+', 'BladeOne', 'HMAC Security', 'PHPStan Level 8', 'PHPUnit'],
      repos: [{ label: 'phpwire', url: 'https://github.com/felipecarvalho-back/phpwire' }],
    },
    {
      name: 'Chat Mobile em Tempo Real (NestJS + NativePHP)',
      slug: 'realtime-chat-ecosystem',
      status: 'open-source',
      subtitle: 'API REST + WebSockets & App Offline-First',
      description:
        'Arquitetura completa de mensageria instantânea com backend em NestJS + Socket.IO e aplicativo mobile nativo Offline-First com fila de sincronização e confirmação de leitura.',
      highlights: [
        'Backend em NestJS 11 + Prisma ORM + Passport JWT com salas Socket.IO, status de entrega/leitura e typing indicator',
        'App mobile (whats-php) com banco SQLite local, Outbox Pattern para reenvio offline e solicitações estilo Direct',
      ],
      stack: ['NestJS 11', 'TypeScript', 'Prisma ORM', 'Socket.IO', 'JWT', 'NativePHP Mobile'],
      repos: [
        { label: 'api-mobile', url: 'https://github.com/felipecarvalho-back/api-mobile' },
        { label: 'whats-php', url: 'https://github.com/felipecarvalho-back/whats-php' },
      ],
    },
    {
      name: 'Fitinity Community — REST API',
      slug: 'fitinity-community',
      status: 'open-source',
      subtitle: 'Node.js, Express, MySQL & Swagger/OpenAPI',
      description:
        'API RESTful completa para rede social e comunidade fitness desenvolvida na FATEC Carapicuíba, com autenticação stateless, upload seguro de mídia e documentação interativa.',
      highlights: [
        'Autenticação JWT, upload e validação de imagens com Multer e persistência relacional em MySQL/MariaDB',
        'Documentação interativa completa via Swagger/OpenAPI + painel web integrado para testes de endpoints',
      ],
      stack: ['Node.js', 'Express', 'MySQL', 'JWT', 'Multer', 'Swagger / OpenAPI'],
      repos: [
        {
          label: 'fitinity-community',
          url: 'https://github.com/felipecarvalho-back/fitinity-community',
        },
      ],
    },
    {
      name: 'FinDesk & FinTrack — Gestão Financeira',
      slug: 'finances-suite',
      status: 'production',
      subtitle: 'App Desktop (Electron) & Web Clean Architecture',
      description:
        'Duas soluções autorais de planejamento financeiro pessoal: um aplicativo desktop offline empacotado com NativePHP Electron e uma aplicação web multi-tenant em Slim 4.',
      highlights: [
        'FinDesk: App desktop em Laravel 13 + Livewire 4 + NativePHP (Electron) + SQLite local e testes com Pest v4',
        'FinTrack: Arquitetura limpa em Slim 4 + PHP-DI + MySQL com orçamento reativo, caixinhas e carteira de ativos',
      ],
      stack: ['Laravel 13', 'Slim 4', 'PHP-DI', 'NativePHP Electron', 'MySQL', 'SQLite', 'Pest PHP'],
      repos: [
        { label: 'FinDesk', url: 'https://github.com/felipecarvalho-back/FinDesk' },
        { label: 'fintrack-php', url: 'https://github.com/felipecarvalho-back/fintrack-php' },
      ],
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
        'Graduação tecnológica com foco em engenharia de software, arquitetura de sistemas, APIs REST (Node.js/PHP), bancos de dados e desenvolvimento do projeto aplicado Sentinela (XIX SIMGETEC).',
      tags: ['Engenharia de Software', 'APIs REST', 'Banco de Dados', 'TCC Sentinela'],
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
