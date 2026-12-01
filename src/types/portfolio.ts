export type Language = 'pt' | 'en';
export type Theme = 'light' | 'dark';

export type ProjectCategory = 'all' | 'fullstack' | 'architecture' | 'desktop-mobile';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  featured: boolean;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  highlights: {
    pt: string[];
    en: string[];
  };
  technologies: string[];
  repoUrl?: string;       // Opcional: se ausente, exibe badge de repositório privado
  liveUrl?: string;       // Opcional: link de deploy ou demonstração
  isPrivateRepo?: boolean;
  image?: string;
}

export interface Publication {
  id: string;
  title: LocalizedText;
  venue: string;
  year: string;
  abstract: LocalizedText;
  tags: string[];
  artifactUrl?: string;
  artifactLabel?: LocalizedText;
}

export interface TimelineItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: string;
  description: LocalizedText;
  type: 'research' | 'work' | 'education';
}

export interface SkillGroup {
  category: LocalizedText;
  skills: string[];
}