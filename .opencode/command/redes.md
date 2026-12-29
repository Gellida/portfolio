---
description: Genera el pack de redes sociales (imagen + textos) para un artículo o Data Story (social-repurposer).
agent: social-repurposer
---

Artículo o slug: $ARGUMENTS

Localiza el artículo en `src/content/articles/` o la Data Story en `src/pages/DataStories/` y genera `content/social-drafts/<slug>.md` con el pack completo: LinkedIn, hilo X/Threads, carrusel y copy corto, sin inventar datos.

Imagen social: reutiliza `public/social/<slug>.png` si existe; si falta o se pasa `--regen`, crea/actualiza `scripts/social/<slug>-social.py` usando los datos ya extraídos y ejecútalo con `.venv/bin/python` para producir `public/social/<slug>.png` (1200x628, estilo portfolio).

En el texto público del pack no menciones scripts `.py`, rutas internas del repo, `.venv`, nombres de ficheros de trabajo ni reproducibilidad técnica; cita solo fuentes públicas y enlaces.
