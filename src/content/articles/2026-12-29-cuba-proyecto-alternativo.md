---
title: "Cuba como proyecto alternativo: qué dicen los datos sobre crecimiento, bloqueo y política interna"
slug: "cuba-proyecto-alternativo"
date: "2026-12-29"
pillar: "datos"
tags: "Cuba, Crecimiento económico, Bloqueo, Maddison, Banco Mundial, WDI, Control sintético"
summary: "El PIB per cápita cubano pasó de estar cerca de la mediana regional en 1950 a quedarse en el 70 % en 2022. El mayor colapso coincide con la pérdida de los subsidios soviéticos, pero los datos no permiten separar el efecto del bloqueo del de las políticas internas."
readingTime: "7 min"
image: "/social/cuba-proyecto-alternativo.png"
relatedProjectPath: "/data-stories/countries-analysis"
relatedProjectLabel: "Ver análisis EDA de 227 países"
---

¿Cuánto del desempeño económico de Cuba se explica por el bloqueo de Estados Unidos y cuánto por sus políticas internas? Es una pregunta frecuente y rara vez se responde con series largas y comparables. Este análisis reúne el PIB per cápita de Cuba desde 1950 (Maddison) y los indicadores del Banco Mundial hasta 2024 para ver qué muestran los datos y, sobre todo, qué no permiten concluir.

![PIB per cápita de Cuba, de la mediana de América Latina y el Caribe y de un control sintético, 1950–2022](/social/cuba-proyecto-alternativo.png)

::cuba-long-run

## Qué muestra la serie

1. **La divergencia relativa es moderada, no un desplome desde 1959.** El PIB per cápita cubano (dólares internacionales de 2011) pasó de 2.638 en 1950 a 7.649 en 2022. En ese mismo periodo la mediana de 24 países de América Latina y el Caribe avanzó de 2.991 a 10.999. El ratio de Cuba frente a la región cayó de 0,88 a 0,70, con un mínimo de 0,40 en 1993. En 1950 Cuba ya estaba ligeramente por debajo de la mediana regional.
2. **El mayor colapso no coincide con el inicio del embargo.** Entre 1989 y 1993 el PIB per cápita cubano cayó un 47 % según Maddison (un 34,8 % acumulado en 1990–1993 según el Banco Mundial). En esos mismos años la mediana regional creció (+7,7 % acumulado en 1990–1993 según Maddison). El embargo de Estados Unidos databa de 1960–1962; sus endurecimientos legales (Ley Torricelli en 1992 y Ley Helms-Burton en 1996) llegaron después de que el colapso hubiera empezado, coincidiendo con la desaparición del bloque soviético y del COMECON.
3. **Los periodos de crecimiento alto existen y tienen contexto.** Cuba creció por encima de la mediana regional en 1971–1989 (percentil 85) y en 2001–2010 (percentil 92 según el Banco Mundial), pero quedó en el percentil 0 en 1990–1993 y en el 2 en 2021–2024. La apertura comercial cayó de en torno al 76 % del PIB en los años ochenta a cerca del 31 % en 1994–2000; la formación bruta de capital fijo pasó de aproximadamente el 26 % del PIB a un 10–13 %. Los años de mayor crecimiento coinciden con apoyos externos (subsidios soviéticos primero, Venezuela después) y con momentos de reformas internas (apertura al dólar y al trabajo por cuenta propia en 1993–1994, Lineamientos de 2008–2011).
4. **El resultado económico no es uniforme en lo social.** La esperanza de vida cubana superó a la mediana regional durante todo el periodo (63,3 años frente a 58,6 en 1960; 78,3 frente a 75,4 en 2024), la fecundidad bajó antes (1,6 hijos por mujer frente a 3,8 en 1980) y la matrícula secundaria fue muy superior entre 1980 y 2000 (78,8 % frente a 50,1 % en 1980). Se igualó en 2010 (92,4 % frente a 91,6 %) y quedó por debajo en 2024 (92,4 % frente a 95,3 %). En renta, sin embargo, Cuba acumuló un crecimiento del 49 % entre 1990 y 2024 frente al 141 % de la mediana regional.

## Un contrafactual sintético y por qué no atribuye la brecha

Para cuantificar la divergencia se construyó un control sintético con 24 países latinoamericanos y caribeños, ajustado al PIB per cápita cubano en 1950–1959. El país sintético reproduce el nivel de Cuba en el preperiodo con un error medio (RMSE) de 59 dólares internacionales, alrededor del 2 % del nivel. El ajuste se apoya sobre todo en Guatemala (36 % del peso), Dominica (34 %), Bolivia (20 %), Trinidad y Tobago (7 %) y Brasil (3 %).

Desde 1960, Cuba se separa del sintético hasta terminar 2022 un 19,3 % por debajo; la brecha máxima se alcanza en 1993, con un −50,6 %. Es tentador leer esa brecha como «el coste del bloqueo» o «el coste del modelo», pero el ejercicio no permite ninguna de las dos cosas. La prueba de placebo en el espacio da un valor p de 0,52 (puesto 13 de 25): la brecha cubana no es atípica comparada con la heterogeneidad de sus vecinos. Y, sobre todo, el «tratamiento» agrupa a la vez la revolución, el embargo, la planificación central y los subsidios soviéticos, que empiezan o cambian casi al mismo tiempo. El control sintético mide el efecto conjunto del paquete, no el reparto entre sus componentes.

