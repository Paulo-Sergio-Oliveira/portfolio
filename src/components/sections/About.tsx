import { Briefcase, FlaskConical, GraduationCap } from 'lucide-react';
import { profileData, timeline } from '../../data/profile';
import { useLanguage } from '../../contexts/LanguageContext';
import type { TimelineItem } from '../../types/portfolio';

export function About() {
  const { lang, t } = useLanguage();

  const getIcon = (type: TimelineItem['type']) => {
    switch (type) {
      case 'research':
        return <FlaskConical className="h-4 w-4 text-white" />;
      case 'education':
        return <GraduationCap className="h-4 w-4 text-white" />;
      default:
        return <Briefcase className="h-4 w-4 text-white" />;
    }
  };

  return (
    <section id="about" className="border-b border-border-subtle bg-bg-secondary py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Coluna Esquerda: História e Posicionamento */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              {t('Sobre Mim', 'About Me')}
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              {t('Engenharia de Software com rigor e propósito', 'Software Engineering with rigor and purpose')}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base">
              {profileData.about[lang].map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Coluna Direita: Linha do Tempo */}
          <div className="lg:col-span-7">
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-text-secondary">
              {t('Experiência, Pesquisa & Formação', 'Experience, Research & Education')}
            </h3>

            <div className="relative space-y-8 border-l-2 border-border-subtle pl-6 ml-3">
              {timeline.map((item) => (
                <div key={item.id} className="relative">
                  {/* Marcador circular na linha do tempo */}
                  <span className="absolute -left-[35px] top-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-accent shadow-sm">
                    {getIcon(item.type)}
                  </span>

                  <div className="rounded-xl border border-border-subtle bg-bg-card p-5">
                    <span className="text-xs font-semibold text-accent">
                      {item.period[lang]}
                    </span>
                    <h4 className="mt-1 text-base font-bold text-text-primary">
                      {item.role[lang]}
                    </h4>
                    <p className="text-xs font-medium text-text-secondary">
                      {item.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {item.description[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}