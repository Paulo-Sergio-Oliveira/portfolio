import type { SkillGroup, TimelineItem } from '../types/portfolio';

export const profileData = {
  name: 'Paulo Sergio Oliveira',
  fullName: 'Paulo Sergio Vieira de Oliveira',
  role: {
    pt: 'Engenheiro de Software Full-Stack & Pesquisador',
    en: 'Full-Stack Software Engineer & Researcher',
  },
  tagline: {
    pt: 'Construindo sistemas web, mobile e desktop resilientes — unindo arquitetura limpa, engenharia de requisitos e pesquisa empírica em IA.',
    en: 'Building resilient web, mobile, and desktop systems — bridging clean architecture, requirements engineering, and empirical AI research.',
  },
  location: 'Quixadá, CE — Brasil',
  email: 'paulosergiooliveira113@gmail.com',
  github: 'https://github.com/Paulo-Sergio-Oliveira',
  linkedin: 'https://www.linkedin.com/in/paulo-sergio-dev',
  about: {
    pt: [
      'Sou graduando em Engenharia de Software pela Universidade Federal do Ceará (UFC – Campus Quixadá) e bolsista de Iniciação Científica (PIBIC/FUNCAP), onde investigo métricas de sustentabilidade e qualidade de código no desenvolvimento apoiado por Modelos de Linguagem (LLMs).',
      'Minha trajetória combina o desenvolvimento prático de produtos ponta a ponta — desde plataformas de e-commerce com estúdio gráfico em tempo real até aplicativos mobile multi-perfil e sistemas desktop — com o rigor analítico da engenharia de software, padrões de projeto e arquitetura orientada a serviços.',
    ],
    en: [
      'I am a Software Engineering undergraduate at the Federal University of Ceará (UFC – Quixadá Campus) and a Scientific Initiation fellow (PIBIC/FUNCAP), researching sustainability metrics and code quality in LLM-supported software development.',
      'My background combines hands-on end-to-end product engineering—ranging from e-commerce platforms with real-time graphic studios to multi-role mobile apps and desktop systems—with the analytical rigor of software architecture, design patterns, and empirical research.',
    ],
  },
};

export const timeline: TimelineItem[] = [
  {
    id: 'pibic',
    period: { pt: '2026 – Atual', en: '2026 – Present' },
    role: {
      pt: 'Bolsista de Iniciação Científica (PIBIC / FUNCAP)',
      en: 'Undergraduate Research Fellow (PIBIC / FUNCAP)',
    },
    organization: 'Universidade Federal do Ceará (UFC)',
    description: {
      pt: 'Pesquisa empírica sobre métricas de sustentabilidade (consumo energético, custo e acessibilidade/qualidade de código) em front-ends React gerados com apoio de LLMs.',
      en: 'Empirical research on sustainability metrics (energy consumption, financial cost, and code accessibility/quality) in React front-ends built with LLM support.',
    },
    type: 'research',
  },
  {
    id: 'ufc-projects',
    period: { pt: '2025 – 2026', en: '2025 – 2026' },
    role: {
      pt: 'Desenvolvedor Full-Stack & Bolsista de Inovação',
      en: 'Full-Stack Developer & Innovation Fellow',
    },
    organization: 'Empreende UFC / OSF Digital / Projetos Integrados',
    description: {
      pt: 'Desenvolvimento de plataformas como NorDTF, AGIL, Turnus e LibrasMed (visão computacional para tradução de LIBRAS em triagem hospitalar), além de monitoria em programação na Fundação Demócrito Rocha.',
      en: 'Engineered platforms such as NorDTF, AGIL, Turnus, and LibrasMed (computer vision LIBRAS translation for hospital triage), alongside programming mentorship at Fundação Demócrito Rocha.',
    },
    type: 'work',
  },
  {
    id: 'bsc-ufc',
    period: { pt: '2024 – 2027 (Previsto)', en: '2024 – 2027 (Expected)' },
    role: {
      pt: 'Bacharelado em Engenharia de Software',
      en: 'B.Sc. in Software Engineering',
    },
    organization: 'Universidade Federal do Ceará (UFC – Quixadá)',
    description: {
      pt: 'Foco em Arquitetura de Software, Reuso, Engenharia de Requisitos, Algoritmos e Qualidade/Testes de Software.',
      en: 'Focused on Software Architecture, Reuse, Requirements Engineering, Algorithms, and Software Quality & Testing.',
    },
    type: 'education',
  },
  {
    id: 'agnus-tech',
    period: { pt: '2021 – 2024', en: '2021 – 2024' },
    role: {
      pt: 'Desenvolvedor Full-Stack Freelancer & Técnico em Informática',
      en: 'Freelance Full-Stack Developer & IT Technician',
    },
    organization: 'Agnus Marcas & EEEP Amélia Figueiredo de Lavor',
    description: {
      pt: 'Formação técnica em Informática e atuação freelance construindo interfaces web, bancos de dados, automações e integrações com APIs de terceiros.',
      en: 'Technical high school degree in IT and freelance experience building web interfaces, database architectures, automated workflows, and third-party API integrations.',
    },
    type: 'work',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: { pt: 'Front-end & Mobile', en: 'Front-end & Mobile' },
    skills: ['React', 'React Native (Expo)', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 & CSS3'],
  },
  {
    category: { pt: 'Back-end & Arquitetura', en: 'Back-end & Architecture' },
    skills: ['Node.js', 'NestJS', 'Ruby on Rails', 'Python (FastAPI)', 'Go', 'Java', 'REST APIs', 'Design Patterns (GoF)'],
  },
  {
    category: { pt: 'Banco de Dados & Cloud', en: 'Databases & Cloud' },
    skills: ['PostgreSQL', 'MySQL', 'SQLite', 'Prisma ORM', 'Supabase', 'Google Cloud Storage', 'AWS Foundations'],
  },
  {
    category: { pt: 'Qualidade, Testes & DevOps', en: 'Quality, Testing & DevOps' },
    skills: ['Vitest', 'Jest', 'JUnit 5', 'Pytest', 'RSpec', 'Docker', 'Git & GitHub Actions', 'Vercel'],
  },
];