---
title: "La renta per cápita PPA compra esperanza de vida, pero cada año adicional cuesta más en los países ricos"
slug: "renta-y-esperanza-de-vida-2000-2024"
date: "2026-12-29"
pillar: "datos"
tags: "Esperanza de vida, Renta per cápita, Paridad de poder adquisitivo, Banco Mundial, WDI, Datos Abiertos"
summary: "Entre 2000 y 2024 la esperanza de vida ganó años en casi todos los países, pero la relación con la renta se moderó: duplicar el PIB per cápita PPA se asocia con +3,6 años de vida en 2024 frente a +4,4 en 2000. En el tramo alto, los años extra ya no se compran con más renta."
readingTime: "5 min"
image: "/social/renta-y-esperanza-de-vida-2000-2024.png"
relatedProjectPath: "/data-stories/countries-analysis"
relatedProjectLabel: "Ver análisis EDA de 227 países"
---

¿Cuánta esperanza de vida adicional compra un dólar más de renta? ¿La respuesta cambió entre 2000 y 2024? El cruce del PIB per cápita ajustado por paridad de poder adquisitivo (PPA) con la esperanza de vida al nacer muestra una asociación positiva y fuerte, pero no lineal: en los países ricos, cada año extra de vida se asocia con un esfuerzo de renta mucho mayor que en los países pobres. Y entre 2000 y 2024 la pendiente se ha moderado.

![Esperanza de vida al nacer frente al PIB per cápita PPA en 2024, con los países de 2000 como referencia](/social/renta-y-esperanza-de-vida-2000-2024.png)

## Qué muestra el gráfico

Cada punto es un país. Los puntos en color son 2024 y los grises son 2000. El eje horizontal usa escala logarítmica porque la asociación es multiplicativa: importa cuántas veces se multiplica la renta, no cuántos miles de dólares se suman. Las dos líneas discontinuas resumen el ajuste log-lineal de cada año.

1. **La relación es fuerte, pero cada vez compra menos años.** En 2024 la correlación de Pearson entre el logaritmo natural del PIB per cápita PPA y la esperanza de vida es 0,86 (195 países). En 2000 era 0,81 (194 países). La recta ajustada implica que duplicar la renta se asocia con +3,63 años de esperanza de vida en 2024, frente a +4,41 años en 2000. Dicho de otro modo, bajo esa aproximación, un año extra de vida se asociaba en 2000 con multiplicar la renta por 1,17; en 2024 exige multiplicarla por 1,21.
2. **En la parte alta del gráfico la ganancia se agota.** Si se ordenan los países de 2024 en diez grupos por renta, la media de esperanza de vida pasa de 63,3 años en el decil más pobre (mediana de renta: 2.178 $) a 82,4 años en el noveno (65.483 $) y baja ligeramente a 81,6 años en el décimo (90.010 $). En los países ricos la dispersión manda: Estados Unidos, con 86.170 $, promedia 78,9 años; España, con 58.189 $, alcanza 83,9; Luxemburgo, con 156.079 $, se queda en 83,2.
3. **Las mayores mejoras absolutas no están en los países ricos.** Entre 2000 y 2024, Malawi ganó 21,4 años (de 46,2 a 67,6) con una renta que pasó de 974 a 1.860 $; Ruanda sumó 20,2 años y Zambia 20,0. En el grupo de países seguidos en el gráfico, China ganó 5,7 años (72,3 → 78,0) al multiplicar su renta por 9,2, India sumó 9,5 años (62,7 → 72,2) al multiplicarla por 5,3 y España ganó 4,9 años (79,0 → 83,9). Estados Unidos, con una renta mucho mayor, solo añadió 2,3 años (76,6 → 78,9). Nigeria, pese a casi triplicar su renta, sigue en 54,6 años.
4. **Comparar 2000 y 2024 no da una sola recta.** La nube de 2000 está desplazada hacia abajo y hacia la izquierda: casi todos los países ganaron renta y años de vida. Pero la nube de 2024 es más plana en la escala logarítmica. Con datos descriptivos no se puede atribuir ese cambio a una causa concreta, pero sí describe un patrón: la renta sigue ordenando la esperanza de vida, aunque con rendimientos decrecientes.

