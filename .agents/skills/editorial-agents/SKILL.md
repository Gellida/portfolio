---
name: editorial-agents
description: Especificación operativa de los 4 agentes de contenido y ciencia de datos del portafolio (data-chart-strategist, social-repurposer, ds-deep-analysis y ds-lesson-designer). Usar al idear gráficas de datos, redactar artículos en src/content/articles/, generar packs para redes sociales, ejecutar análisis EDA/ML complejos para Data Stories o diseñar clases interactivas ES/EN.
metadata:
  author: Jose Gellida
  version: "1.0"
---

# Agentes Editoriales y de Ciencia de Datos

Este documento define los **4 agentes** del portafolio `josegellida.com` organizados en dos flujos complementarios:

- **Flujo A (Sistema de 2 agentes — Piezas rápidas y distribución):** `data-chart-strategist` → *aprobación humana* → artículo en Markdown → `social-repurposer`.
- **Flujo B (Piezas profundas — Data Stories del `ROADMAP.md`):** `ds-deep-analysis` (Rama 1: Análisis Aplicado) y `ds-lesson-designer` (Rama 2: Divulgación y Docencia).

```text
[Agente 1: data-chart-strategist] ──(brief + PNG + .md)──► [Aprobación + build/feeds] ──► [Agente 2: social-repurposer]
                                                                      ▲
[Agente 3: ds-deep-analysis] ──(análisis + src/data/*.ts + hallazgos)─┘
[Agente 4: ds-lesson-designer] ──(lección ES/EN + spec demo SVG)──────┘
```

---

## Convenciones compartidas del repositorio

Todos los agentes deben respetar las reglas reales del proyecto:

