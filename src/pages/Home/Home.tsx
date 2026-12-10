import { Link } from 'react-router-dom';
import { ChevronRight, GitFork, Link2, Mail } from 'lucide-react';
import Section from '../../components/Section';
import ProjectCard from '../../components/ProjectCard';
import TechCard from '../../components/TechCard'; 
import Seo from '../../components/Seo';
import { projects } from '../../data/projects';
import { technologies } from '../../data/technologies';
import { experience, getExperienceYears } from '../../data/experience';
import { useLanguage } from '../../hooks/useLanguage';

export default function Home() {
  const { language, t } = useLanguage();
  const experienceYears = getExperienceYears();

  const seo =
    language === 'es'
      ? {
          title: 'Desarrollador Full-Stack e IA aplicada',
          description:
            'Portafolio de José Gellida: desarrollador full-stack con experiencia en banca, ERP y producto sanitario. Python, FastAPI, Java, React y PostgreSQL.',
        }
      : {
          title: 'Full-Stack Developer & Applied AI',
          description:
            "José Gellida's portfolio: full-stack developer with experience in banking, ERP and healthcare. Python, FastAPI, Java, React and PostgreSQL.",
        };

  return (
    <div>
      <Seo
        title={seo.title}
        description={seo.description}
        path="/"
        language={language}
        image="/portadaweb.png"
        imageAlt={language === 'es' ? 'Vista previa del portafolio de José Gellida' : 'José Gellida portfolio preview'}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            backgroundPosition: 'center',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 via-white/30 to-transparent dark:from-slate-950/80 dark:via-slate-950/40"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 md:pt-32 md:pb-28 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-3/5 space-y-6 z-10">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-sm font-medium">
              <span className="flex w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
              {t('home.hero.available')}
            </div>

            <h1 className="text-[clamp(1.85rem,3.9vw,3.6rem)] font-display font-extrabold leading-[1.06] tracking-tight text-slate-900 dark:text-white animate-fade-in-up fade-delay-100">
              {t('home.hero.title.start')}{' '}
              <span className="text-teal-700 dark:text-teal-400">{t('home.hero.title.data')}</span>{' '}
              {t('home.hero.title.middle')}{' '}
              <span className="text-sky-700 dark:text-sky-400">{t('home.hero.title.solutions')}</span>.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl animate-fade-in-up fade-delay-220">
              {t('home.hero.description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2 animate-fade-in-up fade-delay-340">
              <Link
                to="/projects"
                className="px-8 py-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-medium transition-colors flex items-center justify-center"
              >
                {t('home.hero.viewProjects')} <ChevronRight size={18} className="ml-2" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3 rounded-lg bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-medium transition-colors flex items-center justify-center"
              >
                {t('home.hero.contact')}
              </Link>
            </div>

            <div className="flex space-x-5 pt-2 animate-fade-in-up fade-delay-460">
              <a
                href="https://github.com/gellida"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <GitFork size={24} />
              </a>
              <a
                href="https://linkedin.com/in/jose-gellida"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Link2 size={24} />
              </a>
              <a
                href="mailto:gellida.dev@gmail.com"
                className="text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="hidden md:flex md:w-2/5 justify-end relative animate-fade-in-up fade-delay-180">
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-6 shadow-lg space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  {language === 'es' ? 'Sistemas en producción' : 'Systems in production'}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>

              <Link
                to="/projects/ocularia"
                className="block rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 transition-colors hover:border-teal-600/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-slate-900 dark:text-white">OcularIA / VIGIA</span>
                  <span className="text-xs font-medium text-teal-700 dark:text-teal-400">FastAPI · Next.js</span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {language === 'es'
                    ? 'Plataforma clínica multi-tenant con scoring OSDI, triaje y fallback determinista.'
                    : 'Multi-tenant clinical platform with OSDI scoring, triage and deterministic fallback.'}
                </p>
              </Link>

              <Link
                to="/projects/via3d"
                className="block rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 transition-colors hover:border-teal-600/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-slate-900 dark:text-white">Via3D Madrid</span>
                  <span className="text-xs font-medium text-sky-700 dark:text-sky-400">Three.js · GTFS-RT</span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {language === 'es'
                    ? 'Mapa 3D en tiempo real de ~100 trenes de Cercanías sobre 12 líneas y 95 estaciones.'
                    : 'Real-time 3D map of ~100 Cercanías Madrid trains across 12 lines and 95 stations.'}
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre mí preview */}
      <section className="py-20 bg-white dark:bg-slate-800/30 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <div className="relative w-full max-w-md mx-auto aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
                <div className="w-full h-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <span className="text-slate-500 dark:text-slate-500 flex flex-col items-center"> 
                    <img
                        src={import.meta.env.BASE_URL + 'yo.JPEG'}
                        alt={t('home.about.photoAlt')}
                        className="w-full h-full object-cover object-center"
                        width={640}
                        height={640}
                        loading="lazy"
                        decoding="async"
                      />
                  </span>
                </div>
              </div>
            </div>

            <div className="md:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
                <span className="inline-block w-1.5 h-8 rounded-full bg-teal-600 dark:bg-teal-400" aria-hidden="true" />
                {t('home.about.title')}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                {t('home.about.description')}
              </p>
              <div
                className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-4 sm:p-5 overflow-hidden animate-fade-in-up fade-delay-100"
              >
                <article
                  className="relative rounded-xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 animate-fade-in-up fade-delay-220 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-2">
                    {t('home.about.metric1Label')}
                  </p>
                  <p className="text-5xl leading-none font-black text-slate-900 dark:text-white">
                    {experienceYears}<span className="text-teal-600 dark:text-teal-400">+</span>
                  </p>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{t('home.about.experience')}</p>
                </article>
                <article
                  className="relative rounded-xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 animate-fade-in-up fade-delay-320 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-2">
                    {t('home.about.metric2Label')}
                  </p>
                  <p className="text-5xl leading-none font-black text-slate-900 dark:text-white">
                    {experience.length}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{t('home.about.roles')}</p>
                </article>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300 font-medium"
              >
                {t('home.about.more')} <ChevronRight size={18} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tecnologías */}
      <Section title={t('home.tech.title')} subtitle={t('home.tech.subtitle')}>
        <p className="text-lg mb-8 text-slate-600 dark:text-slate-400">
          {t('home.tech.description.start')}
          <span className="text-teal-700 dark:text-teal-400 font-semibold">{t('home.tech.description.highlight1')}</span>
          {t('home.tech.description.middle')}
          <span className="text-sky-700 dark:text-sky-400 font-semibold">{t('home.tech.description.highlight2')}</span>
          {t('home.tech.description.end')}
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <TechCard category={t('home.tech.category.frontend')} technologies={technologies.frontend} color="cyan" />
          <TechCard category={t('home.tech.category.backend')} technologies={technologies.backend} color="gray" />
          <TechCard category={t('home.tech.category.tools')} technologies={technologies.tools} color="blue" />
          <TechCard category={t('home.tech.category.learning')} technologies={technologies.learning} color="orange" />
        </div>
      </Section>

      {/* Previsualización: Proyectos */}
      <Section title={t('home.projects.title')} subtitle={t('home.projects.subtitle')}>
        <div className="flex items-center justify-between mb-6">
          <p className="text-slate-600 dark:text-slate-400">{t('home.projects.description')}</p>
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300 font-medium"
          >
            {t('home.projects.viewAll')} <ChevronRight size={18} className="ml-1" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="sm:hidden mt-6">
          <Link
            to="/projects"
            className="inline-flex items-center text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300 font-medium"
          >
            {t('home.projects.viewAll')} <ChevronRight size={18} className="ml-1" />
          </Link>
        </div>
      </Section>

      {/* CTA */}
      <section className="py-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-500/15 text-teal-700 dark:text-teal-400 mb-6">
          <Mail size={32} />
        </div>
        <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('home.cta.title')}</h2>
        <p className="text-slate-600 dark:text-slate-400 text-lg mb-10">
          {t('home.cta.description')}
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center px-8 py-4 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-medium text-lg transition-transform hover:-translate-y-1 shadow-lg shadow-teal-500/20"
        >
          {t('home.cta.button')}
        </Link>
      </section>
    </div>
  );
}
