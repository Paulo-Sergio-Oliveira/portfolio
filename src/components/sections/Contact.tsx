import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { profileData } from '../../data/profile';
import { useLanguage } from '../../contexts/LanguageContext';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

export function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <section id="contact" className="bg-bg-primary py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-widest text-accent">
          {t('Vamos Conversar', 'Get In Touch')}
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          {t('Contato & Conexões', 'Contact & Connections')}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
          {t(
            'Aberto a oportunidades de estágio, desenvolvimento full-stack, projetos freelance e colaborações em pesquisa científica.',
            'Open to internship opportunities, full-stack development roles, freelance projects, and research collaborations.'
          )}
        </p>

        {/* Cartão de E-mail com botão de cópia rápida */}
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-bg-secondary p-4 sm:flex-row">
          <div className="flex items-center gap-2.5 text-sm font-medium text-text-primary">
            <Mail className="h-4 w-4 text-accent" />
            <span>{profileData.email}</span>
          </div>

          <button
            onClick={handleCopyEmail}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>{t('Copiado!', 'Copied!')}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{t('Copiar E-mail', 'Copy Email')}</span>
              </>
            )}
          </button>
        </div>

        {/* Links Sociais */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}