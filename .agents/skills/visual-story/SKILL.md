---
name: visual-story
description: Capa 2 de contenido visual del portfolio: analiza referencias en ~/Drive/fotos, propone ideas con datos reales de la whitelist y renderiza tarjetas visuales (map_labels, ranking_grid) solo para Telegram. Usar al crear piezas visual-first con /visual o visual-story-designer.
metadata:
  author: Jose Gellida
  version: "1.0"
---

# Capa 2 — Visual Data Cards (solo Telegram)

Lee `AGENTS.md` (mapa, whitelist, estilo y privacidad). Trabaja solo en `~/Documents/portfolio`; lectura de `~/Drive/fotos`, `~/Documents/madrid-transit` y `~/Documents/puentedigital`. **Las imágenes de `~/Drive/fotos` son inspiración privada: no las copies, publiques ni menciones como fuente.**

## Reglas de oro

- La referencia define **formato/composición**, nunca contenido, texto, marca, logos ni fotos. No copies layout exacto ni paleta literal; usa la identidad visual del portfolio (`teal`/`neutral`, temas `night` y `paper`).
- Solo datos reales de la whitelist de `AGENTS.md`: **organismo · dataset · enlace exacto · año · columna/variable**. En encuestas: ola/año, muestra, metodología y pregunta; declarar opinión autoinformada.
- Sin logos de marcas ni fotos de terceros: banderas/iconos abiertos (emoji/ISO) y tipografía.
- Los PNG y textos públicos no mencionan scripts `.py`, rutas internas, `.venv`, `content/` ni reproducibilidad técnica.
- Entrega solo por Telegram (no se publica en `public/` ni en la web).

## Fase 1 — Diagnóstico editorial + patrón visual + propuesta

1. Analiza la imagen adjunta y decide su **encaje editorial**:
   - `solo_visual`: el formato es potente, pero el dato es único/efímero; basta una pieza visual.
   - `articulo_corto`: hay contexto, varias cifras o metodología suficiente para un artículo corto de datos (además de posible visual); crear nota en `content/idea-backlog/<ref_id>.md` proponiendo tema y comando `/articulo`.
   - `analisis_profundo`: requiere dataset relacional, serie temporal o varias variables; crear nota en `content/idea-backlog/<ref_id>.md` para `/analisis` (Data Story).
   - `archivo_idea`: referencia interesante pero sin fuente/dato claro o no toca ejecutarla ahora; guardar solo en `content/idea-backlog/<ref_id>.md` para retomarla, sin proponer pieza visual.
2. Guarda `content/inspiration/<ref_id>.json` (privado) con: `id`, `source_file`, `genre` (`map_labels`, `ranking_grid`, `big_number`, `comparison_split`, `survey_callout`, `carousel` u `other`), `template` (plantilla disponible más cercana), `canvas_suggestion`, `classification` (`solo_visual`|`articulo_corto`|`analisis_profundo`|`archivo_idea`), `classification_reason`, `recommended_next`, `backlog_file` (ruta o `null`), `composition`, `encodings`, `typography`, `color_roles`, `narrative_hook`, `reusable_rules`, `do_not_copy`, `analyzed_at`.
   - Plantillas disponibles en Fase 1: `map_labels` y `ranking_grid` (4:5 1080×1350 o 1:1 1080×1080). Si la referencia pide otra, adáptala a la más cercana o indica que requiere Fase 2.
   - Cuando el encaje sea `articulo_corto`, `analisis_profundo` o `archivo_idea`, escribe `content/idea-backlog/<ref_id>.md` (privado) con: referencia, clasificación, motivo, tema/pregunta propuesta, fuente candidata de la whitelist y siguiente paso sugerido. Esa carpeta es el único lugar extra donde puedes escribir en Fase 1.
3. Si el encaje no es `archivo_idea`, propón máximo 3 ideas visuales (máximo 1 por dataset/fuente, sin repetir slugs publicados) con rúbrica 0–2 (gancho visual, alineación de marca, verificabilidad, puente, reutilización) y criterio extra “funciona en móvil sin leer”. Mínimo 8/10; verificabilidad 0 descalifica.
4. Empieza la respuesta visible con una línea de diagnóstico (sin rutas ni detalles internos innecesarios):
   `**Diagnóstico editorial:** <clasificación> · <motivo breve> · siguiente paso: ...`
