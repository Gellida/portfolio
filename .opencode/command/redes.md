---
description: Genera el pack de redes sociales (imagen + textos) para un artículo o Data Story (social-repurposer).
agent: social-repurposer
---

Artículo o slug: $ARGUMENTS

Localiza el artículo en `src/content/articles/` o la Data Story en `src/pages/DataStories/` y genera `content/social-drafts/<slug>.md` con el pack completo: LinkedIn, hilo X/Threads, carrusel y copy corto, sin inventar datos.

Imagen social: reutiliza `public/social/<slug>.png` si existe; si falta o se pasa `--regen`, crea/actualiza `scripts/social/specs/<slug>.json` con `scripts/visuals/render.py` (HTML/CSS+SVG, 4:5 1080×1350, `data_file` con datos ya extraídos y `output: public/social/<slug>.png`) y ejecútalo con `.venv/bin/python`. Nunca matplotlib/Pillow para el render final.

En el texto público del pack no menciones scripts `.py`, rutas internas del repo, `.venv`, nombres de ficheros de trabajo ni reproducibilidad técnica; cita solo fuentes públicas y enlaces.
