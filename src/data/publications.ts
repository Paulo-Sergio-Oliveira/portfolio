import type { Publication } from '../types/portfolio';

export const publications: Publication[] = [
  {
    id: 'sbcars-llm-reuse',
    title: {
      pt: 'Avaliação Comparativa de Modelos de Linguagem na Geração de Arquiteturas de Microsserviços com Foco no Reuso de Componentes e Serviços',
      en: 'Comparative Evaluation of Language Models in Microservice Architecture Generation Focusing on Component and Service Reuse',
    },
    venue: 'SBCARS / UFC Campus Quixadá',
    year: '2026',
    abstract: {
      pt: 'Experimento controlado comparando Claude Opus 5.5, Gemini 4 Neon e GPT-6 Astra na geração de arquiteturas de microsserviços a partir de requisitos textuais, avaliando serviços compartilhados, duplicação de responsabilidades e respaldo nos requisitos.',
      en: 'Controlled experiment comparing Claude Opus 5.5, Gemini 4 Neon, and GPT-6 Astra in generating microservice architectures from textual requirements, evaluating shared services, responsibility duplication, and requirement traceability.',
    },
    tags: ['Microsserviços', 'Reuso de Software', 'LLMs', 'Engenharia Empírica'],
    pdfUrl: '/papers/reuso-llm-microsservicos.pdf',
    artifactUrl: 'https://github.com/Paulo-Sergio-Oliveira/reuso-llm-microsservicos',
    artifactLabel: {
      pt: 'Artefatos & Dados (GitHub)',
      en: 'Artifacts & Data (GitHub)',
    },
  },
  {
    id: 'eu-ufc-sustainability',
    title: {
      pt: 'Métricas de Sustentabilidade no Desenvolvimento de Software com LLMs',
      en: 'Sustainability Metrics in LLM-Supported Software Development',
    },
    venue: 'Encontros Universitários da UFC (PIBIC / FUNCAP)',
    year: '2026',
    abstract: {
      pt: 'Revisão sistemática e taxonomia multidimensional (ambiental, técnica, econômica e social) consolidando indicadores como consumo energético operacional, intensidade de carbono, custo monetário por resultado útil e corretude de código gerado por IA.',
      en: 'Systematic review and multidimensional taxonomy (environmental, technical, economic, and social) consolidating indicators such as operational energy consumption, carbon intensity, monetary cost per useful outcome, and AI-generated code correctness.',
    },
    tags: ['GreenAI', 'Sustentabilidade de Software', 'LLMs', 'Métricas'],
    pdfUrl: '/papers/metricas-sustentabilidade-llm.pdf',
    artifactUrl: 'https://doi.org/10.5281/zenodo.22857864',
    artifactLabel: {
      pt: 'Dataset Publicado (Zenodo)',
      en: 'Published Dataset (Zenodo)',
    },
  },
  {
    id: 'skyline-algorithm-analysis',
    title: {
      pt: 'O Problema do Skyline: Análise e Comparação entre Força Bruta e Sweep Line',
      en: 'The Skyline Problem: Analysis and Comparison Between Brute Force and Sweep Line',
    },
    venue: 'UFC Campus Quixadá — Análise de Algoritmos',
    year: '2026',
    abstract: {
      pt: 'Formalização matemática, demonstração de corretude por invariantes de laço e avaliação empírica em Python comprovando o ganho assintótico de O(n²) para O(n log n) com Linha de Varredura e Fila de Prioridade (escalando até 67 milhões de elementos).',
      en: 'Mathematical formalization, loop-invariant correctness proofs, and empirical evaluation in Python demonstrating the asymptotic leap from O(n²) to O(n log n) using Sweep Line and Priority Queue (scaling up to 67 million elements).',
    },
    tags: ['Algoritmos', 'Estruturas de Dados', 'Geometria Computacional', 'Python'],
    pdfUrl: '/papers/problema-do-skyline.pdf',
    artifactUrl: 'https://github.com/Paulo-Sergio-Oliveira/skyline-problem',
    artifactLabel: {
      pt: 'Artefatos & Dados (GitHub)',
      en: 'Artifacts & Data (GitHub)',
    },
  },
];