import { useState } from 'react';
import { Moon, Sun, Globe, Menu, X, Terminal } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#projects', label: t('Projetos', 'Projects') },
    { href: '#publications', label: t('Pesquisa', 'Research') },
    { href: '#about', label: t('Trajetória', 'Experience') },
    { href: '#stack', label: t('Stack', 'Tech Stack') },
    { href: '#contact', label: t('Contato', 'Contact') },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-bg-primary/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo / Nome */}
        <a
          href="#"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-text-primary transition-colors hover:text-accent"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
            <Terminal className="h-4 w-4" />
          </span>
          <span>
            Paulo<span className="text-accent">.</span>dev
          </span>
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Controles: Idioma + Tema + Menu Mobile */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            aria-label={t('Mudar idioma para Inglês', 'Switch language to Portuguese')}
            className="flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-secondary px-2.5 py-1.5 text-xs font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            <Globe className="h-3.5 w-3.5 text-accent" />
            <span>{lang === 'pt' ? 'PT' : 'EN'}</span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label={t('Alternar tema', 'Toggle color theme')}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-accent" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={t('Abrir menu', 'Toggle menu')}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-text-primary md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="border-t border-border-subtle bg-bg-primary px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-text-secondary transition-colors hover:bg-accent-subtle hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}