## Otros indicadores

**Comercio e inversión.** La apertura comercial (exportaciones más importaciones sobre PIB) promedió el 76,8 % en 1970–1979 y el 76,6 % en 1980–1989, frente a un 47 % de la mediana regional. Tras el colapso del comercio con el bloque soviético cayó al 46,5 % en 1990–1993 y al 31,1 % en 1994–2000, cuando la región ya estaba en el 55,1 %. La inversión (formación bruta de capital fijo) bajó del 25,9 % del PIB en los setenta al 9,8 % en 2009–2019. En 2021 hay una ruptura contable: la unificación monetaria y la revisión del denominador hacen saltar los ratios (el comercio pasa del 15,7 % al 80,0 % del PIB y la inversión del 9,9 % al 23,8 %), por lo que los años 2021–2024 no deben leerse como apertura o inversión reales.

**Comovimiento con la región.** Entre 1971 y 2024 la correlación entre el crecimiento cubano y el de la mediana regional es débil: Pearson 0,19; Spearman 0,06; prueba de permutación p = 0,17. La volatilidad propia de Cuba es además mayor (desviación típica del crecimiento del 5,9 % frente al 2,4 % de la mediana regional). Dicho de otro modo: el ciclo cubano se parece poco al de sus vecinos.

**Esperanza de vida.** La serie de 2021 (73,2 años, frente a 77,4 en 2020) rompe la tendencia y debe tratarse con cautela, igual que la recuperación posterior hasta 78,3 en 2024.

## Cómo se ha calculado

**Fuentes.** Our World in Data · Maddison Project Database 2023, PIB per cápita en dólares internacionales de 2011 para Cuba y 24 países de América Latina y el Caribe (1950–2022). Banco Mundial, Indicadores del Desarrollo Mundial (WDI), a través de su API en diciembre de 2026: crecimiento real del PIB (`NY.GDP.MKTP.KD.ZG`), apertura comercial (`NE.TRD.GNFS.ZS`), inversión (`NE.GDI.TOTL.ZS`), esperanza de vida (`SP.DYN.LE00.IN`), fecundidad (`SP.DYN.TFRT.IN`) y matrícula secundaria (`SE.SEC.ENRR`).

**Mediana regional.** Mediana no ponderada de 24 países de América Latina y el Caribe con serie completa 1950–2022, excluidos Cuba y Puerto Rico.

**Control sintético.** Pesos no negativos que suman 1, elegidos para minimizar la diferencia con Cuba en 1950–1959. La robustez se comprobó dejando fuera un país donante cada vez y con placebos en el espacio (cada país donante tratado como si fuera Cuba).

## Límites y cautelas

- **No hay una medida directa del embargo.** No existe en las fuentes utilizadas (Maddison, WDI) una variable de intensidad del bloqueo, y no se ha inventado un índice alternativo.
- **Los tratamientos están confundidos.** Embargo, nacionalizaciones, planificación central y subsidios soviéticos comienzan o cambian casi a la vez (1959–1962). Con datos observacionales no es posible separar sus efectos.
- **El preperiodo del control sintético es corto (diez años) y el placebo no alcanza significación estadística (p ≈ 0,52).**
- **Las estimaciones de PIB discrepan entre fuentes.** Maddison muestra una caída de en torno al 44 % en 1990–1993 y WDI del 35 %; WDI registra un crecimiento del 19,7 % en 1981 frente al 7,6 % de Maddison. Las direcciones son robustas; las magnitudes no son exactas.
- **Ruptura contable en 2021.** La unificación monetaria distorsiona los ratios sobre PIB de comercio e inversión, y la caída de la esperanza de vida de 2021 debe leerse con precaución.
- **El PIB no mide todo el bienestar.** No captura la economía informal, las remesas, el racionamiento, la calidad de los bienes ni el bienestar subjetivo. «Proyecto fallido» es una categoría normativa que el dato económico no mide por sí solo.
- **Descriptivo y cuasi-experimental, no causal.** El análisis no permite afirmar que el bloqueo o las políticas internas causaran el declive ni cuantificar cuánto corresponde a cada uno.

## Fuentes y datos reutilizables

**Our World in Data · Maddison Project Database 2023.** *GDP per capita (2011 international-$)*, 1950–2022. [Explorador de datos](https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database)

**Banco Mundial · Indicadores del Desarrollo Mundial (WDI).** [Crecimiento del PIB](https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG) · [Apertura comercial](https://data.worldbank.org/indicator/NE.TRD.GNFS.ZS) · [Inversión (FBKF)](https://data.worldbank.org/indicator/NE.GDI.TOTL.ZS) · [Esperanza de vida](https://data.worldbank.org/indicator/SP.DYN.LE00.IN) · [Fecundidad](https://data.worldbank.org/indicator/SP.DYN.TFRT.IN) · [Matrícula secundaria](https://data.worldbank.org/indicator/SE.SEC.ENRR)

Descarga la serie larga de PIB per cápita, mediana regional y control sintético: [descargar cuba-pib-per-capita-1950-2022.csv](/data/cuba-pib-per-capita-1950-2022.csv) (73 filas, 1950–2022).
