import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Mail } from 'lucide-react';
import Seo from '../../components/Seo';
import { useLanguage } from '../../hooks/useLanguage';

export default function NotFound() {
  const { language } = useLanguage();
  const isEs = language === 'es';

  return (
    <div className="relative overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <Seo
        title={isEs ? 'Página no encontrada' : 'Page not found'}
        description={
          isEs
            ? 'La página que buscas no existe o ha cambiado de ubicación.'
            : 'The page you are looking for does not exist or has moved.'
        }
        path="/404"
        language={language}
        noIndex
      />

      <section className="relative flex min-h-[70vh] items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="w-full max-w-2xl text-center">
          <p className="font-display text-[clamp(5rem,18vw,10rem)] font-extrabold leading-none tracking-tight text-teal-600 dark:text-teal-400">
            404
          </p>

          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            {isEs ? 'Esta página no existe' : 'This page does not exist'}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-lg text-neutral-600 dark:text-neutral-400">
            {isEs
              ? 'Puede que el enlace esté mal escrito o que la página se haya movido. Te dejo algunos atajos para seguir navegando.'
              : 'The link may be misspelled or the page may have moved. Here are some shortcuts to keep browsing.'}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-lg bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700"
            >
              <ArrowLeft size={18} className="mr-2" />
              {isEs ? 'Volver al inicio' : 'Back to home'}
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white px-6 py-3 font-medium text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700"
            >
              <Compass size={18} className="mr-2" />
              {isEs ? 'Ver proyectos' : 'View projects'}
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white px-6 py-3 font-medium text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700"
            >
              <Mail size={18} className="mr-2" />
              {isEs ? 'Contacto' : 'Contact'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
