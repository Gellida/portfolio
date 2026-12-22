---
title: "Mapa de rezago social en México con Python, GeoPandas y datos de INEGI"
slug: "rezago-social-mexico-geopandas"
date: "2026-12-22"
pillar: "datos"
tags: "Python, GeoPandas, Matplotlib, INEGI, Visualización de Datos"
summary: "Cómo construir un mapa coroplético editorial de 1200x628 px sobre el grado de rezago social por entidad federativa en México listo para web y redes sociales."
readingTime: "3 min"
image: "/social/rezago-social-mexico.png"
relatedProjectPath: "/data-stories/countries-analysis"
relatedProjectLabel: "Ver análisis EDA de 227 países"
---

Uno de los formatos que mejor funciona para divulgar análisis de datos en **LinkedIn** y en tu propio portafolio es el **mapa coroplético editorial**: una sola imagen `1200×628` con paleta secuencial clara, conteo por categoría y fuente citada.

## Qué muestra el mapa

Usando los datos oficiales de **Grado de Rezago Social** por entidad federativa (INEGI / CONEVAL), las 32 entidades se agrupan en 5 niveles:

- **Muy alto (4):** Chiapas, Guerrero, Oaxaca y Veracruz.
- **Alto (7):** Campeche, Hidalgo, Michoacán, Nayarit, Puebla, San Luis Potosí y Yucatán.
- **Medio (7–8):** entidades del centro y occidente.
- **Bajo / Muy bajo:** concentrados principalmente en el norte y zonas metropolitanas como Ciudad de México, Nuevo León y Jalisco.

## Cómo se genera en Python

El flujo completo cabe en un único script (`scripts/social/mexico_rezago_social.py`):

```python
gdf = gpd.read_file(GEOJSON_URL)
merged = gdf.merge(df, left_on="name", right_on="estado", how="left")
merged["color"] = merged["grado"].map(PALETTE).fillna("#e5e7eb")
```

1. **Join geográfico:** cruzamos la tabla de entidades con el GeoJSON oficial de los 32 estados.
2. **Paleta discreta de 5 tonos:** evita gradientes continuos difíciles de leer en móvil y facilita comparar categorías de un vistazo.
3. **Exportación dual:** al guardarse en `public/social/rezago-social-mexico.png`, la misma imagen sirve como `og:image` del artículo y como gráfica lista para publicar en redes.

Si quieres ver más análisis reproducibles con Python y estadística aplicada, puedes explorar la historia de datos completa o escribirme directamente.
