import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import {
  RegressionDemo,
  BayesDemo,
  MonteCarloDemo,
  MarkovDemo,
  GibbsDemo,
  MaintenanceMonteCarloDemo,
  BreakEvenCaseDemo,
} from '../../components/StatsDemos';
import {
  appliedCases,
  statsDemoNotes,
  statsLessons,
  type AppliedCaseDemo,
  type StatsLessonId,
} from '../../data/computationalStats';
import { useLanguage } from '../../hooks/useLanguage';

type Lang = 'es' | 'en';

const ui = {
  es: {
    badge: 'Data Stories · Docencia',
    title: 'Estadística computacional en 5 clases',
    intro:
      'De la regresión al muestreo de Gibbs: la intuición detrás de cada método y una simulación para mover los parámetros. Las clases escalan en dificultad y terminan en dos casos prácticos de decisión (mantenimiento predictivo y precio/beneficio).',
    meta: ['5 clases', '2 casos prácticos', 'Python'],
    contents: 'Contenido',
    classLabel: 'Clase',
    level: 'Nivel',
    caseLabel: 'Caso práctico',
    variable: 'Variable',
    current: 'Modelo actual',
    predictive: 'Predictivo',
    demo: 'Demo interactiva',
    codeTitle: 'Ver código Python',
    takeaway: 'Para llevarte',
    next: 'Seguir explorando',
    nextText: 'Si te ha gustado esto, el análisis exploratorio de 227 países aplica varias de estas ideas a datos reales.',
    eda: 'Ver la data story del EDA',
    projects: 'Volver a proyectos',
  },
  en: {
    badge: 'Data Stories · Teaching',
    title: 'Computational statistics in 5 lessons',
    intro:
      'From regression to Gibbs sampling: the intuition behind each method plus a simulation to move the parameters. The lessons ramp up in difficulty and close with two applied decision cases (predictive maintenance and price/benefit).',
    meta: ['5 lessons', '2 applied cases', 'Python'],
    contents: 'Contents',
    classLabel: 'Lesson',
    level: 'Level',
    caseLabel: 'Applied case',
    variable: 'Variable',
    current: 'Current model',
    predictive: 'Predictive',
    demo: 'Interactive demo',
    codeTitle: 'Show Python code',
    takeaway: 'Takeaway',
    next: 'Keep exploring',
    nextText: 'If you enjoyed this, the exploratory analysis of 227 countries applies several of these ideas to real data.',
    eda: 'Open the EDA data story',
    projects: 'Back to projects',
  },
} as const;

function LessonDemo({ id, lang }: { id: StatsLessonId; lang: Lang }) {
  switch (id) {
    case 'regression':
      return <RegressionDemo lang={lang} />;
    case 'bayes':
      return <BayesDemo lang={lang} />;
    case 'monte-carlo':
      return <MonteCarloDemo lang={lang} />;
    case 'markov':
      return <MarkovDemo lang={lang} />;
    case 'gibbs':
      return <GibbsDemo lang={lang} />;
    default:
      return null;
  }
}

function CaseDemo({ demo, lang }: { demo: AppliedCaseDemo; lang: Lang }) {
  switch (demo) {
    case 'maintenance':
      return <MaintenanceMonteCarloDemo lang={lang} />;
    case 'break-even':
      return <BreakEvenCaseDemo lang={lang} />;
    default:
      return null;
  }
}