## Cómo se ha calculado

**Fuente.** Banco Mundial, Indicadores del Desarrollo Mundial (WDI), consultados a través de su API en diciembre de 2026. Se usan dos indicadores anuales para 2000–2024:

- `SP.DYN.LE00.IN`: esperanza de vida al nacer, total (años).
- `NY.GDP.PCAP.PP.CD`: PIB per cápita, PPA (dólares internacionales actuales).

**Limpieza y emparejamiento.** Se descartan los agregados regionales y de grupos de renta usando los metadatos de países del Banco Mundial. Después se cruzan ambos indicadores por código ISO3 y año, eliminando las observaciones sin valor en alguna de las dos variables. Quedan 195 países en 2024 y 194 en 2000.

**Estadísticos.** La correlación de Pearson y la recta de regresión se calculan entre el logaritmo natural del PIB per cápita PPA y la esperanza de vida. El efecto de duplicar la renta se obtiene multiplicando la pendiente por el logaritmo natural de 2. El factor de renta necesario para ganar un año adicional es 2 elevado a 1 dividido entre ese efecto. La curva de deciles divide a los países de 2024 en diez grupos ordenados por renta y representa, para cada grupo, la mediana de renta y la media de esperanza de vida. Las seis etiquetas de la gráfica (España, Estados Unidos, China, India, Nigeria y Malawi) son una selección ilustrativa, no una muestra aleatoria.

## Límites y cautelas

- **Correlación ecológica, no causal.** Los datos son medias nacionales; no permiten concluir que aumentar la renta por sí solo alargue la vida. Instituciones, sanidad, nutrición, educación, violencia o desigualdad covarían con la renta y no se controlan aquí.
- **La relación es logarítmica, no una ley exacta.** En 2024 la pendiente ajustada de la mitad superior de renta (3,77 años por duplicación) es algo mayor que la de la mitad inferior (3,26). El rendimiento decreciente se ve en la escala logarítmica —cada dólar extra rinde menos— y en la saturación del decil más rico, no como una regularidad perfecta por niveles de renta.
- **Medias y valores faltantes.** El PIB per cápita es una media por persona y no informa de la distribución ni de la persona mediana. Algunos países no tienen observaciones en todos los años y la cobertura cambia ligeramente entre 2000 y 2024.
- **Revisabilidad y PPA.** El Banco Mundial revisa series históricas y las paridades de poder adquisitivo son estimaciones; los valores concretos pueden variar entre ediciones y consultas.
- **Esperanza de vida al nacer.** Es un indicador de periodo, sensible a la mortalidad infantil y a choques como la pandemia de COVID-19, visible en algunos descensos de las trayectorias alrededor de 2020–2021. No mide los años vividos con buena salud.
- **«Cada año cuesta más» es una lectura del ajuste.** Resume la asociación entre renta y longevidad en la escala logarítmica; no es una regla de política ni una relación causal.

## Fuentes y datos reutilizables

**Esperanza de vida — Banco Mundial (WDI).** *Life expectancy at birth, total (years) — SP.DYN.LE00.IN*. Años 2000–2024. [Ficha del indicador](https://data.worldbank.org/indicator/SP.DYN.LE00.IN) · [Consulta a la API](https://api.worldbank.org/v2/country/all/indicator/SP.DYN.LE00.IN?format=json&date=2000:2024)

**PIB per cápita PPA — Banco Mundial (WDI).** *GDP per capita, PPP (current international $) — NY.GDP.PCAP.PP.CD*. Años 2000–2024. [Ficha del indicador](https://data.worldbank.org/indicator/NY.GDP.PCAP.PP.CD) · [Consulta a la API](https://api.worldbank.org/v2/country/all/indicator/NY.GDP.PCAP.PP.CD?format=json&date=2000:2024)

El panel emparejado de ambos indicadores está disponible para descarga: [descargar renta-esperanza-vida-2000-2024.csv](/data/renta-esperanza-vida-2000-2024.csv) (4.947 filas, 2000–2024).