5. Si hay ideas, formato exacto de 6 líneas por idea (adaptado a visual):
   - **Titular con tesis** (corto, impacto móvil).
   - **Pregunta + relevancia**.
   - **Fuente real** (organismo · dataset · enlace exacto · año · columna).
   - **Plantilla y datos exactos** (plantilla, canvas, entidades/cifras clave).
   - **Puente al portafolio**.
   - **Puntuación** desglosada + riesgo/limitación.
6. Si hay ideas, termina con `::OPCIONES` de 9 campos: `n|slug|score|titular|pregunta|fuente|plantilla y datos|puente|riesgo` (sin `|` en campos) y pide aprobación humana. Si el encaje es `archivo_idea`, no emitas `::OPCIONES`; indica que quedó archivada para retomarla como artículo/análisis. En Fase 1 no explores el repo ni uses web/grep: usa `AGENTS.md`, `ROADMAP.md` y la ficha de patrón.

## 2. Diseño editorial de alto impacto (obligatorio)

Las piezas deben parecer infografías editoriales para redes, no capturas ni tarjetas de dashboard:

- **Temas** (`theme`): `paper` (fondo claro cálido, escala divergente verde/rojo, ideal para mapas de opinión/porcentajes con leyenda y media) e `ink` (fondo casi negro, acento amarillo/violeta, gran contraste, ideal para una métrica única, rankings y datos geométricos). Elige uno según el dato, no por defecto.
- **Plantillas**: `map_labels`, `ranking_grid`, `bar_chart`, `line_chart`, `scatter_plot`, `big_number`; todas renderizan HTML/CSS+SVG con Chromium headless a 4:5 1080×1350 (o 1:1/9:16 si `canvas`). Para series/ranking/artículos cortos usa `bar_chart`, `line_chart`, `scatter_plot` o `big_number`; **nunca matplotlib/Pillow** para el PNG final.
- **Auto-actualización de datos**: en `spec.json` usa `"data_file": "data.csv"` (o JSON) y claves en `data` (`label_key`, `value_key`, `x_key`, `y_key`, `max_items`, `sort`...). El render carga el CSV/JSON en cada ejecución; si cambian los datos, `.venv/bin/python scripts/visuals/render.py <spec>` o `--all` actualiza la imagen sin tocar el diseño. Para imágenes de artículo usa `scripts/social/specs/<slug>.json` con `"output": "public/social/<slug>.png"`.
- **Jerarquía**: titular enorme con tesis (máx. 2–3 líneas), subtítulo corto con unidad/contexto, un solo mensaje principal, mucho aire, sin bordes de tarjeta innecesarios.
- **Mapas (`map_labels`)**:
  - `color_mode`: `diverging` con `center` para porcentajes/acuerdo (rojo↔verde, gris para sin dato) o `sequential` para magnitudes (violeta→amarillo en `ink`, verde en `paper`).
  - `legend`: obligatoria en `paper` (bins automáticos con unidad) y opcional en `ink`.
  - `benchmark`: `{"label":"Media UE","value":64,"display":"64 %"}` para un dato de referencia.
  - `metrics`: 1–3 cifras gigantes abajo `[{"value":"0,6 %","label":"OESTE","sub":"2,1 M hab."}]` cuando el relato sea comparar dos mitades/total.
  - `labels`: **callouts, no etiquetar todos los países**. Lista de 2–6 elementos `{"iso3":"SWE","text":"Suecia 95 %","dx":30,"dy":-10,"highlight":true}`; USA `dx/dy` para separar de solapamientos; el render ya recorta dentro del lienzo.
  - `unit`, `legend_title`, `grid` (`true` en `ink` para textura técnica; `false` en `paper` limpio).
- **Ranking (`ranking_grid`)**:
  - `theme` `ink` o `paper`; `columns` 4–5; máximo 25 filas; `metric` numérico opcional para longitud de barra (si no, se parsea `value`).
  - Cada fila: `rank`, `icon` (bandera/ISO), `label` corto, `subtitle` opcional, `value` corto; destaca 1–2 con `highlight: true`.
  - Evita párrafos o fuentes minúsculas; los valores deben leerse a tamaño móvil.
