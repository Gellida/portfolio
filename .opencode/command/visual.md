---
description: Crea una pieza visual (Data Visual Card) desde una referencia de ~/Drive/fotos con datos reales (solo Telegram).
agent: visual-story-designer
---

Referencia o slug: $ARGUMENTS

Sigue `.agents/skills/visual-story/SKILL.md`: analiza la referencia (si es una imagen), determina su encaje editorial (`solo_visual`, `articulo_corto`, `analisis_profundo` o `archivo_idea`), guarda `content/inspiration/<ref_id>.json` con esa clasificación y, si procede, crea la nota en `content/idea-backlog/<ref_id>.md`. Si el encaje no es `archivo_idea`, propón máximo 3 ideas con datos reales de la whitelist y rúbrica ≥8/10, y termina con `::OPCIONES`. Tras aprobación, extrae datos reales, crea `content/visuals/<slug>/spec.json`, renderiza con `.venv/bin/python scripts/visuals/render.py`, escribe `meta.json`, `caption.md` y `alt.md`. Sin logos ni fotos de terceros; sin mencionar scripts o rutas internas en textos públicos.