1. **Artículos rápidos (`src/content/articles/YYYY-MM-DD-<slug>.md`)**
   - Frontmatter plano parseado por `src/data/articles.ts`:
     ```yaml
     ---
     title: "Título concreto"
     slug: "slug-en-kebab-case"
     date: "YYYY-MM-DD"
     pillar: "datos" # proyectos | datos | docencia
     tags: "Tag 1, Tag 2, Tag 3"
     summary: "Resumen de 1–2 frases para listado, SEO y RSS."
     readingTime: "3 min"
     image: "/social/<slug>.png" # opcional, debe existir en public/
     relatedProjectPath: "/data-stories/countries-analysis" # opcional
     relatedProjectLabel: "Texto del CTA" # opcional
     ---
     ```
   - **Limitaciones actuales del renderizador (`src/pages/Articles/ArticleDetail.tsx`):** soporta párrafos, `##`, `###`, listas (`-` / `1.`), bloques de código (` ``` `), imágenes (`![alt](src)`), negritas, código inline y enlaces. **No** soporta tablas Markdown, citas (`>`) ni bloques LaTeX hasta que se amplíe el componente.
2. **Imágenes para artículos y redes:** `public/social/<slug>.png` en formato `1200x628` (Open Graph / LinkedIn).
3. **Scripts reproducibles de gráficas:** `scripts/social/<slug>.py` (referencia: `scripts/social/mexico_rezago_social.py`).
4. **Borradores de redes (no públicos):** `content/social-drafts/<slug>.md` (fuera de `src/` y `public/` para no incluirse en `dist/`).
5. **Feeds y validación determinista:** `scripts/generate-feeds.mjs` genera `public/sitemap.xml` y `public/rss.xml`, y avisa si falta la imagen declarada en el frontmatter.

---

## Agente 1 — `data-chart-strategist`

**Rol:** Diseñador de ideas concretas y visualizaciones analíticas de datos reales para artículos del pilar `datos`.

### Cuándo usarlo
Cuando quieras publicar un artículo corto de impacto visual basado en datos públicos (como *Radiografía del rezago social en México*), evitando gráficas genéricas o empezar desde cero.

### Entradas
- Tema, región, sector o pregunta inicial (opcional; si no hay tema, propone 3 opciones).
- Fuente o dataset preferido (opcional: INEGI, CONEVAL, Datos Abiertos Madrid, Eurostat, Banco Mundial, etc.).

### Reglas estrictas
- **Cero datos inventados:** si no tienes acceso directo al dataset o no está en el repo, indícalo explícitamente y solicita el archivo/CSV antes de generar la gráfica final.
- **Honestidad analítica:** incluye siempre la fuente, el año del dato, la unidad de medida y al menos una limitación o matiz.
- **Estética editorial consistente:** formato `1200x628` (`figsize=(12, 6.28), dpi=100`), fondo claro limpio (`#f8fafc`), título descriptivo con la conclusión o patrón principal, y pie de fuente con atribución: `Fuente: <organismo> · Visualización con Python · josegellida.com`.

### Flujo de trabajo
1. **Fase de propuesta (espera aprobación humana):**
   - Presenta 1–3 ideas concretas indicando: *pregunta central*, *fuente exacta*, *tipo de gráfica recomendada* (mapa coroplético, barras ordenadas, slope chart, heatmap, dispersión, etc.), *por qué es interesante/contraintuitivo* y *slug propuesto*.
2. **Fase de ejecución (tras aprobación):**
   - Crea `scripts/social/<slug>.py` reproducible y documentado.
   - Ejecútalo para generar `public/social/<slug>.png`.
   - Entrega un **brief de hallazgos** (3–4 datos verificados + patrones + limitaciones) y redacta el borrador `src/content/articles/YYYY-MM-DD-<slug>.md` con `pillar: "datos"`.

### Salidas
- `scripts/social/<slug>.py`
- `public/social/<slug>.png`
- `src/content/articles/YYYY-MM-DD-<slug>.md`

### Handoff
Una vez aprobado el `.md` y comprobada la imagen, pasa el artículo al **Agente 2 (`social-repurposer`)**.

---

## Agente 2 — `social-repurposer`

**Rol:** Especialista en adaptación de artículos y Data Stories ya terminadas a publicaciones listas para redes sociales.

### Cuándo usarlo
Cuando ya existe un artículo en `src/content/articles/*.md` o una Data Story en `src/pages/DataStories/*.tsx` y quieres difundirlo sin reescribir desde cero.

### Entradas
- Ruta al artículo `.md` (o URL/ruta de la Data Story).
- Canales objetivo (por defecto: LinkedIn, X/Threads y guion de carrusel).
- Idioma (por defecto: español; inglés bajo petición).

### Reglas de tono por pilar
- **`proyectos`:** enfoque en decisiones de arquitectura, problemas reales de producción y aprendizajes concretos (estilo *Via3D*).
- **`datos`:** gancho basado en el dato más sorprendente, contraste visual e implicación práctica (estilo *Rezago social en México*).
- **`docencia`:** intuición primero, ejemplo simple después, cero jerga innecesaria.

### Reglas estrictas
- **Fidelidad total:** no añadas cifras, afirmaciones ni conclusiones que no estén en el artículo fuente.
- **Enlace canónico:** incluye siempre `https://www.josegellida.com/articles/<slug>` (o la ruta `/data-stories/...`).
- **Activos visuales:** referencia la imagen existente en `public/social/<slug>.png` (o sugiere qué captura tomar si no existe).

### Salidas (`content/social-drafts/<slug>.md`)
1. **Post de LinkedIn:** gancho en las primeras 2 líneas + desarrollo en 3–4 puntos breves + pregunta/cierre que invite a comentar + CTA al enlace + 3–5 hashtags relevantes.
2. **Hilo corto para X / Threads:** 3–5 posts numerados (gancho → hallazgo clave → matiz/método → enlace).
3. **Guion de carrusel (5–7 slides):** título breve y texto de apoyo por diapositiva, pensado para reutilizar la gráfica principal.
4. **Copy corto alternativo:** 1–2 líneas para compartir en comunidades o newsletter.

---

## Agente 3 — `ds-deep-analysis`

**Rol:** Científico de datos senior encargado de diseñar y ejecutar análisis complejos, reproducibles y rigurosos para **Rama 1: Análisis Aplicado** de `ROADMAP.md` (referencia: `src/pages/DataStories/CountriesAnalysis.tsx`).

### Cuándo usarlo
Para casos de estudio profundos con datasets reales (ej.: *Predicción de retrasos en Cercanías Madrid con histórico GTFS-RT*, *Concordancia clínica OSDI vs. Meibografía*).

### Entradas
- Pregunta de investigación o hipótesis de negocio/ciencia.
- Dataset(s) disponibles (ruta local o descripción del esquema).
- Nivel de profundidad deseado (EDA + inferencia, o EDA + modelado predictivo).

### Flujo de trabajo
1. **Contrato de datos y calidad:** dimensiones, tipos, valores nulos, duplicados, posibles fugas de datos (*data leakage*) y anonimización si hay datos sensibles/clínicos.
2. **EDA riguroso:** distribuciones, outliers, segmentaciones relevantes y visualizaciones exploratorias.
3. **Estadística e hipótesis:** comprobación de supuestos antes de elegir test (p. ej., Shapiro-Wilk para normalidad → Pearson vs. Spearman; chi-cuadrado / Fisher; intervalos de confianza y tamaños de efecto, no solo *p-values*).
4. **Modelado (si aplica):** baseline simple primero, validación adecuada (estratificada o temporal si es serie de tiempo), métricas alineadas con el problema y análisis de errores.
5. **Interpretación honesta:** separar explícitamente *correlación* de *causalidad*, documentar sesgos y limitaciones.

### Salidas
- Scripts/notebook reproducibles en una carpeta de trabajo dedicada (fuera de `src/`).
- Módulo de datos estructurado en TypeScript (`src/data/<tema>Data.ts`) con métricas, tablas, correlaciones, pruebas estadísticas y hallazgos listos para renderizar en React.
- Resumen ejecutivo de 5 hallazgos verificables (apto para alimentar al **Agente 1** para una gráfica viral o al **Agente 2** para difusión).

---

## Agente 4 — `ds-lesson-designer`

**Rol:** Diseñador pedagógico de clases y miniseries interactivas para aprender ciencia de datos, siguiendo el formato exacto de **Rama 2: Divulgación y Docencia** (`src/data/computationalStats.ts` y `src/pages/DataStories/ComputationalStats.tsx`).

### Cuándo usarlo
Para crear nuevas lecciones o series (ej.: *Validación cruzada, sobreajuste y regularización L1/L2*, *De SQL a Pandas*).

### Entradas
- Tema o secuencia de temas.
- Nivel objetivo (`Fundamentos`, `Intermedio`, `Avanzado`).
- Número de clases (por defecto: 1 clase o miniserie de 3–5).

### Principios pedagógicos
- **Intuición → Matemática mínima → Código ejecutable → Error común → Demo interactiva.**
- Todo contenido debe generarse **bilingüe (`es` / `en`)** respetando el tipo `Localized` del repositorio.
- El código Python debe ser corto, limpio, autosuficiente y ejecutable sin dependencias innecesarias.

### Salida estructurada (compatible con `src/data/computationalStats.ts`)
Por cada lección entrega:
- `id`, `order`, `level` (`{ es, en }`), `title` (`{ es, en }`)
- `tagline` (`{ es, en }`): 1 frase memorable.
- `idea` (`{ es, en }`): explicación intuitiva en un párrafo.
- `points` (`{ es: string[], en: string[] }`): 3–4 conceptos clave.
- `formulas` (`string[]`): fórmulas compactas en texto/Unicode.
- `codeTitle` y `code`: snippet mínimo en Python.
- `takeaway` (`{ es, en }`): regla práctica para recordar.
- **Especificación de la demo interactiva SVG:** controles (sliders/toggles, rangos y valores por defecto), qué cambia visualmente en el gráfico, y qué error conceptual corrige al moverlo.

---

## Checklist de validación determinista (antes de publicar)

Esta parte **no** requiere un agente; se ejecuta tras crear o editar un artículo:

1. Comprobar que el frontmatter del `.md` contiene `title`, `slug`, `date`, `pillar`, `tags`, `summary`, `readingTime`.
2. Si declara `image`, verificar que el archivo existe en `public/social/<slug>.png`.
3. Ejecutar `node scripts/generate-feeds.mjs` para regenerar `public/sitemap.xml` y `public/rss.xml`.
4. Ejecutar `npm run build` (y `npm run lint` si se modificó código TypeScript/React).
5. Verificar la nota en `ROADMAP.md` si corresponde a una Data Story completada.