- **Control de calidad visual (siempre)**: si el modelo admite visión, abre el PNG con `read` y evalúa: se entiende en 3 s, no hay textos cortados ni etiquetas solapadas, contraste suficiente, la escala de color se entiende, no parece una captura. Corrige el `spec.json` y vuelve a renderizar (máx. 2 iteraciones). Si no puedes ver la imagen, valida dimensiones, número de etiquetas (≤6 callouts en mapa), longitudes de texto y que el PNG pese razonablemente.

## Fase 2 — Ejecución (tras aprobación)

1. Datos reales:
   - Fuente local: copia el extracto a `content/visuals/<slug>/data.csv`.
   - API: usa `scripts/data/fetch_worldbank.py` (p. ej. `--indicator CODIGO --date 2024 --out content/visuals/<slug>/data.csv`) o `scripts/data/fetch_owid.py` (p. ej. `--slug <grapher-slug> --out ...`). Usa `.venv/bin/python`.
   - Crea `content/visuals/<slug>/meta.json` con `slug`, `title`, `template`, `canvas`, `theme`, `source_name`, `source_url`, `dataset`, `year`, `key_columns`, `extracted_at`, `reference_id`, `row_count`, `limitations` y `link` (URL pública relacionada — artículo/Data Story/fuente — si existe; el historial del bot la usa).
2. Crea `content/visuals/<slug>/spec.json` para `scripts/visuals/render.py`:
   ```json
   {
     "slug": "...",
     "template": "map_labels",
     "canvas": "4:5",
     "theme": "paper",
     "eyebrow": "Datos · 2024",
     "title": "Titular con tesis",
     "subtitle": "Unidad y contexto en una línea",
     "source": "Fuente: organismo · dataset, año",
     "brand": "josegellida.com",
     "data": {
       "region": "europe",
       "color_mode": "diverging",
       "center": 50,
       "value_min": 0,
       "value_max": 100,
       "unit": "%",
       "legend_title": "% de acuerdo",
       "legend": true,
       "benchmark": {"label": "Media UE", "value": 64, "display": "64 %"},
       "rows": [
         {"iso3": "SWE", "label": "Suecia", "value": 95},
         {"iso3": "POL", "label": "Polonia", "value": 35}
       ],
       "labels": [
         {"iso3": "SWE", "text": "Suecia 95 %", "dx": 34, "dy": -10},
         {"iso3": "POL", "text": "Polonia 35 %", "dx": 36, "dy": -18}
       ],
       "metrics": [
         {"value": "64 %", "label": "media UE", "sub": "Eurobarómetro"}
       ]
     }
   }
   ```
   - `map_labels`: `region` (`world`, `latin_america`, `south_america`, `europe`, `north_america`, etc.) o `bbox` `[minLon,minLat,maxLon,maxLat]`; `rows` con `iso3`, `value` numérico, `label` opcional, `display` opcional, `highlight` opcional. Usa `labels` para solo 2–6 callouts clave (`text`, `dx`, `dy`); si no hay `labels`, se etiquetan las filas. `theme` `paper` (divergente limpio) o `ink` (oscuro/dramático).
   - `ranking_grid`: `data.columns` (2–5), `rows` con `rank`, `label`, `subtitle`, `value` (texto corto), `icon` (emoji bandera), `highlight`; opcional `metric` numérico para la barra. Máximo 25 filas; `theme` `ink` o `paper`.
3. Ejecuta `.venv/bin/python scripts/visuals/render.py content/visuals/<slug>/spec.json` → genera `slide-1.png` (o varias slides).
4. Escribe `content/visuals/<slug>/caption.md` (texto listo para publicar: gancho + 2–3 puntos + cierre + CTA + hashtags; sin scripts/rutas internas ni datos inventados) y `content/visuals/<slug>/alt.md` (opcional, texto alternativo accesible).
5. Verifica dimensions con `.venv/bin/python -c "from PIL import Image; ..."` y que el PNG no esté vacío. Responde con resumen breve y rutas.

## Validación antes de entregar

- Vista previa/inspección visual del PNG; comprueba que no hay textos cortados ni banderas rotas (si un emoji no renderiza, usa código ISO de 2–3 letras).
- Sin logos de marcas, sin fotos, sin capturas de la referencia.
- Fuente exacta y año en `source` del spec y en `meta.json`.
- Todo dentro de `content/visuals/` y `content/inspiration/`; nada en `public/`.
