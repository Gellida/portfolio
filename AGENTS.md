# AGENTS.md — Portfolio (josegellida.com)

Contexto rápido para agentes de contenido y ciencia de datos. **No explores el repo con `grep`, `find` ni `ls`**: usa las rutas exactas de este documento y lee solo lo necesario.

## Mapa del repositorio

- `src/content/articles/YYYY-MM-DD-<slug>.md` — artículos rápidos (frontmatter plano, ver plantilla abajo).
- `src/data/` — datos estáticos y contenido: `articles.ts` (loader de artículos), `computationalStats.ts`, `countriesAnalysisData.ts`, `happinessGdp.ts`.
- `src/pages/Articles/ArticleDetail.tsx` — renderizador Markdown (párrafos, `##`, `###`, listas, código, imágenes, negritas, cursivas, enlaces y directivas `::happiness-stats`, `::happiness-scatter`).
- `scripts/generate-feeds.mjs` — genera `public/sitemap.xml` y `public/rss.xml`; avisa si falta la imagen del frontmatter.
- `scripts/social/` — scripts Python reproducibles de gráficas. Ejemplos: `mexico_rezago_social.py` y `retrasos-cercanias-madrid.py` (lee SQLite de Via3D).
- `public/social/<slug>.png` — imagen 4:5 (1080×1350) para artículo, OG y redes (debe existir si se declara en el frontmatter). Se genera siempre con plantillas HTML/CSS+SVG y navegador headless (`scripts/visuals/render.py`), nunca con matplotlib/Pillow para el render final.
- `public/data/` — CSV descargables (ej. `felicidad-pib-ppa-2024.csv`).
- `content/social-drafts/<slug>.md` — borradores de redes (no se publican en `dist/`); los crea `social-repurposer` con LinkedIn, X/Threads, carrusel y copy corto.
- `scripts/social/<slug>-social.py` — script opcional para generar/regenerar la imagen social de `/redes` con datos ya extraídos (salida `public/social/<slug>.png`).
- **Capa 2 (visuales solo Telegram):** `~/Drive/fotos` (referencias privadas, no copiar ni publicar), `content/inspiration/<id>.json` + `index.json` (patrón y estado: pendiente/analizada/ejecutada/archivada), `content/idea-backlog/<ref_id>.md` (ideas archivadas para futuros artículos/análisis), `content/visuals/<slug>/` (spec, PNGs, meta, caption; privado, nunca en `public/`), `scripts/visuals/render.py` (plantillas HTML/CSS+SVG → PNG con Chromium), `scripts/data/` (fetchers/caché de datos reales), plantillas disponibles: `map_labels`, `ranking_grid`. Usa `.venv/bin/python`. Sin logos, marcas ni fotos de terceros: solo banderas/iconos abiertos y tipografía.
- **Clasificación editorial de referencias:** `solo_visual` (solo pieza visual), `articulo_corto` (candidata a `/articulo`), `analisis_profundo` (candidata a `/analisis`/Data Story) o `archivo_idea` (guardar en `content/idea-backlog/` para retomar; no ejecutar aún).
- `ROADMAP.md` — ideas planificadas de Análisis Aplicado y Divulgación/Docencia.
- `.agents/skills/editorial-agents/SKILL.md` — especificación de los 4 agentes (léela solo si necesitas detalle de un agente).
- `.opencode/agent/*.md` y `.opencode/command/*.md` — definiciones de agentes y comandos.

## Plantilla de artículo

```yaml
---
title: "Título concreto"
slug: "slug-en-kebab-case"
date: "YYYY-MM-DD"
pillar: "datos" # proyectos | datos | docencia
tags: "Tag 1, Tag 2, Tag 3"
summary: "Resumen de 1–2 frases para listado, SEO y RSS."
readingTime: "3 min"
image: "/social/<slug>.png"
relatedProjectPath: "/data-stories/countries-analysis"
relatedProjectLabel: "Texto del CTA"
---
```

## Estilo visual del portfolio