export default function ComputationalStats() {
  const { language } = useLanguage();
  const text = ui[language];

  const seo =
    language === 'es'
      ? {
          title: 'Estadística computacional en 5 clases',
          description:
            'Regresión, inferencia bayesiana, Monte Carlo, cadenas de Markov y muestreo de Gibbs con demos interactivas, más casos prácticos de mantenimiento predictivo y análisis de precio/beneficio.',
        }
      : {
          title: 'Computational statistics in 5 lessons',
          description:
            'Regression, Bayesian inference, Monte Carlo, Markov chains and Gibbs sampling with interactive demos, plus applied cases on predictive maintenance and price/benefit analysis.',
        };

  return (
    <div>
      <Seo
        title={seo.title}
        description={seo.description}
        path="/data-stories/computational-statistics"
        language={language}
        image="/portadaweb.png"
        imageAlt={
          language === 'es'
            ? 'Clases interactivas de estadística computacional'
            : 'Interactive computational statistics lessons'
        }
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: seo.title,
          description: seo.description,
          url: 'https://www.josegellida.com/data-stories/computational-statistics',
          author: { '@type': 'Person', name: 'José Gellida', url: 'https://www.josegellida.com' },
          inLanguage: language,
          keywords: 'Computational Statistics, Bayesian Inference, Monte Carlo, Markov Chains, Gibbs Sampling',
        }}
      />

      <header className="relative overflow-hidden border-b border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-80"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, rgba(20, 184, 166, 0.18) 0, rgba(20, 184, 166, 0.18) 12%, transparent 34%), radial-gradient(circle at 85% 80%, rgba(99, 102, 241, 0.18) 0, rgba(99, 102, 241, 0.18) 10%, transparent 32%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-8 hidden select-none font-display text-[12rem] font-black leading-none text-teal-500/10 md:block"
        >
          π
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">
            <span className="h-px w-6 bg-teal-500 dark:bg-teal-400" />
            {text.badge}
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            {text.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">{text.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {text.meta.map((item) => (
              <li
                key={item}
                className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 lg:py-16">
        <nav
          aria-label={text.contents}
          className="mb-10 lg:sticky lg:top-24 lg:mb-0 lg:self-start"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
            {text.contents}
          </p>
          <ol className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">
            {statsLessons.map((lesson) => (
              <li key={lesson.id} className="flex-shrink-0">
                <a
                  href={`#${lesson.id}`}
                  className="flex items-start gap-2 whitespace-nowrap lg:whitespace-normal rounded-lg px-3 py-2 text-sm text-neutral-600 transition-colors hover:bg-white hover:text-teal-600 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-teal-400"
                >
                  <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                    {lesson.order}
                  </span>
                  {lesson.title[language]}
                </a>
              </li>
            ))}
            {appliedCases.map((caseItem) => (
              <li key={caseItem.id} className="flex-shrink-0">
                <a
                  href={`#${caseItem.id}`}
                  className="flex items-start gap-2 whitespace-nowrap lg:whitespace-normal rounded-lg px-3 py-2 text-sm text-teal-700 transition-colors hover:bg-white hover:text-teal-700 dark:text-teal-400 dark:hover:bg-neutral-800"
                >
                  <span className="font-mono text-xs text-teal-500">{caseItem.order}</span>
                  {caseItem.title[language]}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-16">
          {statsLessons.map((lesson) => (
            <section key={lesson.id} id={lesson.id} className="scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-teal-500/30 bg-teal-500/10 font-mono text-sm font-bold text-teal-600 dark:text-teal-400">
                  {lesson.order}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
                      {text.classLabel} {lesson.order}
                    </p>
                    <span className="rounded-full bg-neutral-200/70 px-2 py-0.5 text-[11px] font-medium text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
                      {text.level}: {lesson.level[language]}
                    </span>
                  </div>
                  <h2 className="mt-1 text-2xl font-bold md:text-3xl">{lesson.title[language]}</h2>
                  <p className="mt-1 text-neutral-600 dark:text-neutral-400">{lesson.tagline[language]}</p>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-start">
                <div className="space-y-4">
                  <p className="text-neutral-700 dark:text-neutral-200">{lesson.idea[language]}</p>
                  <ul className="list-disc space-y-2 pl-5 text-neutral-700 dark:text-neutral-200">
                    {lesson.points[language].map((point) => (
                      <li key={point.slice(0, 28)}>{point}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {lesson.formulas.map((formula) => (
                      <span
                        key={formula}
                        className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 font-mono text-sm text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
                      >
                        {formula}
                      </span>
                    ))}
                  </div>
                  <p className="rounded-r-lg border-l-4 border-emerald-500 bg-emerald-500/5 px-4 py-3 text-sm text-neutral-700 dark:text-neutral-200">
                    <strong className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {text.takeaway}:
                    </strong>{' '}
                    {lesson.takeaway[language]}
                  </p>
                </div>

                <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800/60">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">
                    {text.demo}
                  </p>
                  <LessonDemo id={lesson.id} lang={language} />
                  <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
                    {statsDemoNotes[language][lesson.id]}
                  </p>
                </div>
              </div>

              <details className="group mt-6 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-700">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-white px-4 py-3 text-sm font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                  {lesson.codeTitle}
                  <span className="font-mono text-xs text-neutral-400">.py</span>
                </summary>
                <pre className="overflow-x-auto bg-neutral-900 p-4 text-sm leading-relaxed text-neutral-100">
                  <code>{lesson.code}</code>
                </pre>
              </details>
            </section>
          ))}

          {appliedCases.map((caseItem) => (
            <section key={caseItem.id} id={caseItem.id} className="scroll-mt-24">
              <div className="mb-6 flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-teal-500/30 bg-teal-500/10 font-mono text-sm font-bold text-teal-600 dark:text-teal-400">
                  {caseItem.order}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">
                    {text.caseLabel} {caseItem.order}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold md:text-3xl">
                    {caseItem.title[language]}
                  </h2>
                  <p className="mt-1 text-neutral-600 dark:text-neutral-400">
                    {caseItem.tagline[language]}
                  </p>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-start">
                <div className="space-y-4">
                  <p className="text-neutral-700 dark:text-neutral-200">{caseItem.idea[language]}</p>
                  <ul className="list-disc space-y-2 pl-5 text-neutral-700 dark:text-neutral-200">
                    {caseItem.points[language].map((point) => (
                      <li key={point.slice(0, 28)}>{point}</li>
                    ))}
                  </ul>

                  {caseItem.formulas && (
                    <div className="flex flex-wrap gap-2">
                      {caseItem.formulas.map((formula) => (
                        <span
                          key={formula}
                          className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 font-mono text-sm text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
                        >
                          {formula}
                        </span>
                      ))}
                    </div>
                  )}

                  {caseItem.assumptions && (
                    <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-700">
                      <table className="w-full border-collapse text-sm">
                        <thead className="bg-neutral-100 dark:bg-neutral-800">
                          <tr>
                            <th
                              scope="col"
                              className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400"
                            >
                              {text.variable}
                            </th>
                            <th
                              scope="col"
                              className="px-3 py-2 text-right text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400"
                            >
                              {text.current}
                            </th>
                            <th
                              scope="col"
                              className="px-3 py-2 text-right text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400"
                            >
                              {text.predictive}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {caseItem.assumptions.map((row) => (
                            <tr
                              key={row.label.es}
                              className="border-t border-neutral-200 dark:border-neutral-700"
                            >
                              <th
                                scope="row"
                                className="px-3 py-1.5 text-left text-sm font-normal text-neutral-600 dark:text-neutral-300"
                              >
                                {row.label[language]}
                              </th>
                              <td className="px-3 py-1.5 text-right font-mono text-xs text-neutral-500 dark:text-neutral-400">
                                {row.current}
                              </td>
                              <td className="px-3 py-1.5 text-right font-mono text-xs font-semibold text-teal-600 dark:text-teal-400">
                                {row.predictive}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <p className="rounded-r-lg border-l-4 border-emerald-500 bg-emerald-500/5 px-4 py-3 text-sm text-neutral-700 dark:text-neutral-200">
                    <strong className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {text.takeaway}:
                    </strong>{' '}
                    {caseItem.takeaway[language]}
                  </p>
                </div>

                <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800/60">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">
                    {text.caseLabel} {caseItem.order} · {text.demo}
                  </p>
                  <CaseDemo demo={caseItem.demo} lang={language} />
                  <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
                    {caseItem.demoNote[language]}
                  </p>
                </div>
              </div>

              <details className="group mt-6 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-700">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-white px-4 py-3 text-sm font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                  {caseItem.codeTitle}
                  <span className="font-mono text-xs text-neutral-400">.py</span>
                </summary>
                <pre className="overflow-x-auto bg-neutral-900 p-4 text-sm leading-relaxed text-neutral-100">
                  <code>{caseItem.code}</code>
                </pre>
              </details>
            </section>
          ))}

          <section className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-700 dark:bg-neutral-800/60 md:p-8">
            <h2 className="text-2xl font-bold">{text.next}</h2>
            <p className="mt-2 max-w-xl text-neutral-600 dark:text-neutral-400">{text.nextText}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/data-stories/countries-analysis"
                className="inline-flex items-center rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700"
              >
                {text.eda}
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center rounded-lg border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
              >
                {text.projects}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
