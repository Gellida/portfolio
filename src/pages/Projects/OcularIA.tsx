import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, GitFork, ShieldCheck } from 'lucide-react';
import Section from '../../components/Section';
import Seo from '../../components/Seo';
import { useLanguage } from '../../hooks/useLanguage';

export default function OcularIA() {
  const { language } = useLanguage();
  const isEs = language === 'es';

  const seo = isEs
    ? {
        title: 'OcularIA / VIGIA: plataforma clínica multi-tenant',
        description:
          'Caso de estudio de OcularIA / VIGIA: arquitectura multi-tenant en FastAPI, Next.js 14 y PostgreSQL 16 con parser determinista de meibografía, insights clínicos en JSONB, Modo A/B y Claude como fallback.',
      }
    : {
        title: 'OcularIA / VIGIA: multi-tenant clinical platform',
        description:
          'Case study of OcularIA / VIGIA: multi-tenant architecture in FastAPI, Next.js 14 and PostgreSQL 16 with deterministic meibography parser, JSONB clinical insights, Mode A/B and Claude fallback.',
      };

  const stack = [
    { layer: 'Backend', tech: 'Python 3.11, FastAPI, Uvicorn, SQLAlchemy 2 async, asyncpg, Alembic, Pydantic v2' },
    { layer: isEs ? 'Motor Clínico & IA' : 'Clinical Engine & AI', tech: 'keratograph_parser.py (sin IA), meibography.py, insights.py (JSONB), Claude Haiku/Sonnet (solo fallback), JWT HS256 (aud)' },
    { layer: isEs ? 'Datos & Documentos' : 'Data & Documents', tech: 'PostgreSQL 16 (schema por tenant, JSONB), pdfplumber (entrada PDF/OCT), WeasyPrint + Jinja2 (PDF integrado Modo B)' },
    { layer: 'Frontend', tech: 'Next.js 14 (App Router), React 18, TypeScript, TailwindCSS, ClinicalSummary, DomainMatrix, PriorityPlan' },
    { layer: isEs ? 'Infra & Calidad' : 'Infra & Quality', tech: 'Docker Compose, Caddy, Cloudflare Tunnel, GitHub Actions, pytest, ruff, mypy/basedpyright, Playwright E2E, Umami' },
  ];

  const demoFlow = isEs
    ? [
        'Inicio directo sin registro ni PII: la demo pública arranca en la pregunta 1 del cuestionario clínico OSDI (12 preguntas).',
        'Modo A (solo encuesta) vs Modo B (con meibografía): en la demo puedes pulsar "Cargar meibografía de ejemplo" para activar la capa clínica completa.',
        'Parser determinista (keratograph_parser.py + meibography.py): extrae NIBUT/FBUT, OPI, menisco, capa lipídica, glándulas de Meibomio, borde y enrojecimiento del PDF sin IA (Claude solo como fallback).',
        'Insights clínicos deterministas (insights.py): fenotipo, severidad subjetiva/objetiva, concordancia, confianza, matriz OD/OS, banderas rojas y plan priorizado guardados en JSONB.',
        'Portal médico de solo lectura con 4 casos semilla curados (Severo → Moderado → Leve → Normal), vista paciente (/ocularia/resultado/[id]) y PDF clínico.',
      ]
    : [
        'Direct start with no registration or PII: the public demo begins at question 1 of the 12-item OSDI clinical questionnaire.',
        'Mode A (survey only) vs Mode B (with meibography): in the demo you can click "Load sample meibography" to enable the full clinical layer.',
        'Deterministic parser (keratograph_parser.py + meibography.py): extracts NIBUT/FBUT, OPI, meniscus, lipid layer, Meibomian glands, lid margin and redness from PDF without AI (Claude as fallback only).',
        'Deterministic clinical insights (insights.py): phenotype, subjective/objective severity, concordance, confidence, OD/OS matrix, red flags and priority plan stored in JSONB.',
        'Read-only clinical portal with 4 curated seed cases (Severe → Moderate → Mild → Normal), patient view (/ocularia/resultado/[id]) and clinical PDF.',
      ];

  return (
    <div>
      <Seo
        title={seo.title}
        description={seo.description}
        path="/projects/ocularia"
        language={language}
        image="/ocularia-preview.png"
        imageAlt={seo.title}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'OcularIA / VIGIA',
          applicationCategory: 'MedicalApplication',
          operatingSystem: 'Web',
          url: 'https://ocularia.puentedigital.space',
          author: { '@type': 'Person', name: 'José Gellida', url: 'https://www.josegellida.com' },
          description: seo.description,
        }}
      />

      <header className="border-b border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400">
            {isEs ? 'En producción · Salud & IA Responsable' : 'In production · Healthcare & Responsible AI'}
          </p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            OcularIA / VIGIA
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-neutral-600 dark:text-neutral-400">
            {seo.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://ocularia.puentedigital.space"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700"
            >
              {isEs ? 'Probar demo en vivo' : 'Try live demo'}
              <ExternalLink size={16} />
            </a>
            <a
              href="https://ocularia.puentedigital.space/case-study"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800"
            >
              {isEs ? 'Case Study (ES/EN)' : 'Case Study (ES/EN)'}
              <ExternalLink size={16} />
            </a>
            <a
              href="https://github.com/Gellida/puentedigital"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800"
            >
              <GitFork size={16} />
              GitHub
            </a>
          </div>
        </div>
      </header>

      <Section
        title={isEs ? 'VIGIA vs ocularIA (Multi-tenant real)' : 'VIGIA vs ocularIA (Real multi-tenancy)'}
        subtitle={
          isEs
            ? 'Un único backend y frontend sirven producción clínica y demo pública aisladas por schema y JWT'
            : 'A single backend and frontend serve clinical production and public demo isolated by schema and JWT'
        }
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <img
              src={import.meta.env.BASE_URL + 'ocularia-preview.png'}
              alt={isEs ? 'Inicio de la demo pública ocularIA' : 'ocularIA public demo start'}
              className="aspect-[16/10] w-full object-cover object-top"
              loading="lazy"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <img
              src={import.meta.env.BASE_URL + 'ocularia-panel.png'}
              alt={isEs ? 'Panel médico con capa clínica completa en ocularIA' : 'Clinical panel with full clinical layer in ocularIA'}
              className="aspect-[16/10] w-full object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-5 text-sm text-emerald-800 dark:text-emerald-300">
          <ShieldCheck className="mt-0.5 flex-shrink-0" size={20} />
          <p>
            {isEs
              ? 'VIGIA (producción clínica) mantiene autenticación real, datos de pacientes y flujo asistencial completo. ocularIA (demo pública) opera en su propio schema PostgreSQL con is_demo, PII eliminada en servidor y escrituras bloqueadas.'
              : 'VIGIA (clinical production) keeps real authentication, patient records and the full clinical workflow. ocularIA (public demo) runs on its own PostgreSQL schema with is_demo, server-side PII stripping and blocked writes.'}
          </p>
        </div>
      </Section>

      <Section
        title={isEs ? 'Cómo funciona la demo' : 'How the demo works'}
        className="border-y border-neutral-200/60 bg-white/50 dark:border-neutral-800/60 dark:bg-neutral-900/40"
      >
        <ol className="space-y-3">
          {demoFlow.map((step, idx) => (
            <li
              key={step}
              className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-4 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
            >
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-teal-600/10 text-xs font-bold text-teal-700 dark:text-teal-400">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={isEs ? 'Stack e infraestructura' : 'Stack & infrastructure'}>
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
