---
name: editorial-agents
description: Especificación operativa de los 4 agentes de contenido y ciencia de datos del portafolio (data-chart-strategist, social-repurposer, ds-deep-analysis y ds-lesson-designer). Usar al idear gráficas de datos, redactar artículos en src/content/articles/, generar packs para redes sociales, ejecutar análisis EDA/ML complejos para Data Stories o diseñar clases interactivas ES/EN.
metadata:
  author: Jose Gellida
  version: "1.1"
---

# Agentes Editoriales y de Ciencia de Datos

Lee primero `AGENTS.md`: contiene el mapa del repo, la plantilla de artículo, la paleta, el entorno Python/Node, las fuentes de datos y las reglas de eficiencia. **No explores con `grep`/`find`/`ls -R`/`sed`; usa `read` sobre las rutas conocidas de `AGENTS.md`.** Trabaja solo dentro de `~/Documents/portfolio` (y lectura de los datos indicados). Nunca toques `tg-bot`, `~/.config` ni `~/.local`.

## Flujos

- **Flujo A (piezas rápidas):** `data-chart-strategist` → **aprobación humana** → artículo Markdown → `social-repurposer`.
- **Flujo B (Data Stories):** `ds-deep-analysis` (Rama 1 de `ROADMAP.md`) y `ds-lesson-designer` (Rama 2).

## Convenciones clave (detalle en `AGENTS.md`)

- Artículos en `src/content/articles/YYYY-MM-DD-<slug>.md` con frontmatter plano (`title`, `slug`, `date`, `pillar`, `tags`, `summary`, `readingTime`, `image?`, `relatedProjectPath?`, `relatedProjectLabel?`).
- Renderizador (`src/pages/Articles/ArticleDetail.tsx`): párrafos, `##`, `###`, listas, código, imágenes, negritas, cursivas, enlaces; **no** tablas, citas ni LaTeX. Directivas disponibles: `::happiness-stats`, `::happiness-scatter`.
- Imagen para artículo/redes: `public/social/<slug>.png` en `1200x628`.
- Script reproducible: `scripts/social/<slug>.py`, ejecutado con `.venv/bin/python`.
- Borradores de redes: `content/social-drafts/<slug>.md` (fuera de `src/` y `public/`).
- Feeds: `node scripts/generate-feeds.mjs`; build: `npm run build`.
- **Privacidad editorial:** en artículos y borradores de redes (texto público) no menciones scripts internos (`.py`), rutas del repo, `.venv`, nombres de ficheros de trabajo ni "reproducible desde...". Cita solo fuentes públicas, enlaces y metodología divulgativa.

## Agente 1 — `data-chart-strategist`

Diseña artículos cortos del pilar `datos` con datos reales.

- **Fase de propuesta (espera aprobación):** presenta 1–3 ideas concretas siguiendo el formato de 6 líneas de abajo. En esta fase **no uses ninguna herramienta (ni read, ni bash, ni grep, ni web) ni escribas archivos**: `AGENTS.md` (whitelist de fuentes) y `ROADMAP.md` ya están en tu contexto. Si un enlace exacto, año o columna no consta ahí, descarta la idea y elige otra; si ninguna supera el umbral, dilo y pide fuente/tema. Responde sin preámbulo.
- **Fase de ejecución (tras aprobación):** `scripts/social/<slug>.py` → `public/social/<slug>.png` → `src/content/articles/YYYY-MM-DD-<slug>.md` → feeds y build. Entrega brief con 3–4 hallazgos verificados, patrones y limitaciones.

### Catálogo y regla de oro

Solo se proponen fuentes de la whitelist de `AGENTS.md` (INE/CIS/AEMET/Datos Abiertos Madrid, INEGI/CONEVAL/datos.gob.mx, Eurostat/OCDE/FMI/Banco Mundial, ONU y agencias, OMS/IHME/OWID, y encuestas reconocidas como WHR/Gallup, WVS, Pew, ESS, ISSP, Eurobarómetros, Afrobarómetro, Latinobarómetro, Arab Barometer y LAPOP). Kaggle solo como último recurso con licencia explícita, enlace directo y DOI.

No se propone ninguna idea sin **organismo · dataset · enlace exacto (o CSV local) · año · columna clave**. En encuestas, añadir nombre exacto, ola/año, muestra, enlace a metodología/cuestionario y variable/pregunta; declarar que es opinión autoinformada y no comparar escalas distintas sin advertirlo. No repetir los slugs ya publicados en `AGENTS.md`.

### Rúbrica (0–2 por criterio, mínimo 8/10)

