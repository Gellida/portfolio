import { Link } from 'react-router-dom';
import Section from '../../components/Section';
import ProjectCard from '../../components/ProjectCard';
import Seo from '../../components/Seo';
import { projects } from '../../data/projects';
import { useLanguage } from '../../hooks/useLanguage';

export default function Projects() {
  const { language } = useLanguage();

  const seo =
    language === 'es'
      ? {
          title: 'Proyectos de desarrollo',
          description:
            'Proyectos de José Gellida: plataforma clínica OcularIA (FastAPI + Next.js + PostgreSQL), portafolio React y análisis de datos con Python.',
        }
      : {
          title: 'Development Projects',
          description:
            "José Gellida's projects: the OcularIA clinical platform (FastAPI + Next.js + PostgreSQL), a React portfolio and Python data analysis.",
        };

  return (
    <div>
      <Seo
        title={seo.title}
        description={seo.description}
        path="/projects"
        language={language}
        image="/portadaweb.png"
        imageAlt={language === 'es' ? 'Colección de proyectos de José Gellida' : 'José Gellida projects collection'}
      />

      <div className="relative overflow-hidden bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{language === 'es' ? 'Proyectos' : 'Projects'}</h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400">
            {language === 'es'
              ? 'Sistemas en producción, ingeniería full-stack y análisis de datos.'
              : 'Production systems, full-stack engineering and data analysis.'}
          </p>

          <div className="mt-10 grid lg:grid-cols-2 gap-6 items-stretch">
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 flex flex-col">
              <p className="text-xs uppercase tracking-[0.16em] text-teal-700 dark:text-teal-400 font-semibold">
                {language === 'es' ? 'En producción · Salud & IA' : 'In production · Healthcare & AI'}
              </p>
              <h2 className="text-2xl font-bold mt-2 mb-3">
                {language === 'es' ? 'OcularIA / VIGIA: plataforma clínica multi-tenant' : 'OcularIA / VIGIA: multi-tenant clinical platform'}
              </h2>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed">
                {language === 'es'
                  ? 'Scoring OSDI determinista, triaje por reglas, extracción de PDFs y topografías OCT, análisis con Claude (con fallback determinista) y aislamiento por subdominio + schema de PostgreSQL.'
                  : 'Deterministic OSDI scoring, rule-based triage, PDF and OCT topography extraction, Claude analysis (with deterministic fallback) and subdomain + PostgreSQL schema isolation.'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['FastAPI', 'Next.js 14', 'PostgreSQL 16', 'Claude', 'Docker Compose'].map((tech) => (
                  <span key={tech} className="rounded-md bg-neutral-100 px-2 py-1 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-5 flex flex-wrap gap-4 text-sm font-medium">
                <Link
                  to="/projects/ocularia"
                  className="text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300 hover:underline"
                >
                  {language === 'es' ? 'Ver arquitectura' : 'View architecture'} {'->'}
                </Link>
                <a
                  href="https://ocularia.puentedigital.space"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300 hover:underline"
                >
                  {language === 'es' ? 'Probar demo' : 'Live demo'} {'->'}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 flex flex-col">
              <p className="text-xs uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400 font-semibold">
                {language === 'es' ? 'En producción · Tiempo real & 3D' : 'In production · Real-time & 3D'}
              </p>
              <h2 className="text-2xl font-bold mt-2 mb-3">
                {language === 'es' ? 'Via3D: Cercanías Madrid en 3D' : 'Via3D: Madrid Commuter Rail in 3D'}
              </h2>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed">
                {language === 'es'
                  ? 'Visualización 3D en vivo de ~100 trenes sobre 12 líneas y 95 estaciones con datos abiertos GTFS-Realtime de Renfe, reconciliación en Python/SQLite y ~155 tests automatizados.'
                  : 'Live 3D visualisation of ~100 trains across 12 lines and 95 stations using Renfe GTFS-Realtime open data, Python/SQLite reconciliation and ~155 automated tests.'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Python', 'SQLite', 'TypeScript', 'Three.js', 'MapLibre GL'].map((tech) => (
                  <span key={tech} className="rounded-md bg-neutral-100 px-2 py-1 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-5 flex flex-wrap gap-4 text-sm font-medium">
                <Link
                  to="/projects/via3d"
                  className="text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300 hover:underline"
                >
                  {language === 'es' ? 'Ver arquitectura' : 'View architecture'} {'->'}
                </Link>
                <a
                  href="https://via3d.puentedigital.space"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300 hover:underline"
                >
                  {language === 'es' ? 'Abrir mapa 3D' : 'Open 3D map'} {'->'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Section title={language === 'es' ? 'Todos los Proyectos' : 'All Projects'}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>

      <Section
        title={language === 'es' ? 'Ciencia de Datos & Divulgación' : 'Data Science & Teaching'}
        subtitle={
          language === 'es'
            ? 'Mini-proyectos divididos en análisis aplicados y guías interactivas de docencia'
            : 'Mini-projects split into applied analyses and interactive teaching guides'
        }
        className="border-t border-neutral-200/60 dark:border-neutral-800/60"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            to="/data-stories/countries-analysis"
            className="group rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-tranneutral-y-0.5 hover:border-teal-600/40 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
              {language === 'es' ? 'Análisis Aplicado · EDA & Estadística' : 'Applied Analysis · EDA & Statistics'}
            </p>
            <h3 className="mt-2 text-xl font-bold transition-colors group-hover:text-teal-700 dark:group-hover:text-teal-400">
              {language === 'es'
                ? 'Desigualdad global: 227 países'
                : 'Global inequality: 227 countries'}
            </h3>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">
              {language === 'es'
                ? 'Análisis exploratorio con contrastes estadísticos, mapa interactivo y notebook reproducible.'
                : 'Exploratory analysis with statistical tests, an interactive map and a reproducible notebook.'}
            </p>
            <span className="mt-4 inline-flex font-medium text-teal-700 dark:text-teal-400">
              {language === 'es' ? 'Ver análisis' : 'Open analysis'} {'->'}
            </span>
          </Link>

          <Link
            to="/data-stories/computational-statistics"
            className="group rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-tranneutral-y-0.5 hover:border-teal-600/40 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-400">
              {language === 'es' ? 'Divulgación & Docencia · Simulación' : 'Teaching & Outreach · Simulation'}
            </p>
            <h3 className="mt-2 text-xl font-bold transition-colors group-hover:text-teal-700 dark:group-hover:text-teal-400">
              {language === 'es'
                ? 'Estadística computacional en 5 clases'
                : 'Computational statistics in 5 lessons'}
            </h3>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">
              {language === 'es'
                ? 'Regresión, Bayes, Monte Carlo, cadenas de Markov y Gibbs con demos para tocar los parámetros, más un caso práctico de mantenimiento predictivo.'
                : 'Regression, Bayes, Monte Carlo, Markov chains and Gibbs with demos you can play with, plus an applied predictive-maintenance case.'}
            </p>
            <span className="mt-4 inline-flex font-medium text-teal-700 dark:text-teal-400">
              {language === 'es' ? 'Entrar a las clases' : 'Open the lessons'} {'->'}
            </span>
          </Link>
        </div>
      </Section>
    </div>
  );
}
