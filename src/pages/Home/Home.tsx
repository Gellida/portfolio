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
      <section className="relative bg-neutral-50 dark:bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 md:pt-28 md:pb-24 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-3/5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
              Madrid, España · {t('home.hero.available')}
            </p>

            <h1 className="text-[clamp(2rem,4vw,3.6rem)] font-display font-bold leading-[1.08] tracking-tight text-neutral-900 dark:text-neutral-50">
              {t('home.hero.title.start')} {t('home.hero.title.data')} {t('home.hero.title.middle')} {t('home.hero.title.solutions')}.
            </h1>

            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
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
                className="px-8 py-3 rounded-lg bg-white hover:bg-neutral-100 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-700 font-medium transition-colors flex items-center justify-center"
              >
                {t('home.hero.contact')}
              </Link>
            </div>

            <div className="flex space-x-5 pt-2 animate-fade-in-up fade-delay-460">
              <a
                href="https://github.com/gellida"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <GitFork size={24} />
              </a>
              <a
                href="https://linkedin.com/in/jose-gellida"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Link2 size={24} />
              </a>
              <a
                href="mailto:gellida.dev@gmail.com"
                className="text-neutral-500 hover:text-emerald-600 dark:text-neutral-400 dark:hover:text-emerald-400 transition-colors"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="hidden md:flex md:w-2/5 justify-end relative animate-fade-in-up fade-delay-180">
            <div className="w-full max-w-sm rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm p-6 shadow-lg space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-3">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                  {language === 'es' ? 'Sistemas en producción' : 'Systems in production'}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>

              <Link
                to="/projects/ocularia"
                className="block rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/60 p-4 transition-colors hover:border-teal-600/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-neutral-900 dark:text-white">OcularIA / VIGIA</span>
                  <span className="text-xs font-medium text-teal-700 dark:text-teal-400">FastAPI · Next.js</span>
                </div>
                <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                  {language === 'es'
                    ? 'Plataforma clínica multi-tenant con scoring OSDI, triaje y fallback determinista.'
                    : 'Multi-tenant clinical platform with OSDI scoring, triage and deterministic fallback.'}
                </p>
              </Link>

              <Link
                to="/projects/via3d"
                className="block rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/60 p-4 transition-colors hover:border-teal-600/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-neutral-900 dark:text-white">Via3D Madrid</span>
                  <span className="text-xs font-medium text-sky-700 dark:text-sky-400">Three.js · GTFS-RT</span>
                </div>
                <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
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
      <section className="py-20 bg-white dark:bg-neutral-900/50 border-y border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <div className="relative w-full max-w-md mx-auto aspect-square rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700">
                <div className="w-full h-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                  <span className="text-neutral-500 dark:text-neutral-500 flex flex-col items-center"> 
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
              <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed">
                {t('home.about.description')}
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-neutral-200 dark:border-neutral-800 pt-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                    {t('home.about.metric1Label')}
                  </p>
                  <p className="mt-1 text-3xl font-display font-bold text-neutral-900 dark:text-neutral-50">
                    {experienceYears}+
                  </p>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{t('home.about.experience')}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                    {t('home.about.metric2Label')}
                  </p>
                  <p className="mt-1 text-3xl font-display font-bold text-neutral-900 dark:text-neutral-50">
                    {experience.length}
                  </p>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{t('home.about.roles')}</p>
                </div>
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
        <p className="text-lg mb-8 text-neutral-600 dark:text-neutral-400">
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
          <p className="text-neutral-600 dark:text-neutral-400">{t('home.projects.description')}</p>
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
        <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('home.cta.title')}</h2>
        <p className="text-neutral-600 dark:text-neutral-400 text-lg mb-10">
          {t('home.cta.description')}
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center px-8 py-4 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-medium text-lg transition-transform hover:-tranneutral-y-1 shadow-lg shadow-teal-500/20"
        >
          {t('home.cta.button')}
        </Link>
      </section>
    </div>
  );
}
