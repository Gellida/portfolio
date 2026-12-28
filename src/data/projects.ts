export interface Project {
  id: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  technologies: string[];
  image?: string;
  link?: string;
  github?: string;
  detailsPath?: string;
  /** One-line, measurable outcome shown on the card. */
  highlight?: string;
  highlightEn?: string;
  role?: string;
  roleEn?: string;
  period?: string;
  periodEn?: string;
}

export const projects: Project[] = [
  {
    id: 'ocularia',
    title: 'OcularIA / VIGIA: plataforma clínica multi-tenant',
    titleEn: 'OcularIA / VIGIA: multi-tenant clinical platform',
    description:
      'Plataforma en producción para clínicas oftalmológicas (VIGIA) y demo pública aislada sin PII (ocularIA). Un backend FastAPI sirve proyectos aislados por subdominio, schema de PostgreSQL y claim aud en JWT, con scoring OSDI determinista, triaje por reglas, extracción de PDFs/OCT y análisis con Claude.',
    descriptionEn:
      'Production platform for ophthalmology clinics (VIGIA) and an isolated PII-free public demo (ocularIA). One FastAPI backend serves projects isolated by subdomain, PostgreSQL schema and JWT aud claim, with deterministic OSDI scoring, rule-based triage, PDF/OCT extraction and Claude analysis.',
    technologies: ['FastAPI', 'Next.js 14', 'PostgreSQL 16', 'Claude', 'Docker Compose', 'Caddy'],
    image: 'ocularia-preview.webp',
    link: 'https://ocularia.puentedigital.space',
    github: 'https://github.com/Gellida/puentedigital',
    detailsPath: '/projects/ocularia',
    highlight: '100% cobertura en lógica clínica · multi-tenant por schema',
    highlightEn: '100% clinical logic coverage · schema-level multi-tenancy',
    role: 'Arquitectura y desarrollo',
    roleEn: 'Architecture & development',
    period: 'nov 2025 – Actual',
    periodEn: 'Nov 2025 – Present',
  },
  {
    id: 'via3d',
    title: 'Via3D: Cercanías Madrid en 3D en tiempo real',
    titleEn: 'Via3D: Madrid Commuter Rail in real-time 3D',
    description:
      'Aplicación full-stack en producción que visualiza ~100 trenes de Cercanías Madrid en 3D sobre 12 líneas y 95 estaciones usando datos abiertos GTFS y GTFS-Realtime de Renfe. Incluye panel de estación, retrasos, incidencias, simulador horario y modo claro/oscuro.',
    descriptionEn:
      'Production full-stack application visualising ~100 Cercanías Madrid trains in 3D across 12 lines and 95 stations using Renfe GTFS and GTFS-Realtime open data. Includes station panel, delays, incidents, schedule simulator and light/dark mode.',
    technologies: ['Python', 'SQLite', 'TypeScript', 'Three.js', 'MapLibre GL', 'Docker'],
    image: 'via3d-preview.webp',
    link: 'https://via3d.puentedigital.space',
    github: 'https://github.com/Gellida/vias',
    detailsPath: '/projects/via3d',
    highlight: '~155 tests (pytest + Vitest) · ~100 trenes en vivo',
    highlightEn: '~155 tests (pytest + Vitest) · ~100 live trains',
    role: 'Diseño y desarrollo',
    roleEn: 'Design & development',
    period: '2026',
    periodEn: '2026',
  },
  {
    id: 'portfolio',
    title: 'Portafolio Web Personal',
    titleEn: 'Personal Web Portfolio',
    description:
      'SPA con arquitectura por capas, i18n propio ES/EN, tema claro/oscuro sin flash, SEO técnico dinámico, analytics y CI/CD con GitHub Actions a AWS S3 + CloudFront con OAC.',
    descriptionEn:
      'SPA with layered architecture, custom ES/EN i18n, flash-free light/dark theme, dynamic technical SEO, analytics and GitHub Actions CI/CD to AWS S3 + CloudFront with OAC.',
    technologies: ['React 19', 'TypeScript', 'Vite', 'TailwindCSS', 'AWS S3', 'CloudFront (OAC)'],
    image: 'analytics.webp',
    link: 'https://www.josegellida.com',
    detailsPath: '/projects/portafolio-web',
    highlight: '100 Lighthouse · 157 kB gzip',
    highlightEn: '100 Lighthouse · 157 kB gzip',
    role: 'Diseño y desarrollo',
    roleEn: 'Design & development',
    period: '2025 – 2026',
    periodEn: '2025 – 2026',
  },
  {
    id: 'eda',
    title: 'EDA: Análisis de Desigualdad Global',
    titleEn: 'EDA: Global Inequality Analysis',
    description:
      'Data Story interactiva sobre 227 países y territorios (dataset Countries of the World · US Census Bureau / CIA World Factbook) con análisis exploratorio, contrastes estadísticos (Shapiro-Wilk, chi-cuadrado, Pearson) y notebook reproducible.',
    descriptionEn:
      'Interactive data story across 227 countries and territories (Countries of the World dataset · US Census Bureau / CIA World Factbook) with exploratory analysis, statistical tests (Shapiro-Wilk, chi-square, Pearson) and a reproducible notebook.',
    technologies: ['Python', 'Pandas', 'SciPy', 'React', 'Canvas API'],
    detailsPath: '/data-stories/countries-analysis',
    highlight: '227 países y territorios · 3 familias de contrastes',
    highlightEn: '227 countries & territories · 3 statistical test families',
    role: 'Análisis y visualización',
    roleEn: 'Analysis & visualisation',
    period: '2026',
    periodEn: '2026',
  },
];