- Paleta: `teal` (primario: `teal-600`, texto `teal-700`, dark `teal-400`) y `neutral`/grises; acentos puntuales `emerald`, `sky`, `orange`.
- Tipografía: fuente sans del sistema/Tailwind; títulos `font-bold text-neutral-900 dark:text-white`; cuerpo `text-neutral-700 dark:text-neutral-300`.
- Siempre soportar **modo claro y oscuro** con clases `dark:`.
- Encabezados de artículo: `##` (sección) y `###` (subsección). Listas con `- ` o `1. `. Imágenes: `![alt](/ruta.png)`.
- No usar tablas Markdown, citas `>` ni LaTeX (no soportados por el renderizador).
- **Textos públicos (artículos, propuestas visibles y borradores de redes):** no menciones scripts internos (`.py`), rutas del repo, `.venv`, nombres de ficheros de trabajo ni "reproducible desde…"; cita solo fuentes públicas, enlaces canónicos y datos. Esa información técnica es privada.
- Gráficas de datos: **todo render final** (artículos, redes, análisis, docencia y visuales) usa `scripts/visuals/render.py`: plantilla HTML/CSS+SVG renderizada con Chromium headless, formato 4:5 (1080×1350), temas `paper`/`ink`, sin textos solapados/cortados. Plantillas disponibles: `map_labels`, `ranking_grid`, `bar_chart`, `line_chart`, `scatter_plot`, `big_number`. Specs de artículos en `scripts/social/specs/<slug>.json` con `"output": "public/social/<slug>.png"`; specs visuales en `content/visuals/<slug>/spec.json`.
- **Datos en el spec:** usar `data_file` (CSV/JSON relativo al spec o al repo) y claves (`label_key`, `value_key`, `x_key`, `y_key`, etc.) en vez de valores hardcodeados; así `render.py` actualiza la imagen al cambiar el dato. Regenerar todo: `.venv/bin/python scripts/visuals/render.py --all`.
- Pie de fuente estándar: `Fuente: <organismo> · Visualización con Python · josegellida.com` (o la variante editorial sin `Python` si se prefiere en redes, siempre con fuente y año).

## Entorno y comandos

- Python del repo: **`.venv/bin/python`** (`pandas`, `numpy`, `pillow`, `matplotlib` para análisis exploratorio; el render final de imágenes es HTML/CSS+SVG con Chromium). No instales paquetes en `/tmp` ni con `pip install` salvo necesidad justificada.
- Render de imágenes: `.venv/bin/python scripts/visuals/render.py <spec.json>` o `--all`; salida validada con PIL (dimensiones). Nada de generar PNG finales con matplotlib/Pillow.
- Node/npm: añade al PATH si hace falta `export PATH="$HOME/.nvm/versions/node/v24.15.0/bin:$PATH"`.
- Generar feeds: `node scripts/generate-feeds.mjs`
- Comprobar: `npm run build` (y `npm run lint` si tocas TS/React). `npm run lint` tiene un error previo conocido en `src/hooks/useLanguage.tsx`.
- Servidor local: `npm run dev` en `http://localhost:5173`.

## Fuentes reales (whitelist)

Fuentes permitidas para proponer ideas. Fuera de esta lista **no se propone nada** salvo que el usuario aporte el CSV/enlace exacto. Cada idea debe citar **organismo · dataset · enlace exacto (o ruta local) · año · columna clave**; nada de scraping frágil.

