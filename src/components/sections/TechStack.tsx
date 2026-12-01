import { Code2 } from 'lucide-react';
import { skillGroups } from '../../data/profile';
import { useLanguage } from '../../contexts/LanguageContext';

export function TechStack() {
  const { lang, t } = useLanguage();

  return (
    <section id="stack" className="border-b border-border-subtle bg-bg-primary py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            {t('Ecossistema Técnico', 'Technical Ecosystem')}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {t('Stack Tecnológica', 'Tech Stack')}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-text-secondary sm:text-base">
            {t(
              'Ferramentas, linguagens e frameworks que utilizo no desenvolvimento de aplicações full-stack, mobile e sistemas distribuídos.',
              'Tools, languages, and frameworks I use to build full-stack, mobile, and distributed systems.'
            )}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div
              key={group.category.pt}
              className="rounded-2xl border border-border-subtle bg-bg-card p-6 transition-colors hover:border-accent/60"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-subtle text-accent">
                  <Code2 className="h-4 w-4" />
                </span>
                <h3 className="text-sm font-bold text-text-primary">
                  {group.category[lang]}
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border-subtle bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors hover:border-accent/40 hover:text-text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}