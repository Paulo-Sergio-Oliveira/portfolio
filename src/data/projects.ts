import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 'nordtf',
    title: 'NorDTF — API & Arquitetura de E-commerce DTF',
    subtitle: {
      pt: 'Desenvolvimento Back-end e Garantia de Qualidade para plataforma de estamparia',
      en: 'Back-end Development and Quality Assurance for custom DTF printing platform',
    },
    categories: ['architecture'],
    featured: true,
    isPrivateRepo: true,
    summary: {
      pt: 'Atuação focada no desenvolvimento Back-end, modelagem relacional e garantia de qualidade da plataforma que substitui encomendas manuais via WhatsApp por pedidos estruturados de vestuário e impressão DTF por metro linear.',
      en: 'Focused on Back-end development, relational modeling, and quality assurance for a platform replacing manual WhatsApp orders with structured custom apparel and linear-meter DTF printing workflows.',
    },
    challenge: {
      pt: 'Estruturar regras complexas de precificação dinâmica, pedidos em lote, cálculo de dimensões de rolo DTF (57cm × 100cm) e armazenamento seguro de artes em alta resolução sem falhas de integridade.',
      en: 'Structuring complex dynamic pricing rules, bulk orders, linear DTF roll dimensions (57cm × 100cm), and reliable high-resolution artwork storage without data integrity issues.',
    },
    solution: {
      pt: 'Construção da API RESTful em Node.js, NestJS e Prisma com PostgreSQL, integração com Google Cloud Storage para gestão de arquivos de produção e validação rigorosa de requisitos e fluxos.',
      en: 'Built a RESTful API using Node.js, NestJS, and Prisma with PostgreSQL, integrated Google Cloud Storage for production file management, and enforced strict requirements and flow validation.',
    },
    highlights: {
      pt: [
        'Arquitetura Back-end e modelagem relacional para catálogo, pedidos em lote e impressão por metro',
        'Integração com Google Cloud Storage para upload e organização de artes para produção',
        'Validação de regras de negócio, precificação dinâmica e controle de qualidade das entregas',
        'Autenticação segura com JWT/Passport e validação estrita de payloads com Zod',
      ],
      en: [
        'Back-end architecture and relational data modeling for catalog, bulk orders, and linear-meter printing',
        'Google Cloud Storage integration for uploading and organizing production artwork files',
        'Business rule validation, dynamic pricing logic, and end-to-end quality assurance',
        'Secure JWT/Passport authentication and strict payload validation with Zod',
      ],
    },
    technologies: ['Node.js', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Google Cloud Storage', 'Zod', 'QA'],
    image: '/images/nordtf-preview.png',
  },
  {
    id: 'agil',
    title: 'AGIL — Gestão Inteligente de Laboratórios',
    subtitle: {
      pt: 'Ecossistema API REST + App Mobile multi-perfil para laboratórios acadêmicos',
      en: 'REST API + Multi-role Mobile App ecosystem for academic laboratories',
    },
    categories: ['fullstack', 'desktop-mobile'],
    featured: true,
    repoUrl: 'https://github.com/Randson-Silva/AGIL',
    summary: {
      pt: 'Sistema completo para controle de reservas de laboratórios, inventário de reagentes e equipamentos, registro de avarias e emissão de atas digitais de uso.',
      en: 'End-to-end system for laboratory space reservations, reagent and equipment inventory control, damage reporting, and digital usage logs.',
    },
    challenge: {
      pt: 'Gerenciar simultaneamente solicitações de alunos, reservas de professores e o controle rigoroso de estoque e validade de insumos químicos por técnicos de laboratório.',
      en: 'Simultaneously managing student requests, professor reservations, and strict inventory/expiration tracking of chemical supplies by lab technicians.',
    },
    solution: {
      pt: 'Backend modular em NestJS com autenticação JWT/OAuth2 e controle de acesso por papéis (RBAC), integrado a um aplicativo mobile em React Native/Expo com fluxos dedicados para cada perfil.',
      en: 'Modular NestJS backend with JWT/OAuth2 authentication and Role-Based Access Control (RBAC), integrated with a React Native/Expo mobile app featuring tailored role workflows.',
    },
    highlights: {
      pt: [
        'Controle de acesso granular (RBAC) para Aluno, Professor e Técnico de Laboratório',
        'Gestão de inventário com alertas automáticos de validade e estoque crítico',
        'Fluxo completo de reservas, aprovação de materiais, registro de avarias e atas em PDF',
        'Testes de aceitação e integração automatizados com Vitest e pipeline CI/CD no GitHub Actions',
      ],
      en: [
        'Granular Role-Based Access Control (RBAC) for Students, Professors, and Lab Technicians',
        'Inventory management with automated expiration and low-stock alerts',
        'Complete workflow for reservations, material approvals, damage tracking, and PDF usage reports',
        'Automated acceptance and integration tests with Vitest and GitHub Actions CI/CD pipeline',
      ],
    },
    technologies: ['NestJS', 'TypeScript', 'React Native', 'Expo', 'Prisma', 'PostgreSQL', 'Vitest', 'Docker'],
    image: '/images/agil-preview.png',
  },
  {
    id: 'turnus',
    title: 'Turnus — Automação de Escalas de Plantão',
    subtitle: {
      pt: 'Aplicação desktop com algoritmo gerador de turnos e validação de restrições',
      en: 'Desktop application with automated shift scheduling and constraint validation',
    },
    categories: ['desktop-mobile', 'fullstack' ],
    featured: true,
    repoUrl: 'https://github.com/pamellaneco/Projeto_Integrado1_Time1',
    summary: {
      pt: 'Software desktop desenvolvido para automatizar a montagem de escalas de plantão, respeitando disponibilidades individuais, folgas obrigatórias e feriados.',
      en: 'Desktop software engineered to automate employee on-call shift scheduling while enforcing individual availability, mandatory rest days, and holidays.',
    },
    challenge: {
      pt: 'A montagem manual de escalas gerava conflitos de horário, sobrecarga de colaboradores e alto tempo operacional para revisão e publicação oficial.',
      en: 'Manual shift scheduling caused timetable conflicts, uneven workload distribution, and high operational overhead for review and official publication.',
    },
    solution: {
      pt: 'Aplicação desktop offline-first construída com Electron, React e SQLite, equipada com motor de geração automática de escalas, detector de conflitos e exportação em DOCX.',
      en: 'Offline-first desktop application built with Electron, React, and SQLite, featuring an automated schedule generator, conflict detector, and DOCX export.',
    },
    highlights: {
      pt: [
        'Algoritmo gerador de escalas baseado em regras de descanso, disponibilidade e feriados',
        'Detecção visual de conflitos com modais de resolução e suporte a edição manual',
        'Arquitetura segura via IPC Bridge entre processos Main e Renderer do Electron',
        'Exportação direta da escala finalizada em documento Word (.docx) pronto para publicação',
      ],
      en: [
        'Automated scheduling algorithm enforcing rest rules, availability, and holiday calendars',
        'Visual conflict detection with resolution modals and manual override support',
        'Secure IPC Bridge architecture separating Electron Main and Renderer processes',
        'Direct export of finalized schedules to publication-ready Word (.docx) documents',
      ],
    },
    technologies: ['Electron', 'React', 'TypeScript', 'SQLite', 'Node.js'],
    image: '/images/turnus-preview.png',
  },
  {
    id: 'certificate-service',
    title: 'Certificate Service — Microsserviço Resiliente',
    subtitle: {
      pt: 'Serviço reutilizável de emissão e validação de certificados em PDF',
      en: 'Reusable microservice for PDF certificate issuance and verification',
    },
    categories: ['architecture'],
    featured: false,
    repoUrl: 'https://github.com/Paulo-Sergio-Oliveira/certificate-service',
    summary: {
      pt: 'API orientada a serviços projetada para reuso entre múltiplas plataformas acadêmicas e de eventos, com políticas de resiliência de banco de dados e geração dinâmica de PDFs.',
      en: 'Service-oriented API designed for reuse across multiple academic and event platforms, featuring database resilience policies and dynamic PDF generation.',
    },
    challenge: {
      pt: 'Evitar a duplicação da lógica de emissão, validação de autenticidade e renderização de certificados em diferentes sistemas institucionais.',
      en: 'Eliminating duplicated issuance logic, authenticity verification, and certificate rendering across separate institutional systems.',
    },
    solution: {
      pt: 'Microsserviço desacoplado em Node.js e TypeScript com idempotência via restrições únicas no banco, códigos verificadores e padrões Circuit Breaker e Retry.',
      en: 'Decoupled Node.js and TypeScript microservice enforcing idempotency via unique database constraints, verification codes, and Circuit Breaker/Retry policies.',
    },
    highlights: {
      pt: [
        'Implementação de políticas de resiliência (Retry e Circuit Breaker) na camada de persistência',
        'Garantia de idempotência para evitar emissão duplicada de certificados',
        'Clientes CLI de demonstração simulando integração com sistemas externos (EduHub e Eventos)',
      ],
      en: [
        'Resilience policies (Retry and Circuit Breaker) implemented at the persistence layer',
        'Idempotency guarantees preventing duplicate certificate issuance',
        'CLI demo clients simulating integration with external platforms (EduHub & Events)',
      ],
    },
    technologies: ['Node.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker', 'Resilience Patterns'],
  },
  {
    id: 'refactor-2048',
    title: 'Refactor 2048 — Padrões de Projeto GoF & Testes',
    subtitle: {
      pt: 'Reengenharia arquitetural de sistema legado em Java com JUnit 5',
      en: 'Architectural re-engineering of a legacy Java codebase with JUnit 5',
    },
    categories: ['architecture'],
    featured: false,
    repoUrl: 'https://github.com/Paulo-Sergio-Oliveira/Refactor-2048',
    summary: {
      pt: 'Refatoração estrutural do jogo 2048 em Java (Maven), substituindo código monolítico fortemente acoplado por uma arquitetura extensível orientada a padrões GoF.',
      en: 'Structural refactoring of the 2048 game in Java (Maven), replacing tightly coupled monolithic code with an extensible GoF pattern architecture.',
    },
    challenge: {
      pt: 'O código original concentrava regras de negócio, controle de estado e renderização Swing em uma única classe, inviabilizando testes unitários.',
      en: 'The original codebase mixed business rules, state control, and Swing rendering in a single class, preventing unit testing.',
    },
    solution: {
      pt: 'Aplicação sistemática dos padrões State, Strategy, Factory e Observer para isolar o modelo do jogo da interface gráfica e viabilizar cobertura de testes automatizados.',
      en: 'Systematic application of State, Strategy, Factory, and Observer patterns to decouple the game model from the GUI and enable automated test coverage.',
    },
    highlights: {
      pt: [
        'Desacoplamento da lógica de movimentação e estados de partida usando Strategy e State',
        'Notificação reativa da interface gráfica via padrão Observer',
        'Suíte de 19 testes unitários automatizados com JUnit 5 e build gerenciado via Maven',
      ],
      en: [
        'Decoupled movement logic and match states using Strategy and State patterns',
        'Reactive GUI updates driven by the Observer pattern',
        '19 automated JUnit 5 unit tests managed via Maven build lifecycle',
      ],
    },
    technologies: ['Java', 'Design Patterns (GoF)', 'JUnit 5', 'Maven', 'Clean Architecture'],
  },
];