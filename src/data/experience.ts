import type { Localized } from './profile';

export interface ExperienceEntry {
  id: string;
  role: Localized;
  company: string;
  companyNote?: Localized;
  location: Localized;
  /** Formato YYYY-MM */
  start: string;
  /** Formato YYYY-MM. null = puesto actual */
  end: string | null;
  type: 'full-time' | 'freelance';
  summary: Localized;
  bullets: { es: string[]; en: string[] };
  stack: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: 'ocularia',
    role: {
      es: 'Ingeniero de Soluciones Full-Stack (Independiente)',
      en: 'Full-Stack Solutions Engineer (Independent)',
    },
    company: 'OcularIA / VIGIA',
    location: { es: 'Madrid, España (Remoto)', en: 'Madrid, Spain (Remote)' },
    start: '2025-11',
    end: null,
    type: 'freelance',
    summary: {
      es: 'Plataforma clínica multi-tenant en producción para pre-diagnóstico oftalmológico y triaje de ojo seco.',
      en: 'Production multi-tenant clinical platform for ophthalmic pre-diagnosis and dry-eye triage.',
    },
    bullets: {
      es: [
        'Diseñé e implementé una arquitectura multi-tenant en producción (FastAPI, Next.js 14, PostgreSQL 16) que sirve a VIGIA (clínica) y ocularIA (demo pública sin PII) aislados por subdominio, schema de base de datos y claim aud en JWT.',
        'Construí un motor determinista de scoring clínico OSDI (0–100), triaje por reglas y un pipeline de extracción de PDFs complejos y topografías OCT (pdfplumber) más generación de informes (WeasyPrint + Jinja2).',
        'Integré Anthropic Claude (routing Haiku/Sonnet con JSON tool-use) siempre respaldado por fallback determinista y cobertura completa de tests en la lógica clínica.',
        'Gestiono el ciclo de vida completo: CI/CD en GitHub Actions (pytest, ruff, mypy, Playwright E2E) y despliegue con Docker Compose, Caddy y Cloudflare Tunnel.',
      ],
      en: [
        'Designed and built a production multi-tenant architecture (FastAPI, Next.js 14, PostgreSQL 16) serving VIGIA (clinical) and ocularIA (PII-free public demo) isolated by subdomain, database schema and JWT aud claim.',
        'Built a deterministic OSDI clinical scoring engine (0–100), rule-based triage and a document pipeline parsing complex PDFs and OCT topographies (pdfplumber) plus PDF reporting (WeasyPrint + Jinja2).',
        'Integrated Anthropic Claude (Haiku/Sonnet routing with JSON tool-use) backed by deterministic fallbacks and full test coverage on clinical logic.',
        'Own the full lifecycle: GitHub Actions CI/CD (pytest, ruff, mypy, Playwright E2E) and deployment with Docker Compose, Caddy and Cloudflare Tunnel.',
      ],
    },
    stack: ['FastAPI', 'Next.js 14', 'PostgreSQL 16', 'Claude', 'Docker Compose', 'Caddy', 'Cloudflare Tunnel'],
  },
  {
    id: 'bbva',
    role: {
      es: 'Especialista Digital / Soporte Técnico (L2/L3)',
      en: 'Digital Specialist / Technical Support (L2/L3)',
    },
    company: 'BBVA en España',
    companyNote: {
      es: 'vía Abai Group',
      en: 'via Abai Group',
    },
    location: { es: 'Madrid, España', en: 'Madrid, Spain' },
    start: '2025-03',
    end: '2026-11',
    type: 'full-time',
    summary: {
      es: 'Análisis operativo y resolución de incidencias críticas en los canales digitales de BBVA.',
      en: 'Operational analysis and critical incident resolution across BBVA digital channels.',
    },
    bullets: {
      es: [
        'Análisis y diagnóstico de incidencias críticas en aplicaciones móviles y plataformas web, utilizando datos para priorizar resoluciones y mejorar la eficiencia operativa del canal digital.',
        'Análisis, clasificación y priorización de mensajes recibidos en el buzón de atención.',
        'Colaboración en el diseño de flujos de trabajo automatizados que reducen tiempos de respuesta en la gestión de reclamaciones y sugerencias.',
        'Testeo y validación de sistemas de automatización con IA para optimizar la gestión de incidencias en entornos bancarios de gran escala.',
      ],
      en: [
        'Analysis and diagnosis of critical incidents across mobile apps and web platforms, using data to prioritise resolutions and improve digital channel efficiency.',
        'Analysis, classification and prioritisation of messages received in the support inbox.',
        'Helped design automated workflows that reduce response times for complaints and suggestions.',
        'Tested and validated AI automation systems to optimise incident management in large-scale banking environments.',
      ],
    },
    stack: ['SQL', 'L2/L3', 'SLAs', 'Root cause analysis'],
  },
  {
    id: 'contpaqi',
    role: {
      es: 'Desarrollador Java (Backend)',
      en: 'Java Developer (Backend)',
    },
    company: 'CONTPAQi',
    location: { es: 'México', en: 'Mexico' },
    start: '2024-02',
    end: '2024-11',
    type: 'full-time',
    summary: {
      es: 'Servicios backend, microservicios y facturación para sistemas de alta disponibilidad.',
      en: 'Backend services, microservices and billing for high-availability systems.',
    },
    bullets: {
      es: [
        'Desarrollo de servicios backend robustos con Java y Spring Boot para sistemas de alta disponibilidad y gestión de microservicios.',
        'Mantenimiento de infraestructuras críticas y optimización de bases de datos relacionales y NoSQL para entornos de retail y ERP.',
        'Desarrollo de una aplicación web de facturación integrada en el ecosistema CONTPAQi (Angular) y nuevas implementaciones gráficas para punto de venta Android (Java).',
      ],
      en: [
        'Built robust backend services with Java and Spring Boot for high-availability systems and microservice management.',
        'Maintained critical infrastructure and optimised relational and NoSQL databases for retail and ERP environments.',
        'Built a billing web application integrated with the CONTPAQi ecosystem (Angular) and added graphical features to an Android point-of-sale app (Java).',
      ],
    },
    stack: ['Java', 'Spring Boot', 'SQL', 'Microservices', 'Angular', 'Android'],
  },
  {
    id: 'mwconsultores',
    role: {
      es: 'Desarrollador Full-Stack',
      en: 'Full-Stack Developer',
    },
    company: 'MW Consultores de México',
    location: { es: 'México', en: 'Mexico' },
    start: '2023-08',
    end: '2023-12',
    type: 'full-time',
    summary: {
      es: 'Desarrollo integral de un sistema ERP para la gestión de servicios de seguridad.',
      en: 'End-to-end development of an ERP system for security services management.',
    },
    bullets: {
      es: [
        'Desarrollo integral (full-stack) de un ERP para la gestión de servicios de seguridad con backend Node.js, React y PostgreSQL.',
        'Atención y soporte directo a usuarios finales durante la adopción del ERP: resolución de incidencias, documentación de procesos y capacitación.',
        'Mejoras continuas basadas en el feedback de clientes, elevando la estabilidad, usabilidad y satisfacción general del sistema.',
      ],
      en: [
        'End-to-end (full-stack) development of an ERP for security services with a Node.js backend, React and PostgreSQL.',
        'Direct support to end users during ERP adoption: incident resolution, process documentation and training.',
        'Continuous improvements based on customer feedback, increasing system stability, usability and overall satisfaction.',
      ],
    },
    stack: ['Node.js', 'React', 'PostgreSQL'],
  },
];

const MONTHS: Record<'es' | 'en', string[]> = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export function formatMonth(value: string, language: 'es' | 'en'): string {
  const [year, month] = value.split('-').map(Number);
  return `${MONTHS[language][month - 1]} ${year}`;
}

export function formatPeriod(entry: ExperienceEntry, language: 'es' | 'en'): string {
  const end = entry.end
    ? formatMonth(entry.end, language)
    : language === 'es'
      ? 'Actual'
      : 'Present';
  return `${formatMonth(entry.start, language)} – ${end}`;
}

export function getExperienceYears(): number {
  const starts = experience.map((entry) => {
    const [year, month] = entry.start.split('-').map(Number);
    return new Date(year, month - 1, 1).getTime();
  });
  const earliest = new Date(Math.min(...starts));
  const years = (Date.now() - earliest.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  return Math.max(1, Math.floor(years));
}
