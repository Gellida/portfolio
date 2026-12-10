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
          'Caso de estudio de OcularIA / VIGIA: arquitectura multi-tenant en FastAPI, Next.js 14 y PostgreSQL 16 con scoring OSDI determinista, triaje por reglas, extracción PDF/OCT y Claude con fallback.',
      }
    : {
        title: 'OcularIA / VIGIA: multi-tenant clinical platform',
        description:
          'Case study of OcularIA / VIGIA: multi-tenant architecture in FastAPI, Next.js 14 and PostgreSQL 16 with deterministic OSDI scoring, rule-based triage, PDF/OCT extraction and Claude with fallback.',
      };

  const stack = [
    { layer: 'Backend', tech: 'Python 3.11, FastAPI, Uvicorn, SQLAlchemy 2 async, asyncpg, Alembic, Pydantic v2' },
    { layer: isEs ? 'IA & Seguridad' : 'AI & Security', tech: 'Anthropic Claude (routing Haiku/Sonnet, JSON tool-use, fallback determinista), JWT HS256 (claim aud), bcrypt' },
    { layer: isEs ? 'Datos & Documentos' : 'Data & Documents', tech: 'PostgreSQL 16 (schema por tenant, JSONB), pdfplumber (entrada PDF/OCT), WeasyPrint + Jinja2 (salida PDF)' },
    { layer: 'Frontend', tech: 'Next.js 14 (App Router), React 18, TypeScript, TailwindCSS, next/font' },
    { layer: isEs ? 'Infra & Calidad' : 'Infra & Quality', tech: 'Docker Compose, Caddy, Cloudflare Tunnel, GitHub Actions, pytest, ruff, mypy/basedpyright, Playwright E2E, Umami' },
  ];

  const demoFlow = isEs
    ? [
        'Inicio directo sin registro ni PII: la demo pública arranca en la pregunta 1 del cuestionario clínico OSDI (12 preguntas).',
        'Factores de riesgo opcionales (medicación, antecedentes, ambiente) para contextualizar el triaje.',
        'Cálculo determinista en backend: puntuación OSDI (0–100), banda (Normal/Leve/Moderado/Severo) y triaje por reglas que nunca rebaja la severidad.',
        'Análisis asistido por Claude con fallback determinista si la API externa falla.',
        'Panel médico de solo lectura con auto-login temporal (token role="demo" de 2 h, escrituras bloqueadas 403, rate limit por IP), documentos y PDF.',
      ]
    : [
        'Direct start with no registration or PII: the public demo begins at question 1 of the 12-item OSDI clinical questionnaire.',
        'Optional risk factors (medication, history, environment) to contextualise triage.',
        'Deterministic backend calculation: OSDI score (0–100), severity band and rule-based triage that never downgrades severity.',
        'Claude-assisted analysis with deterministic fallback if the external API fails.',
        'Read-only clinical panel with ephemeral auto-login (2h role="demo" token, 403 write-block, IP rate limit), documents and PDF export.',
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
              alt={isEs ? 'Panel médico de solo lectura en ocularIA' : 'Read-only clinical panel in ocularIA'}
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
