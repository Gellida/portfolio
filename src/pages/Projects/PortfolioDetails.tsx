import { Link } from 'react-router-dom';
import Section from '../../components/Section';
import Seo from '../../components/Seo';
import { useLanguage } from '../../hooks/useLanguage';

export default function PortfolioDetails() {
  const { language } = useLanguage();

  const seo =
    language === 'es'
      ? {
          title: 'Portafolio personal',
          description:
            'Caso de estudio del portafolio web personal de José Gellida: arquitectura, tecnología, evidencias visuales y decisiones de diseño y despliegue.',
        }
      : {
          title: 'Personal web portfolio',
          description:
            'Case study of José Gellida personal web portfolio: architecture, technology stack, visual evidence, and design and deployment decisions.',
        };

  const tools =
    language === 'es'
      ? [
          'React 19 + TypeScript + Vite para una SPA tipada y ligera',
          'TailwindCSS para estilos utilitarios y diseño responsive',
          'React Router 7 para navegación multipágina y ruta 404',
          'i18n propio ES/EN con SEO dinámico por ruta',
          'Tema claro/oscuro sin flash y componentes accesibles',
          'Google Analytics (eventos) para medir la interacción con proyectos',
          'CI/CD con GitHub Actions a AWS S3 + CloudFront con OAC',
          'Políticas de seguridad y cache-control en la distribución CloudFront',
          'ESLint para reglas de calidad de código',
        ]
      : [
          'React 19 + TypeScript + Vite for a typed, lightweight SPA',
          'TailwindCSS for utility-first styles and responsive design',
          'React Router 7 for multi-page navigation and a 404 route',
          'Custom ES/EN i18n with per-route dynamic SEO',
          'Flash-free light/dark theme and accessible components',
          'Google Analytics (events) to measure project interactions',
          'CI/CD with GitHub Actions to AWS S3 + CloudFront with OAC',
          'Security and cache-control policies on the CloudFront distribution',
          'ESLint for code quality rules',
        ];

  const highlights =
    language === 'es'
      ? [
          'SPA React 19 + TypeScript con arquitectura por secciones y componentes reutilizables.',
          'i18n propio ES/EN y SEO técnico dinámico por ruta, con canonical y Open Graph.',
          'Tema claro/oscuro sin flash, ruta 404 bilingüe y componentes accesibles.',
          'CI/CD con GitHub Actions hacia AWS S3 + CloudFront con OAC.',
          '100 de rendimiento en Lighthouse sobre el build de producción.',
        ]
      : [
          'React 19 + TypeScript SPA with section-based architecture and reusable components.',
          'Custom ES/EN i18n and per-route dynamic technical SEO, with canonical and Open Graph.',
          'Flash-free light/dark theme, bilingual 404 route and accessible components.',
          'GitHub Actions CI/CD to AWS S3 + CloudFront with OAC.',
          'Lighthouse performance score of 100 on the production build.',
        ];

  const imageSlots = [
    {
      title: 'Analytics',
      hint: language === 'es' ? 'Eventos, paneles o conversiones' : 'Events, dashboards, or conversions',
      src: import.meta.env.BASE_URL + 'analytics.png',
      fit: 'contain',
      position: 'center',
    },
    {
      title: 'AWS / Deploy',
      hint: 'Architecture, S3, CloudFront, pipeline',
      src: import.meta.env.BASE_URL + 'aws.png',
      fit: 'contain',
      position: 'center',
    },
    {
      title: 'Performance (Lighthouse)',
      hint: language === 'es' ? 'Lighthouse, optimizaciones y resultados' : 'Lighthouse, optimizations, and results',
      src: import.meta.env.BASE_URL + 'web_lighthouse.png',
      fit: 'contain',
      position: 'top',
    },
  ];

  return (
    <div>
      <Seo
        title={seo.title}
        description={seo.description}
        path="/projects/portafolio-web"
        language={language}
        image="/portadaweb.png"
        imageAlt={language === 'es' ? 'Portafolio web personal de José Gellida' : 'José Gellida personal web portfolio'}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: language === 'es' ? 'Portafolio Web Personal' : 'Personal Web Portfolio',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Web',
          url: 'https://www.josegellida.com',
          author: { '@type': 'Person', name: 'José Gellida', url: 'https://www.josegellida.com' },
          description: seo.description,
        }}
      />

      <div className="relative overflow-hidden bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 py-16">
        <div className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"></div>
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{language === 'es' ? 'Portafolio Web Personal' : 'Personal Web Portfolio'}</h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-4xl">
            {language === 'es'
              ? 'Proyecto enfocado en presentar experiencia, stack tecnológico y trabajos destacados con una experiencia moderna, rápida y adaptable a diferentes dispositivos.'
              : 'Project focused on showcasing experience, technology stack, and featured work with a modern, fast, and device-adaptive experience.'}
          </p>
        </div>
      </div>


    <Section
      title={language === 'es' ? 'Herramientas utilizadas' : 'Tools used'}
      subtitle={language === 'es' ? 'Stack implementado en este proyecto' : 'Stack implemented in this project'}
    >
        <ul className="grid md:grid-cols-2 gap-4">
          {tools.map((tool) => (
            <li
              key={tool}
              className="rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 p-4 text-neutral-700 dark:text-neutral-300"
            >
              {tool}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title={language === 'es' ? 'Galería de evidencias' : 'Evidence gallery'}
        subtitle={language === 'es' ? 'Capturas reales del proyecto' : 'Real screenshots from the project'}
      >
        <div className="grid md:grid-cols-2 gap-6">
          {imageSlots.map((slot) => (
            <div
              key={slot.title}
              className="rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 min-h-52"
            >
              {slot.src ? (
                <div className="aspect-[16/9] bg-neutral-100 dark:bg-neutral-900">
                    <img
                        src={slot.src}
                        alt={slot.title}
                        loading="lazy"
                        className={[
                        'w-full h-full',
                        slot.fit === 'contain' ? 'object-contain p-2' : 'object-cover',
                        slot.position === 'top' ? 'object-top' : 'object-center'
                        ].join(' ')}
                    />
                    </div>
              ) : (
                <div className="h-full min-h-52 border-2 border-dashed border-neutral-300 dark:border-neutral-600 bg-gradient-to-br from-neutral-100 to-neutral-50 dark:from-neutral-800 dark:to-neutral-900 p-6 flex items-center justify-center text-center">
                  <div>
                    <p className="text-sm uppercase tracking-wide text-neutral-500 dark:text-neutral-400">{slot.title}</p>
                    <p className="text-lg font-semibold text-neutral-700 dark:text-neutral-200 mt-2">{language === 'es' ? 'Placeholder de imagen' : 'Image placeholder'}</p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">{slot.hint}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

  

        <Section
          title={language === 'es' ? 'Detalles concretos' : 'Concrete details'}
          subtitle={language === 'es' ? 'Decisiones y alcance del portafolio' : 'Portfolio decisions and scope'}
        >
        <div className="space-y-4">
          {highlights.map((item) => (
            <p
              key={item}
              className="rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 p-4 text-neutral-700 dark:text-neutral-300"
            >
              {item}
            </p>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/projects"
            className="inline-flex items-center px-6 py-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-medium transition-colors"
          >
            {language === 'es' ? 'Volver a proyectos' : 'Back to projects'}
          </Link>
        </div>
      </Section>
    </div>
  );
}
