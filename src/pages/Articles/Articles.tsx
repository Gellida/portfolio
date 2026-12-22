import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import Seo from '../../components/Seo';
import { type ArticlePillar, getAllArticles } from '../../data/articles';
import { useLanguage } from '../../hooks/useLanguage';

const PILLAR_LABELS: Record<'all' | ArticlePillar, { es: string; en: string }> = {
  all: { es: 'Todos', en: 'All' },
  proyectos: { es: 'Proyectos e Ingeniería', en: 'Projects & Engineering' },
  datos: { es: 'Análisis de Datos', en: 'Data Analysis' },
  docencia: { es: 'Divulgación y Docencia', en: 'Teaching & Outreach' },
};

export default function Articles() {
  const { language } = useLanguage();
  const isEs = language === 'es';
  const [selectedPillar, setSelectedPillar] = useState<'all' | ArticlePillar>('all');

  const articles = useMemo(() => getAllArticles(), []);
  const filtered = useMemo(
    () =>
      selectedPillar === 'all'
        ? articles
        : articles.filter((article) => article.pillar === selectedPillar),
    [articles, selectedPillar],
  );

  const seo = isEs
    ? {
        title: 'Artículos Técnicos y Divulgación',
        description:
          'Artículos sobre arquitectura de software, ciencia de datos aplicada, visualización 3D y docencia técnica por José Gellida.',
      }
    : {
        title: 'Technical Articles & Outreach',
        description:
          'Articles on software architecture, applied data science, 3D visualization and technical teaching by José Gellida.',
      };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      <Seo
        title={seo.title}
        description={seo.description}
        path="/articles"
        language={language}
        image="/portadaweb.png"
        imageAlt={seo.title}
      />

      <header className="border-b border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-900/40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-700 dark:border-teal-900/60 dark:bg-teal-950/50 dark:text-teal-300">
            <BookOpen className="h-3.5 w-3.5" />
            {isEs ? 'Bitácora técnica' : 'Technical log'}
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-neutral-900 dark:text-white md:text-5xl">
            {isEs ? 'Artículos y Divulgación' : 'Articles & Outreach'}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-neutral-600 dark:text-neutral-300">
            {seo.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {(['all', 'proyectos', 'datos', 'docencia'] as const).map((pillar) => {
              const active = selectedPillar === pillar;
              return (
                <button
                  key={pillar}
                  type="button"
                  onClick={() => setSelectedPillar(pillar)}
                  className={
                    'rounded-full px-4 py-1.5 text-sm font-medium transition-colors ' +
                    (active
                      ? 'bg-teal-600 text-white'
                      : 'border border-neutral-200 bg-white text-neutral-700 hover:border-teal-400 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300')
                  }
                >
                  {isEs ? PILLAR_LABELS[pillar].es : PILLAR_LABELS[pillar].en}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <p className="text-neutral-600 dark:text-neutral-400">
            {isEs
              ? 'No hay artículos publicados en esta categoría todavía.'
              : 'No articles published in this category yet.'}
          </p>
        ) : (
          <div className="grid gap-6">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="group rounded-2xl border border-neutral-200 bg-white p-6 transition-all hover:border-teal-500/60 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900/60"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="rounded-md bg-teal-50 px-2.5 py-0.5 font-semibold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                    {isEs ? PILLAR_LABELS[article.pillar].es : PILLAR_LABELS[article.pillar].en}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {article.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readingTime}
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-bold text-neutral-900 group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
                  <Link to={`/articles/${article.slug}`}>{article.title}</Link>
                </h2>

                <p className="mt-2 text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {article.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/articles/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
                  >
                    {isEs ? 'Leer artículo' : 'Read article'}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
