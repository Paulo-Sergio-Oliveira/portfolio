import { ArrowUpRight, ExternalLink, FolderGit2, Lock, Sparkles } from 'lucide-react';
import type { Project } from '../../types/portfolio';
import { useLanguage } from '../../contexts/LanguageContext';
import { GithubIcon } from './SocialIcons';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const { lang, t } = useLanguage();

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-md">
      <div>
        {/* Cabeçalho do Card: Badge de Destaque ou Categoria */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-subtle text-accent">
              <FolderGit2 className="h-4 w-4" />
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent-subtle px-2.5 py-0.5 text-xs font-semibold text-accent">
                <Sparkles className="h-3 w-3" />
                {t('Destaque', 'Featured')}
              </span>
            )}
          </div>

          {project.isPrivateRepo && (
            <span className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-bg-secondary px-2 py-1 text-[11px] font-medium text-text-secondary">
              <Lock className="h-3 w-3 text-accent" />
              {t('Código Privado', 'Private Repo')}
            </span>
          )}
        </div>

        {/* Título e Subtítulo */}
        <h3 className="text-lg font-bold text-text-primary transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-accent">
          {project.subtitle[lang]}
        </p>

        {/* Resumo */}
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {project.summary[lang]}
        </p>

        {/* Stack Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border-subtle bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Rodapé do Card: Ações */}
      <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
        <button
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
        >
          <span>{t('Ver Estudo de Caso', 'View Case Study')}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub - ${project.title}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary transition-colors hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Demo - ${project.title}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary transition-colors hover:text-accent"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}