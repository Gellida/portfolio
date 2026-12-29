---
title: "Más de la mitad de los países ya no reemplaza a su población: la fecundidad cayó de 4,7 a 2,2 hijos por mujer desde 1960"
slug: "fecundidad-mundial-reemplazo-2024"
date: "2026-12-27"
pillar: "datos"
tags: "Fecundidad, Natalidad, Demografía, Banco Mundial, WDI, Datos Abiertos"
summary: "En 2024, 119 de 217 países y territorios están por debajo del nivel de reemplazo (2,1 hijos por mujer) y concentran el 67,4% de la población mundial; la media mundial sigue en 2,19 por el peso de África."
readingTime: "5 min"
image: "/social/fecundidad-mundial-reemplazo-2024.png"
relatedProjectPath: "/data-stories/countries-analysis"
relatedProjectLabel: "Ver análisis EDA de 227 países"
---

La tasa de fecundidad total mide cuántos hijos tendría una mujer a lo largo de su vida si se mantuvieran las tasas por edad de un año concreto. En 1960 el mundo promediaba 4,69 hijos por mujer; en 2024, 2,19. El nivel de reemplazo —los hijos necesarios para que una generación sustituya a la anterior— se sitúa en torno a 2,1. Con esa referencia, 119 de 217 países y territorios ya están por debajo, y reúnen al 67,4% de la población mundial.

## Qué muestra el gráfico

Cada fila compara un país o agregado en 1960 (círculo gris) y en 2024 (círculo de color). El orden va de mayor a menor fecundidad en 2024. La línea naranja marca el nivel de reemplazo de 2,1 hijos por mujer. En verde aparecen los que ya están por debajo y en naranja los que siguen por encima.

1. **El desplome es casi universal.** De los 216 países con datos en ambos años, 114 estaban por encima de 2,1 en 1960 y ya están por debajo en 2024. La media mundial pasó de 4,69 a 2,19 hijos por mujer y seis economías ya bajan de un hijo por mujer: Macao (0,58), Corea del Sur (0,75), Hong Kong (0,84), Puerto Rico (0,92), Singapur (0,97) y Ucrania (0,99).
2. **Las caídas más abruptas no están donde se espera.** Irán encabeza el descenso absoluto: de 7,52 a 1,68 hijos por mujer (−5,83). Le siguen Kuwait (7,22 → 1,56), Brunéi (7,32 → 1,73) y Costa Rica (6,71 → 1,32). México pasó de 6,76 a 1,89 y España de 2,86 a 1,10.
3. **La media mundial todavía engaña.** El promedio global de 2,19 sigue por encima de 2,1 porque los países con fecundidad alta pesan mucho: Níger (5,93), Chad (6,03), Somalia (6,01), República Democrática del Congo (5,98) y República Centroafricana (5,95) encabezan la lista, y Nigeria, con 4,38, suma 233 millones de habitantes. Que la mayoría de los países estén por debajo no implica que la población mundial vaya a caer ya.
4. **España y México ya están lejos del reemplazo.** España registra 1,10 hijos por mujer, por debajo de Italia (1,18) y Francia (1,61), y México 1,89, frente a 6,76 en 1960. China (1,01) e India (1,96) también han cruzado el umbral; Estados Unidos se queda en 1,63. Son datos descriptivos: no identifican por sí solos qué políticas o factores explican cada caída.

## Cómo se ha calculado

**Fuente.** Banco Mundial, Indicadores del Desarrollo Mundial (WDI), consultados a través de su API en diciembre de 2026. Se usan dos indicadores:

- `SP.DYN.TFRT.IN`: tasa de fecundidad total, hijos por mujer, para 1960–2024.
- `SP.POP.TOTL`: población total en 2024, para ponderar cuánta población vive en países por debajo del reemplazo.

**Limpieza.** Se excluyen los agregados regionales y de grupos de renta usando los metadatos de países del Banco Mundial. Quedan 217 países y territorios con dato de fecundidad en 2024 (el Banco Mundial incluye economías como Hong Kong, Macao o Puerto Rico, que no son Estados soberanos). La serie mundial (`WLD`) se mantiene aparte para la comparación global.

**Cálculos.** Se considera «por debajo del reemplazo» una tasa inferior a 2,1 hijos por mujer. En 2024 cumplen esa condición 119 de los 217 países y territorios (54,8%). Esa lista reúne 5.490 millones de habitantes de los 8.142 millones del mundo: el 67,4%. El porcentaje de países es un recuento sin ponderar; el de población sí está ponderado.

## Límites y cautelas

- **La tasa de fecundidad no es una predicción.** Es un indicador de periodo y refleja el calendario de los nacimientos: si las mujeres retrasan la maternidad, la tasa de un año concreto puede caer sin que el número final de hijos por mujer baje tanto. También la afectaron perturbaciones como la pandemia de COVID-19.
- **El umbral de 2,1 es aproximado.** El nivel exacto de reemplazo depende de la mortalidad y de la proporción de nacimientos de niños y niñas, y varía ligeramente entre países. Usarlo como frontera binaria simplifica una distribución continua.
- **2024 puede ser provisional.** El Banco Mundial revisa series históricas y las cifras de los años más recientes pueden cambiar en ediciones posteriores. La consulta se actualizó el 2026-12-16.
- **Países y territorios no son comparables en tamaño.** Macao o Hong Kong aparecen en el ranking con tasas muy bajas, pero tienen una población pequeña; por eso el artículo acompaña el recuento de países con el peso poblacional.
- **Recuento y promedio cuentan historias distintas.** Que 119 de 217 países estén por debajo de 2,1 no contradice que la media mundial siga en 2,19: los países de fecundidad alta tienen poblaciones grandes. Tampoco permite anticipar cuándo caerá la población mundial, porque también influyen la inercia demográfica, la mortalidad y la migración.
- **Descriptivo, no causal.** Las causas del descenso de la fecundidad son múltiples e interrelacionadas (educación, urbanización, costes de la vivienda y de criar hijos, acceso a anticonceptivos, incorporación laboral de la mujer, cambios culturales). Este análisis no atribuye el cambio a un solo factor.

## Fuentes y datos reutilizables

**Fecundidad — Banco Mundial (WDI).** *Fertility rate, total (births per woman) — SP.DYN.TFRT.IN*. Años 1960–2024. [Ficha del indicador](https://data.worldbank.org/indicator/SP.DYN.TFRT.IN) · [Consulta a la API](https://api.worldbank.org/v2/country/all/indicator/SP.DYN.TFRT.IN?format=json&date=1960:2024)

**Población — Banco Mundial (WDI).** *Population, total — SP.POP.TOTL*. Año 2024. [Ficha del indicador](https://data.worldbank.org/indicator/SP.POP.TOTL) · [Consulta a la API](https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&date=2024)

Datos de la fuente actualizados a 2026-12-16. Elaboración propia con datos del Banco Mundial.

La tabla con los 217 países, la serie mundial y la población de 2024 está disponible como CSV: [descargar fecundidad-mundial-1960-2024.csv](/data/fecundidad-mundial-1960-2024.csv) (218 filas).
