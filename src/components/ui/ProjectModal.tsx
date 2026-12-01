import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Lock, X } from 'lucide-react';
import type { Project } from '../../types/portfolio';
import { useLanguage } from '../../contexts/LanguageContext';
import { GithubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botão Fechar */}
        <button
          onClick={onClose}
          aria-label={t('Fechar modal', 'Close modal')}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-text-secondary transition-colors hover:border-accent hover:text-accent"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Cabeçalho */}
        <div className="pr-10">
          {project.isPrivateRepo && (
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-accent-subtle px-3 py-1 text-xs font-semibold text-accent">
              <Lock className="h-3 w-3" />
              {t('Repositório Privado — Case Técnico', 'Private Repository — Technical Case')}
            </span>
          )}
          <h3 id="modal-project-title" className="text-2xl font-bold text-text-primary">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-accent">
            {project.subtitle[lang]}
          </p>
        </div>

        {/* Preview opcional se existir imagem cadastrada */}
        {project.image && (
          <div className="mt-5 overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary">
            <img
              src={project.image}
              alt={project.title}
              className="max-h-64 w-full object-cover"
              onError={(e) => {
                (e.currentTarget.parentElement as HTMLElement).style.display = 'none';
              }}
            />
          </div>
        )}

        {/* Desafio & Solução */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-accent">
              {t('O Desafio', 'The Challenge')}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {project.challenge[lang]}
            </p>
          </div>

          <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-accent">
              {t('Arquitetura & Solução', 'Architecture & Solution')}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {project.solution[lang]}
            </p>
          </div>
        </div>

        {/* Principais Entregas / Destaques */}
        <div className="mt-6">
          <h4 className="text-sm font-bold text-text-primary">
            {t('Principais Funcionalidades & Decisões Técnicas', 'Key Features & Technical Highlights')}
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights[lang].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-text-secondary">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tecnologias */}
        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            {t('Tecnologias Utilizadas', 'Technologies Used')}
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border-subtle bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Rodapé com Links */}
        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-border-subtle pt-5">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <GithubIcon className="h-4 w-4" />
              <span>{t('Ver Código no GitHub', 'View Source on GitHub')}</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
              <Lock className="h-3.5 w-3.5 text-accent" />
              {t('Código-fonte sob acesso privado', 'Source code under private access')}
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{t('Acessar Demonstração', 'Live Demo')}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}