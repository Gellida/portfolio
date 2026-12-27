---
title: "Felicidad y poder adquisitivo per cápita: qué dice la evidencia"
slug: "felicidad-y-poder-adquisitivo"
date: "2026-12-27"
pillar: "datos"
tags: "Felicidad, PIB per cápita, World Happiness Report, Banco Mundial, Datos Abiertos"
summary: "143 países en un gráfico de dispersión que relaciona la felicidad del World Happiness Report 2025 con el PIB per cápita PPA del Banco Mundial (2024)."
readingTime: "5 min"
image: "/social/felicidad-poder-adquisitivo.png"
relatedProjectPath: "/data-stories/countries-analysis"
relatedProjectLabel: "Ver análisis EDA de 227 países"
---

¿Son más felices los países más ricos? Una mirada a 143 países con dos fuentes públicas y verificables: la puntuación de felicidad del *World Happiness Report 2025* y el PIB per cápita ajustado por paridad de poder adquisitivo del Banco Mundial.

::happiness-stats

## Qué muestra el gráfico

Cada punto es un país. El eje vertical recoge la evaluación media de la vida (escala 0–8) y el horizontal, la renta media por persona ajustada por paridad de poder adquisitivo (en dólares internacionales). La asociación es clara y positiva, pero el dinero está lejos de explicarlo todo.

::happiness-scatter

## Tres lecturas

1. **La relación es fuerte, pero logarítmica** — En una escala multiplicativa, cada vez más renta se asocia con incrementos menores de satisfacción. Por eso el gráfico usa escala logarítmica en el eje horizontal y la correlación lineal se calcula sobre el logaritmo del PIB: con la renta en niveles simples, el coeficiente de Pearson baja a 0,69.
2. **Por encima de unos 40.000 $ la dispersión se abre** — Los países ricos ya no se ordenan por PIB. Luxemburgo, con el mayor poder adquisitivo de la muestra (156.079 $), puntúa 7,12; Costa Rica, con 31.552 $, obtiene 7,27 y ocupa el puesto 6. Finlandia lidera la felicidad (7,736) con 65.174 $, por debajo de Dinamarca o Países Bajos.
3. **Hay excepciones que el dinero no explica** — Afganistán está en el extremo inferior de ambos ejes (1,364 de felicidad y 2.236 $). En el lado opuesto, Hong Kong (75.349 $) se queda en 5,491, muy por debajo de lo que predeciría su renta, mientras que México (25.879 $) alcanza 6,979 y el puesto 10.

## Cómo se ha calculado

**Felicidad.** Se toma la última edición publicada del *World Happiness Report* (2025), que ordena a 147 países según la evaluación media de la vida en los años 2022–2024 (media de tres años, escala Cantril 0–8).

**Poder adquisitivo.** Se usa el PIB per cápita PPA de 2024 del Banco Mundial (indicador `NY.GDP.PCAP.PP.CD`), que convierte la renta a dólares internacionales para comparar poder de compra entre economías.

**Emparejamiento.** Se cruzan ambos datasets por nombre de país, cuidando las denominaciones distintas (por ejemplo, «Türkiye» y «Turquía» o «DR Congo» y «Congo, Dem. Rep.»). Quedan fuera 4 países del informe sin dato de PIB PPA en 2024: Somalia, Taiwán, Venezuela, Yemen.

**Estadísticos.** La correlación de Pearson se calcula entre la puntuación de felicidad y el *logaritmo natural* del PIB per cápita. La correlación de Spearman ordena ambas variables por rangos. La recta discontinua del gráfico es la regresión lineal ajustada sobre esa misma relación logarítmica.

## Límites y cautelas

- Correlación no es causalidad: el gráfico no demuestra que ganar más dinero haga más feliz a un país, ni descarta factores institucionales, culturales o de desigualdad.
- La felicidad es una medida subjetiva y autorreportada; distintos países y culturas pueden interpretar la escala de forma distinta.
- El PIB per cápita es una media: no informa de cómo se reparte la renta ni del poder adquisitivo de la persona mediana.
- Las dos fuentes no cubren exactamente el mismo periodo: la felicidad es una media de 2022–2024 y el PIB es de 2024.
- La paridad de poder adquisitivo depende de estimaciones y puede variar entre ediciones; se excluyen los países sin dato disponible.

## Fuentes y datos reutilizables

**Felicidad — World Happiness Report 2025.** *Life evaluation (3-year average, 2022–2024)*. Gallup, Oxford Wellbeing Research Centre y Red de Soluciones para el Desarrollo Sostenible (ONU). [Informe original](https://www.worldhappiness.report/ed/2025/) · [Hoja de datos (XLSX)](https://files.worldhappiness.report/WHR25_Data_Figure_2.1v3.xlsx)

**Poder adquisitivo — Banco Mundial (Indicadores del Desarrollo Mundial).** *GDP per capita, PPP (current international $) — NY.GDP.PCAP.PP.CD*. Año 2024; última actualización de la fuente: 2026-12-16. [Ficha del indicador](https://data.worldbank.org/indicator/NY.GDP.PCAP.PP.CD) · [Consulta a la API](https://api.worldbank.org/v2/country/all/indicator/NY.GDP.PCAP.PP.CD?format=json&date=2024)

La tabla cruzada de este artículo está disponible como CSV para que puedas revisarla o reproducir el análisis: [descargar felicidad-pib-ppa-2024.csv](/data/felicidad-pib-ppa-2024.csv) (143 filas).
