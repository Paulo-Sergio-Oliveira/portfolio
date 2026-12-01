import { ArrowDownRight, FileText, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import { profileData } from '../../data/profile';
import { useLanguage } from '../../contexts/LanguageContext';

export function Hero() {
  const { lang, t } = useLanguage();

  const cvFile =
    lang === 'pt'
      ? '/cv/curriculo-paulo-oliveira.pdf'
      : '/cv/resume-paulo-oliveira.pdf';

  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-bg-primary py-20 sm:py-28">
      {/* Detalhe decorativo sutil de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Badge de status e localização */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-border-subtle bg-bg-secondary px-3.5 py-1.5 text-xs font-medium text-text-secondary">
            <span className="flex items-center gap-1.5 text-accent">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              {t('Disponível para oportunidades', 'Open to opportunities')}
            </span>
            <span className="text-border-subtle">|</span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {profileData.location}
            </span>
          </div>

          {/* Título Principal */}
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
            {profileData.name}
            <span className="mt-2 block text-2xl font-semibold text-accent sm:text-3xl lg:text-4xl">
              {profileData.role[lang]}
            </span>
          </h1>

          {/* Proposta de Valor */}
          <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
            {profileData.tagline[lang]}
          </p>

          {/* Botões de Ação (CTAs) */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-hover"
            >
              <span>{t('Explorar Projetos', 'Explore Projects')}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={cvFile}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <FileText className="h-4 w-4 text-accent" />
              <span>{t('Baixar Currículo (PDF)', 'Download Resume (PDF)')}</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}