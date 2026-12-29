---
description: Propone y ejecuta un artículo corto de datos con gráfica reproducible (data-chart-strategist).
agent: data-chart-strategist
---

Tema o fuente: $ARGUMENTS

Si no se ha indicado tema ni fuente, propón 3 ideas concretas basándote en `ROADMAP.md` y en la whitelist de fuentes de `AGENTS.md`.

FASE DE PROPUESTA: no uses ninguna herramienta (ni read, ni bash, ni grep, ni web) ni crees o modifiques archivos; `AGENTS.md` y `ROADMAP.md` ya están en tu contexto. Presenta 1–3 ideas (máximo 3, máximo 1 por dataset/fuente y sin repetir slugs publicados) con este formato exacto de 6 líneas por idea:

```text
### Idea 1 — <slug>
**Titular con tesis:** ...
**Pregunta + relevancia:** ...
**Fuente real:** organismo · dataset · enlace exacto · año · columna clave
**Gráfica exacta:** tipo · eje X/Y o mapa
**Puente al portafolio:** `/projects/via3d` | `/projects/ocularia` | `/data-stories/...`
**Puntuación:** 9/10 (2+2+2+2+1) · riesgo/limitación: ...
```

No propongas ideas cuyo enlace exacto, año o columna no conste en `AGENTS.md`/`ROADMAP.md`; descártalas. Responde sin preámbulo. Puntúa con la rúbrica 0–2 (gancho, alineación, verificabilidad, puente, reutilización). Solo ideas ≥ 8/10; verificabilidad 0 descalifica. En encuestas incluye nombre, ola/año, muestra, metodología y pregunta exacta. Termina con:

```text
::OPCIONES
1|slug|9|Titular|Pregunta|Fuente con enlace y año y columna|Gráfica|Puente|Riesgo
```

Pide aprobación humana explícita. Cuando se apruebe una idea, ejecuta la Fase 2 completa (script en `scripts/social/`, PNG `1200x628` en `public/social/`, artículo en `src/content/articles/`, feeds y build). En el artículo público no menciones scripts `.py`, rutas internas, `.venv` ni reproducibilidad técnica; cita solo fuentes públicas.
