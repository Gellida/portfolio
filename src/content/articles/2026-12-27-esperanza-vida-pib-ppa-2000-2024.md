---
title: "El PIB compra años de vida, pero cada punto extra rinde menos: esperanza de vida y PIB per cápita PPA (2000–2024)"
slug: "esperanza-vida-pib-ppa-2000-2024"
date: "2026-12-27"
pillar: "datos"
tags: "Esperanza de vida, PIB per cápita, Paridad de poder adquisitivo, Banco Mundial, WDI, Datos Abiertos"
summary: "195 países en 2024 muestran una relación logarítmica entre renta y esperanza de vida: duplicar el PIB per cápita PPA se asocia con unos 3,6 años más de vida, frente a 4,4 años en 2000."
readingTime: "5 min"
image: "/social/esperanza-vida-pib-ppa-2000-2024.png"
relatedProjectPath: "/data-stories/countries-analysis"
relatedProjectLabel: "Ver análisis EDA de 227 países"
---

¿Cuántos años de esperanza de vida compra duplicar la renta de un país? La relación entre el PIB per cápita ajustado por paridad de poder adquisitivo (PPA) y la esperanza de vida al nacer es positiva y fuerte, pero no lineal: cada dólar adicional se asocia con menos años de vida que el anterior. Entre 2000 y 2024, además, la pendiente se ha moderado.

![Esperanza de vida al nacer frente al PIB per cápita PPA en 2024, con tendencia por deciles y trayectorias 2000-2024 de seis países](/social/esperanza-vida-pib-ppa-2000-2024.png)

## Qué muestra el gráfico

Cada punto es un país en 2024 (195 con datos completos en ambos indicadores). El eje horizontal usa escala logarítmica porque la asociación es multiplicativa: lo que importa no es sumar 1.000 dólares, sino multiplicar la renta. La línea naranja resume la tendencia por deciles de PIB per cápita y las líneas de color siguen la trayectoria 2000→2024 de seis países elegidos por contraste de renta y región: España, México, Estados Unidos, China, India y Nigeria.

1. **Duplicar la renta se asocia con unos 3,6 años más de vida en 2024.** La correlación de Pearson entre el logaritmo natural del PIB per cápita PPA y la esperanza de vida es 0,86. La recta ajustada implica que duplicar la renta se asocia con +3,63 años de esperanza de vida. En 2000, con 194 países, la correlación era 0,81 y duplicar la renta se asociaba con +4,41 años.
2. **La curva se aplana en la parte alta.** La media por decil pasa de 63,3 años en el decil más pobre (mediana de renta: 2.178 $) a 81,6 años en el más rico (90.010 $). El noveno decil (65.483 $) promedia 82,4 años, ligeramente por encima del décimo: en los tramos altos, la renta deja de ordenar con precisión la esperanza de vida.
3. **Las trayectorias no son paralelas.** Entre 2000 y 2024, China multiplicó por 9,2 su PIB per cápita PPA (2.963 $ → 27.140 $) y ganó 5,7 años de vida (72,3 → 78,0). India multiplicó por 5,3 su renta (2.031 $ → 10.764 $) y ganó 9,5 años (62,7 → 72,2). España pasó de 21.582 $ y 79,0 años a 58.189 $ y 83,9 años; Estados Unidos, de 36.330 $ y 76,6 años a 86.170 $ y 78,9 años. Nigeria, con 9.100 $ y 54,6 años en 2024, sigue lejos del resto pese a casi triplicar su renta desde 2000 (3.139 $, 47,1 años).
4. **Las mayores mejoras absolutas no están en los países más ricos.** Malawi (+21,4 años, de 46,2 a 67,6), Ruanda (+20,2), Zambia (+20,0), Uganda (+18,8) y Angola (+18,3) encabezan el cambio 2000→2024. Son datos descriptivos: no identifican por sí solos qué políticas o factores de salud explican cada salto.

## Cómo se ha calculado

**Fuente.** Banco Mundial, Indicadores del Desarrollo Mundial (WDI), consultados a través de su API en diciembre de 2026. Se usan dos indicadores anuales para 2000–2024:

- `SP.DYN.LE00.IN`: esperanza de vida al nacer, total (años).
- `NY.GDP.PCAP.PP.CD`: PIB per cápita, PPA (dólares internacionales actuales).

**Limpieza y emparejamiento.** Se descartan los agregados regionales y de grupos de renta usando los metadatos de países del Banco Mundial. Después se cruzan ambos indicadores por código ISO3 y año, eliminando observaciones sin valor en alguna de las dos variables. Quedan 195 países en 2024 y 194 en 2000.

**Estadísticos.** La correlación de Pearson y la recta de regresión se calculan entre el logaritmo natural del PIB per cápita PPA y la esperanza de vida. El efecto de duplicar la renta se obtiene multiplicando la pendiente de esa recta por el logaritmo natural de 2. La curva naranja divide a los países de 2024 en diez grupos ordenados por renta y representa, para cada grupo, la mediana de renta y la media de esperanza de vida. Los seis países de las trayectorias son una selección ilustrativa, no una muestra aleatoria.

## Límites y cautelas

- **Correlación ecológica, no causal.** Los datos son medias nacionales; no permiten concluir que aumentar la renta por sí solo alargue la vida. Instituciones, sanidad, nutrición, educación, violencia o desigualdad covarían con la renta y no se controlan aquí.
- **La relación es logarítmica, no una ley exacta.** En 2024 la pendiente ajustada de la mitad superior de renta (3,8 años por duplicación) es incluso algo mayor que la de la mitad inferior (3,3). El rendimiento decreciente se ve en la escala logarítmica (cada dólar extra rinde menos) y en la saturación del decil más rico, no como una regularidad perfecta por niveles de renta.
- **Medias y valores faltantes.** El PIB per cápita es una media por persona y no informa de la distribución ni de la persona mediana. Algunos países no tienen observaciones en todos los años y la cobertura cambia ligeramente entre 2000 y 2024.
- **Revisabilidad y PPA.** El Banco Mundial revisa series históricas y las paridades de poder adquisitivo son estimaciones; los valores concretos pueden variar entre ediciones y consultas.
- **Esperanza de vida al nacer.** Es un indicador de periodo, sensible a la mortalidad infantil y a choques como la pandemia de COVID-19, visible en algunos descensos de las trayectorias alrededor de 2020–2021.
- **Selección de países.** Las seis trayectorias sirven para comparar órdenes de magnitud; no representan a todas las regiones ni a todos los niveles de renta.

## Fuentes y datos reutilizables

**Esperanza de vida — Banco Mundial (WDI).** *Life expectancy at birth, total (years) — SP.DYN.LE00.IN*. Años 2000–2024. [Ficha del indicador](https://data.worldbank.org/indicator/SP.DYN.LE00.IN) · [Consulta a la API](https://api.worldbank.org/v2/country/all/indicator/SP.DYN.LE00.IN?format=json&date=2000:2024)

**PIB per cápita PPA — Banco Mundial (WDI).** *GDP per capita, PPP (current international $) — NY.GDP.PCAP.PP.CD*. Años 2000–2024. [Ficha del indicador](https://data.worldbank.org/indicator/NY.GDP.PCAP.PP.CD) · [Consulta a la API](https://api.worldbank.org/v2/country/all/indicator/NY.GDP.PCAP.PP.CD?format=json&date=2000:2024)

Datos de la fuente actualizados a 2026-12-16. Elaboración propia con datos del Banco Mundial.
