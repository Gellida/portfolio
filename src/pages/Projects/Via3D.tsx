import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, GitFork } from 'lucide-react';
import Section from '../../components/Section';
import Seo from '../../components/Seo';
import { useLanguage } from '../../hooks/useLanguage';

export default function Via3D() {
  const { language } = useLanguage();
  const isEs = language === 'es';

  const seo = isEs
    ? {
        title: 'Via3D: Cercanías Madrid en 3D en tiempo real',
        description:
          'Aplicación full-stack en producción que visualiza en 3D ~100 trenes de Cercanías Madrid sobre 12 líneas y 95 estaciones usando GTFS-Realtime, Python/SQLite y Three.js.',
      }
    : {
        title: 'Via3D: Madrid Commuter Rail in real-time 3D',
        description:
          'Production full-stack application visualising ~100 Cercanías Madrid trains in 3D across 12 lines and 95 stations using GTFS-Realtime, Python/SQLite and Three.js.',
      };

  const stack = isEs
    ? [
        { layer: 'Backend (Python stdlib)', tech: 'Ingesta GTFS-RT, reconciliación de posiciones, deduplicación, tracking por entity_id, detección de anomalías' },
        { layer: 'Persistencia & API', tech: 'SQLite (salidas, segmentos, histórico), API HTTP con caché, ETag y rate-limit por IP' },
        { layer: 'Frontend 3D', tech: 'TypeScript, Vite, MapLibre GL, Three.js (trenes articulados instanciados, LOD, snap-to-track, WCAG)' },
        { layer: 'Infra & Calidad', tech: 'Docker multi-stage, Docker Compose, Cloudflare Tunnel, GitHub Actions (~74 tests pytest + ~81 Vitest + tsc + build), Umami' },
      ]
    : [
        { layer: 'Backend (Python stdlib)', tech: 'GTFS-RT ingestion, noisy position reconciliation, deduplication, entity_id tracking, anomaly detection' },
        { layer: 'Storage & API', tech: 'SQLite (departures, segments, history), HTTP API with caching, ETag and IP rate-limiting' },
        { layer: '3D Frontend', tech: 'TypeScript, Vite, MapLibre GL, Three.js (instanced articulated trains, LOD, snap-to-track, WCAG)' },
        { layer: 'Infra & Quality', tech: 'Multi-stage Docker, Docker Compose, Cloudflare Tunnel, GitHub Actions (~74 pytest + ~81 Vitest + tsc + build), Umami' },
      ];

  const features = isEs
    ? [
        'Mapa 3D en tiempo real con ~100 trenes de Cercanías Madrid sobre 12 líneas y 95 estaciones usando datos abiertos GTFS y GTFS-Realtime de Renfe.',
        'Panel interactivo de estación con próximas salidas, vías asignadas, retrasos e incidencias.',
        'Simulador horario para explorar franjas del servicio y soporte completo de modo claro/oscuro.',
        'Backend sin dependencias externas pesadas (librería estándar de Python) con reconciliación de posiciones ruidosas.',
      ]
    : [
        'Real-time 3D map of ~100 Cercanías Madrid trains across 12 lines and 95 stations using Renfe GTFS and GTFS-Realtime open data.',
        'Interactive station panel showing upcoming departures, platforms, delays and service incidents.',
        'Schedule simulator to inspect service windows and full light/dark theme support.',
        'Zero-bloat Python standard-library backend with noisy position reconciliation.',
      ];

  return (
    <div>
      <Seo
        title={seo.title}
        description={seo.description}
        path="/projects/via3d"
        language={language}
        image="/via3d-preview.png"
        imageAlt={seo.title}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Via3D',
          applicationCategory: 'TravelApplication',
          operatingSystem: 'Web',
          url: 'https://via3d.puentedigital.space',
          author: { '@type': 'Person', name: 'José Gellida', url: 'https://www.josegellida.com' },
          description: seo.description,
        }}
      />

      <header className="border-b border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700 dark:text-sky-400">
            {isEs ? 'En producción · Tiempo real & 3D' : 'In production · Real-time & 3D'}
          </p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            {isEs ? 'Via3D: Cercanías Madrid en 3D' : 'Via3D: Madrid Commuter Rail in 3D'}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-neutral-600 dark:text-neutral-400">
            {seo.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://via3d.puentedigital.space"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700"
            >
              {isEs ? 'Abrir mapa 3D en vivo' : 'Open live 3D map'}
              <ExternalLink size={16} />
            </a>
            <a
              href="https://github.com/Gellida/vias"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800"
            >
              <GitFork size={16} />
              {isEs ? 'Código en GitHub' : 'Source on GitHub'}
            </a>
          </div>
        </div>
      </header>

      <Section
        title={isEs ? 'Vista en producción' : 'Production preview'}
        subtitle={isEs ? 'Capturas reales de la aplicación desplegada' : 'Real screenshots from the deployed application'}
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <img
              src={import.meta.env.BASE_URL + 'via3d-preview.png'}
              alt={isEs ? 'Vista general 3D de Via3D Madrid' : 'Via3D Madrid 3D overview'}
              className="aspect-[16/10] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <img
              src={import.meta.env.BASE_URL + 'via3d-station.png'}
              alt={isEs ? 'Panel de estación y salidas en Via3D' : 'Via3D station and departures panel'}
              className="aspect-[16/10] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </Section>

      <Section
        title={isEs ? 'Arquitectura por capas' : 'Layered architecture'}
        className="border-y border-neutral-200/60 bg-white/50 dark:border-neutral-800/60 dark:bg-neutral-900/40"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {stack.map((item) => (
            <div
              key={item.layer}
              className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <h3 className="text-base font-bold text-teal-700 dark:text-teal-400">{item.layer}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">{item.tech}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={isEs ? 'Capacidades clave' : 'Key capabilities'}>
        <ul className="space-y-3">
          {features.map((feat) => (
            <li
              key={feat}
              className="rounded-xl border border-neutral-200 bg-white p-4 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
            >
              {feat}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700"
          >
            <ArrowLeft size={16} />
            {isEs ? 'Volver a proyectos' : 'Back to projects'}
          </Link>
        </div>
      </Section>
    </div>
  );
}