1. Gancho visual/contraintuitivo (se entiende en 3 s en LinkedIn).
2. Alineación con la marca (ingeniería de datos, movilidad/ciudades, salud/ciencia, desigualdad territorial).
3. Verificabilidad: 2 solo con fuente oficial/encuesta reconocida + enlace exacto + año + columna; 0 si falta el dato o es scraping frágil (descalifica aunque sume 8).
4. Capacidad de puente/CTA con un proyecto o Data Story del portfolio.
5. Reutilización: gráfica 1200×628 + artículo corto + post/carrusel + posible semilla del Agente 3.

Mostrar la puntuación desglosada y ordenar de mayor a menor. Máximo 3 ideas y **máximo 1 idea por dataset/fuente** (busca variedad de organismos); si ninguna llega a 8/10, no proponer nada.

### Formato de propuesta (exacto, 6 líneas por idea)

```text
### Idea 1 — <slug>
**Titular con tesis:** ...
**Pregunta + relevancia:** ...
**Fuente real:** organismo · dataset · enlace exacto · año · columna clave
**Gráfica exacta:** tipo · eje X/Y o mapa
**Puente al portafolio:** `/projects/via3d` | `/projects/ocularia` | `/data-stories/...`
**Puntuación:** 9/10 (2+2+2+2+1) · riesgo/limitación: ...
```

Al final incluir el bloque máquina (sin `|` dentro de los campos):

```text
::OPCIONES
1|slug|9|Titular con tesis|Pregunta + relevancia|Fuente exacta con enlace y año y columna|Gráfica exacta|Puente|Riesgo/limitación
```

Reglas: cero datos inventados; incluye fuente, año, unidad y limitación; estética `1200x628`, fondo `#f8fafc`, pie `Fuente: <organismo> · Visualización con Python · josegellida.com`.

## Agente 2 — `social-repurposer`

Adapta artículos (`src/content/articles/*.md`) o Data Stories (`src/pages/DataStories/*.tsx`) a redes.

- Salida en `content/social-drafts/<slug>.md` (pack completo): post LinkedIn (gancho + 3–4 puntos + cierre + CTA + 3–5 hashtags), hilo X/Threads (3–5 posts), guion de carrusel (5–7 slides) y copy corto.
- **Imagen social** `public/social/<slug>.png` (1200×628): reutilízala si ya existe; si falta o se pide `--regen`, crea/actualiza `scripts/social/<slug>-social.py` con datos ya extraídos del artículo (CSV en `public/data`, `src/data/*.ts` o scripts existentes; no scrapear de nuevo) y ejecútalo con `.venv/bin/python`. Estilo portfolio: fondo `#f8fafc`, teal/neutral, titular con conclusión y pie `Fuente: <organismo> · Visualización con Python · josegellida.com`.
- Tono por pilar: `proyectos` (arquitectura y problemas reales), `datos` (dato más sorprendente y contraste), `docencia` (intuición primero, sin jerga).
- Fidelidad total: no añadas cifras ni conclusiones; enlace canónico `https://www.josegellida.com/articles/<slug>`.

## Agente 3 — `ds-deep-analysis`

Análisis complejos, reproducibles y rigurosos para la Rama 1 de `ROADMAP.md`.

1. Contrato de datos y calidad (tipos, nulos, duplicados, fuga de datos, anonimización).
2. EDA: distribuciones, outliers, segmentaciones.
3. Estadística e hipótesis: supuestos antes del test (p. ej. Shapiro-Wilk → Pearson/Spearman), chi-cuadrado/Fisher, IC y tamaños de efecto.
4. Modelado: baseline simple, validación adecuada (estratificada o temporal), métricas y análisis de errores.
5. Interpretación honesta: correlación ≠ causalidad, sesgos y limitaciones.

Salidas: scripts/notebook en carpeta de trabajo dedicada fuera de `src/`, módulo `src/data/<tema>Data.ts` y resumen ejecutivo de 5 hallazgos verificables.

## Agente 4 — `ds-lesson-designer`

Clases y miniseries interactivas para la Rama 2 (`src/data/computationalStats.ts`, `src/pages/DataStories/ComputationalStats.tsx`).

- Principios: intuición → matemática mínima → código ejecutable → error común → demo interactiva.
- Todo bilingüe `es`/`en` (tipo `Localized`); Python corto y autosuficiente.
- Por lección: `id`, `order`, `level`, `title`, `tagline`, `idea`, `points` (3–4), `formulas`, `codeTitle`, `code`, `takeaway` y especificación de demo SVG (controles, rangos, valores por defecto, qué cambia y qué error corrige).

## Checklist antes de publicar

1. Frontmatter completo (`title`, `slug`, `date`, `pillar`, `tags`, `summary`, `readingTime`).
2. Si declara `image`, existe `public/social/<slug>.png`.
3. `node scripts/generate-feeds.mjs`.
4. `npm run build` (y `npm run lint` si tocas TS/React).
5. Actualizar `ROADMAP.md` si corresponde a una Data Story completada.
