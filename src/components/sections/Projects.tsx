import { useState } from 'react';
import { projects } from '../../data/projects';
import type { Project, ProjectCategory } from '../../types/portfolio';
import { useLanguage } from '../../contexts/LanguageContext';
import { ProjectCard } from '../ui/ProjectCard';
import { ProjectModal } from '../ui/ProjectModal';

export function Projects() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: t('Todos', 'All') },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'architecture', label: t('Back-end & Arquitetura', 'Back-end & Architecture') },
    { id: 'desktop-mobile', label: 'Desktop & Mobile' },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.categories.includes(selectedCategory));

  return (
    <section id="projects" className="border-b border-border-subtle bg-bg-secondary py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              {t('Portfólio Técnico', 'Technical Portfolio')}
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              {t('Projetos em Destaque', 'Featured Projects')}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-text-secondary sm:text-base">
              {t(
                'Sistemas desenvolvidos ponta a ponta, desde plataformas comerciais e mobile até arquiteturas resilientes e refatoração de código legado.',
                'End-to-end systems ranging from commercial web and mobile platforms to resilient architectures and legacy code refactoring.'
              )}
            </p>
          </div>

          {/* Botões de Filtro */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-accent text-white shadow-sm'
                      : 'border border-border-subtle bg-bg-card text-text-secondary hover:border-accent hover:text-accent'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid de Projetos */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={(proj) => setActiveProject(proj)}
            />
          ))}
        </div>
      </div>

      {/* Modal de Estudo de Caso */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}