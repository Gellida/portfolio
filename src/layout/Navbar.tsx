import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../hooks/useLanguage';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = useMemo(
    () => [
      { to: '/', label: t('nav.home') },
      { to: '/projects', label: t('nav.projects') },
      { to: '/articles', label: language === 'es' ? 'Artículos' : 'Articles' },
      { to: '/about', label: t('nav.about') },
      { to: '/contact', label: t('nav.contact') },
    ],
    [t, language],
  );

  const isActive = (to: string) => location.pathname === to;

  const linkClassName = (to: string) =>
    `relative pb-1 text-sm font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-teal-600 dark:after:bg-teal-400 after:transition-transform after:duration-200 ` +
    (isActive(to)
      ? 'text-teal-600 dark:text-teal-400 after:scale-x-100'
      : 'text-neutral-600 dark:text-neutral-300');

  return (
    <nav className="fixed w-full z-50 top-0 bg-neutral-50/90 dark:bg-neutral-950/90 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <span className="font-display font-bold text-xl tracking-tight">
              Jose<span className="text-teal-600 dark:text-teal-400">Gellida</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex space-x-6">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={linkClassName(link.to)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="inline-flex items-center rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-0.5">
              <button
                type="button"
                onClick={() => setLanguage('es')}
                aria-label={t('lang.spanish')}
                aria-pressed={language === 'es'}
                className={
                  `rounded-md px-2 py-1 text-xs font-semibold tracking-wide transition-colors ` +
                  (language === 'es'
                    ? 'bg-teal-600 text-white'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white')
                }
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-label={t('lang.english')}
                aria-pressed={language === 'en'}
                className={
                  `rounded-md px-2 py-1 text-xs font-semibold tracking-wide transition-colors ` +
                  (language === 'en'
                    ? 'bg-teal-600 text-white'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white')
                }
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
              role="switch"
              aria-checked={isDark}
              className="relative inline-flex h-7 w-12 items-center rounded-full border border-neutral-300 bg-neutral-200 transition-colors dark:border-neutral-600 dark:bg-neutral-700"
            >
              <span
                className={
                  `inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ` +
                  (isDark ? 'tranneutral-x-6' : 'tranneutral-x-1')
                }
              />
            </button>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <div className="inline-flex items-center rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-0.5">
              <button
                type="button"
                onClick={() => setLanguage('es')}
                aria-label={t('lang.spanish')}
                aria-pressed={language === 'es'}
                className={
                  `rounded-md px-2 py-1 text-xs font-semibold tracking-wide transition-colors ` +
                  (language === 'es'
                    ? 'bg-teal-600 text-white'
                    : 'text-neutral-600 dark:text-neutral-300')
                }
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-label={t('lang.english')}
                aria-pressed={language === 'en'}
                className={
                  `rounded-md px-2 py-1 text-xs font-semibold tracking-wide transition-colors ` +
                  (language === 'en'
                    ? 'bg-teal-600 text-white'
                    : 'text-neutral-600 dark:text-neutral-300')
                }
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
              role="switch"
              aria-checked={isDark}
              className="relative inline-flex h-7 w-12 items-center rounded-full border border-neutral-300 bg-neutral-200 transition-colors dark:border-neutral-600 dark:bg-neutral-700"
            >
              <span
                className={
                  `inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ` +
                  (isDark ? 'tranneutral-x-6' : 'tranneutral-x-1')
                }
              />
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white focus:outline-none"
              aria-label={isMenuOpen ? t('menu.close') : t('menu.open')}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={
                  `block w-full px-3 py-2 rounded-md text-base font-medium transition-colors ` +
                  (isActive(link.to)
                    ? 'text-teal-600 dark:text-teal-400 bg-teal-500/10'
                    : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:text-white dark:hover:bg-neutral-800')
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
