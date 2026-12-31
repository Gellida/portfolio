---
title: "Los mayores saltos de esperanza de vida desde 2000 no están en los países ricos"
slug: "esperanza-vida-ganancias-2000-2024"
date: "2026-12-31"
pillar: "datos"
tags: "Esperanza de vida, Salud global, África subsahariana, Banco Mundial, WDI, Datos Abiertos"
summary: "Entre 2000 y 2024, los diez países que más años ganaron de esperanza de vida son todos del África subsahariana: Malaui sumó 21,4 años y Ruanda 20,2. En los países de renta alta la mejora media fue de 4,6 años y Estados Unidos solo añadió 2,3."
readingTime: "4 min"
image: "/social/esperanza-vida-ganancias-2000-2024.png"
relatedProjectPath: "/data-stories/countries-analysis"
relatedProjectLabel: "Ver análisis EDA de 227 países"
---

Los países que más han alargado la vida de su población desde 2000 no son los más ricos. De los 217 países con datos comparables en 2000 y 2024, los diez mayores incrementos de esperanza de vida al nacer corresponden a países del África subsahariana. Malaui ganó 21,4 años (de 46,2 a 67,6), Ruanda 20,2 y Zambia 20,0. En el otro extremo, los países de renta alta promediaron una ganancia de 4,6 años y Estados Unidos solo añadió 2,3.

![Ranking de los diez países que más años de esperanza de vida ganaron entre 2000 y 2024](/social/esperanza-vida-ganancias-2000-2024.png)

## Qué muestra el gráfico

Cada barra es la diferencia en años de esperanza de vida al nacer entre 2000 y 2024 para un país. La barra destacada es Malaui, el mayor salto del periodo. Los diez primeros puestos son africanos y parten de niveles muy bajos en 2000: su media pasa de 47,8 a 66,2 años.

1. **El podio africano es amplio y no depende de un solo caso.** Malaui (+21,4 años, 46,2 → 67,6), Ruanda (+20,2; 47,8 → 68,0), Zambia (+20,0; 46,6 → 66,5) y Uganda (+18,8; 49,6 → 68,5) encabezan la lista. Les siguen Angola (+18,3), Sierra Leona (+17,1), Botsuana (+17,0), Zimbabue (+17,0), Etiopía (+16,7) y Esuatini (+16,6). Once países superaron los 15 años ganados y 36 superaron los 10.
2. **La mejora es general, pero desigual por nivel de renta.** La mediana de ganancia entre los 217 países es de 5,4 años y la media de 6,4. Agrupando según la clasificación de renta del Banco Mundial, los países de renta baja promediaron +11,9 años (25 países), los de renta media-baja +8,5 (47), los de renta media-alta +5,2 (59) y los de renta alta +4,6 (86). El orden se invierte respecto al nivel de partida: quien más tenía que recuperar, más avanzó.
3. **Los países ricos avanzan poco porque ya partían de cerca del techo.** Estados Unidos ganó 2,3 años (76,6 → 78,9), Alemania 2,9, Japón 3,0 y Francia 3,9. España sumó 4,9 años (79,0 → 83,9) y México 2,7. Entre las grandes economías emergentes, India ganó 9,5 años (62,7 → 72,2) y China 5,7 (72,3 → 78,0); Nigeria sumó 7,5 pero se queda en 54,6 años.
4. **Casi todos perdieron años en la pandemia, y aun así el balance de 24 años es positivo.** Al comparar 2019 con 2021, 182 de los 217 países registraron descensos de esperanza de vida; los más pronunciados fueron Bolivia (-6,4 años), Paraguay (-5,6) y México (-4,8). Solo dos países terminan 2024 por debajo de su nivel de 2000: Dominica (-0,4) y Cisjordania y Gaza (-1,1).

## Cómo se ha calculado

**Fuente.** Banco Mundial, Indicadores del Desarrollo Mundial (WDI), indicador `SP.DYN.LE00.IN` (esperanza de vida al nacer, total, en años), consultado en diciembre de 2026 para los años 2000–2024.

**Selección.** Se incluyen únicamente países, excluyendo agregados regionales y grupos de renta. Para el ranking se exigen observaciones en 2000 y en 2024; quedan 217 países con ambos valores. La ganancia es simplemente la diferencia entre 2024 y 2000 en años.

**Agrupación.** Los promedios por nivel de renta usan la clasificación vigente del Banco Mundial (renta baja, media-baja, media-alta y alta). El impacto de la pandemia se aproxima comparando 2019 con 2021, los dos años que capturan el choque sin confundirlo con la recuperación posterior.

## Límites y cautelas

- **Esperanza de vida de periodo, no años vividos con salud.** El indicador resume la mortalidad de un año concreto; no dice si esos años extra se viven con buena salud ni cómo se reparten dentro de cada país.
- **Medias nacionales.** Un promedio puede esconder grandes diferencias regionales, de renta o de género.
- **Correlación, no causalidad.** Que los países de renta baja hayan ganado más años no implica que la renta baja cause longevidad. Mejoras en mortalidad infantil, vacunación, nutrición, acceso a agua o tratamiento del VIH covarían y no se separan aquí.
- **Cobertura y revisiones.** El Banco Mundial revisa series históricas y las estimaciones demográficas cambian entre ediciones. La comparación 2000–2024 es sólida en dirección, pero las cifras concretas pueden variar con nuevas revisiones o con la inclusión de territorios pequeños.
- **Choques y contexto.** La pandemia de COVID-19 deja una huella clara en 2020–2021, y países como Malaui, Ruanda o Zimbabue partían de niveles muy bajos marcados por epidemias y crisis previas. El salto de 24 años mezcla recuperación, avances sanitarios y cambios demográficos.

## Fuentes y datos reutilizables

**Esperanza de vida al nacer — Banco Mundial (WDI).** *Life expectancy at birth, total (years) — SP.DYN.LE00.IN*. Años 2000–2024. [Ficha del indicador](https://data.worldbank.org/indicator/SP.DYN.LE00.IN) · [Consulta a la API](https://api.worldbank.org/v2/country/all/indicator/SP.DYN.LE00.IN?format=json&date=2000:2024)

La tabla con los 217 países (esperanza de vida en 2000 y 2024, ganancia y grupo de renta) está disponible para descarga: [descargar esperanza-vida-ganancias-2000-2024.csv](/data/esperanza-vida-ganancias-2000-2024.csv).