- **Locales**: `public/data/felicidad-pib-ppa-2024.csv` (2024); histórico Via3D en `~/Documents/madrid-transit/data/runtime/history.sqlite` (tabla `journey_segments`: `line`, `from_stop`, `to_stop`, `duration_seconds`, `scheduled_seconds`, `delay_seconds`, `valid`; registros de 2026, ventana exacta a confirmar en la tabla al ejecutar); datos anonimizados de `~/Documents/puentedigital` (solo lectura; fixtures demo de ocularIA en `backend/app/projects/ocularia/demo_cases.py` y `questions.py` con `puntuacion_total`, `respuestas`, `meibography`; son datos sintéticos sin año de colección, no proponerlos como idea temporal salvo indicación del usuario).
- **España**: INE (`https://www.ine.es/`), CIS (`https://www.cis.es/`), AEMET OpenData (`https://opendata.aemet.es/`), Datos Abiertos Madrid (`https://datos.madrid.es/`), Banco de España (`https://www.bde.es/estadisticas/`), SEPE (`https://www.sepe.es/`), Ministerio de Sanidad (`https://www.sanidad.gob.es/estadEstudios/estadisticas/`), DGT (`https://www.dgt.es/muevete-con-seguridad/estadisticas/`).
- **México/LatAm**: INEGI (`https://www.inegi.org.mx/`), CONEVAL (`https://www.coneval.org.mx/`), datos.gob.mx (`https://datos.gob.mx/`), Banxico (`https://www.banxico.org.mx/`), CEPAL (`https://statistics.cepal.org/`).
- **Europa/OCDE/economía**: Eurostat (`https://ec.europa.eu/eurostat/data/database`), OCDE (`https://data-explorer.oecd.org/`), FMI (`https://data.imf.org/`), BIS (`https://data.bis.org/`), Banco Mundial WDI (`https://data.worldbank.org/indicator/<CODIGO>`; API `https://api.worldbank.org/v2/country/all/indicator/<CODIGO>?format=json`; ejemplos: `NY.GDP.PCAP.PP.CD` y `SP.DYN.LE00.IN`, años 2000–2024, columnas `value`, `date`, `countryiso3code`).
- **ONU y agencias**: UNdata (`https://data.un.org/`), UNDP HDR (`https://hdr.undp.org/data-center`), UNICEF (`https://data.unicef.org/`), UNFPA (`https://www.unfpa.org/data`), UNHCR (`https://www.unhcr.org/refugee-statistics/`), UNODC (`https://dataunodc.un.org/`), FAO FAOSTAT (`https://www.fao.org/faostat/`), ITU (`https://datahub.itu.int/`), UNESCO UIS (`https://uis.unesco.org/`).
- **Salud/ciencia**: OMS GHO (`https://www.who.int/data/gho`), IHME GBD (`https://www.healthdata.org/research-analysis/gbd`), Our World in Data (`https://ourworldindata.org/`), HDX/OCHA (`https://data.humdata.org/`).
- **Encuestas reconocidas**: World Happiness Report/Gallup (`https://www.worldhappiness.report/`), World Values Survey (`https://www.worldvaluessurvey.org/`), Pew Research (`https://www.pewresearch.org/`), European Social Survey (`https://www.europeansocialsurvey.org/`), ISSP (`https://issp.org/`), Eurobarómetro (`https://europa.eu/eurobarometer/`), Afrobarómetro (`https://www.afrobarometer.org/`), Latinobarómetro (`https://www.latinobarometro.org/`), Arab Barometer (`https://www.arabbarometer.org/`), LAPOP (`https://www.vanderbilt.edu/lapop/`).
- **Kaggle**: solo último recurso con licencia explícita, enlace directo y DOI; nunca si existe fuente oficial equivalente.

Reglas para encuestas: indicar nombre exacto, ola/año, tamaño de muestra, organismo y enlace a metodología/cuestionario; citar variable/pregunta exacta; declarar que es opinión autoinformada y no comparar preguntas con escalas distintas sin advertirlo.

Slugs ya publicados (no repetir): `rezago-social-mexico-geopandas`, `via3d-gtfs-realtime-en-3d`, `felicidad-y-poder-adquisitivo`, `retrasos-cercanias-madrid` (consulta `src/content/articles/` si hay nuevos).

## Reglas de alcance y eficiencia

- Trabaja **solo dentro de `~/Documents/portfolio`**. No edites `~/Documents/tg-bot`, `~/.config/opencode`, `~/.local/share/opencode` ni otros proyectos.
- No uses `grep`, `find`, `ls -R`, `git log` ni `sed` para descubrir el repo: este documento y las rutas indicadas son la fuente de verdad. Lee con `read` solo los archivos relevantes.
- No inventes datos: si falta un dataset, indícalo y pide el archivo/CSV o usa una fuente pública accesible y citable.
- Separa siempre correlación de causalidad e incluye fuente, año, unidad y limitaciones.
- Antes de escribir un artículo nuevo, revisa un ejemplo real (`src/content/articles/2026-12-22-rezago-social-mexico-geopandas.md` o `2026-12-27-felicidad-y-poder-adquisitivo.md`) solo si necesitas confirmar formato.
