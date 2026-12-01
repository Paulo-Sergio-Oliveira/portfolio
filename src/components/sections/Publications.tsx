import { BookOpen, ExternalLink, FileText } from 'lucide-react';
import { publications } from '../../data/publications';
import { useLanguage } from '../../contexts/LanguageContext';

export function Publications() {
  const { lang, t } = useLanguage();

  return (
    <section id="publications" className="border-b border-border-subtle bg-bg-primary py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            {t('Produção Acadêmica', 'Academic Research')}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {t('Pesquisa Científica & Publicações', 'Scientific Research & Publications')}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-text-secondary sm:text-base">
            {t(
              'Investigações empíricas em Engenharia de Software, sustentabilidade no uso de LLMs, reuso arquitetural e análise assintótica de algoritmos.',
              'Empirical investigations in Software Engineering, LLM sustainability metrics, architectural reuse, and asymptotic algorithm analysis.'
            )}
          </p>
        </div>

        <div className="mt-10 space-y-5">
          {publications.map((pub) => (
            <article
              key={pub.id}
              className="rounded-2xl border border-border-subtle bg-bg-card p-6 transition-colors hover:border-accent/60"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-accent">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-subtle px-2.5 py-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      {pub.venue}
                    </span>
                    <span className="rounded-md border border-border-subtle bg-bg-secondary px-2 py-1 text-text-secondary">
                      {pub.year}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold leading-snug text-text-primary">
                    {pub.title[lang]}
                  </h3>

                  <p className="text-sm leading-relaxed text-text-secondary">
                    {pub.abstract[lang]}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {pub.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border-subtle bg-bg-secondary px-2.5 py-0.5 text-xs font-medium text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Botões de Ação: PDF + Artefatos */}
                {(pub.pdfUrl || (pub.artifactUrl && pub.artifactLabel)) && (
                  <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col sm:items-end">
                    {pub.pdfUrl && (
                      <a
                        href={pub.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>{t('Ler Artigo (PDF)', 'Read Paper (PDF)')}</span>
                      </a>
                    )}

                    {pub.artifactUrl && pub.artifactLabel && (
                      <a
                        href={pub.artifactUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-secondary px-3.5 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
                      >
                        <span>{pub.artifactLabel[lang]}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-accent" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}