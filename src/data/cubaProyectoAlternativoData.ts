// Generado automáticamente por scripts/analysis/cuba-proyecto-alternativo/build_ts.py.
// No editar a mano: regenera con .venv/bin/python scripts/analysis/cuba-proyecto-alternativo/build_ts.py

export interface CubaLongRunPoint {
  year: number;
  cuba: number;
  lacMedian: number;
  cubaRelativeToLacMedian: number;
  synthetic: number;
  gapAbs: number;
  gapPct: number;
}

export interface CubaPeriodGrowthRow {
  period: string;
  start: number;
  end: number;
  source: string;
  cubaCagrPct: number | null;
  lacMedianCagrPct: number | null;
  cubaCumPct: number;
  lacMedianCumPct: number;
  percentile: number;
  n: number;
}

export interface CubaScmWeight {
  code: string;
  country: string;
  weight: number;
}

export interface CubaScmPlacebo {
  code: string;
  country: string;
  preRmse: number;
  postRmse: number;
  ratio: number | null;
  gapPct2022: number | null;
}

export interface CubaWbYearRow {
  year: number;
  growthPct: number | null;
  tradePctGdp: number | null;
  exportsPctGdp: number | null;
  importsPctGdp: number | null;
  gfcfPctGdp: number | null;
  lifeExpectancy: number | null;
  fertility: number | null;
  manufacturingPctGdp: number | null;
  secondaryEnrollmentPct: number | null;
  gdpPerCapitaUsd: number | null;
  [key: string]: number | null;
}

export interface CubaFinding {
  id: number;
  title: string;
  detail: string;
  evidence: string;
}

export interface CubaHistoricalEvent {
  period: string;
  event: string;
}

export const CUBA_META = {
  "title": "Cuba como proyecto alternativo: crecimiento, bloqueo y política interna",
  "question": "¿Cuánto del desempeño económico de Cuba se asocia al bloqueo de EE. UU. y cuánto a políticas internas?",
  "answerShort": "Los datos observacionales no permiten separar ambos efectos; muestran una divergencia relativa moderada, un colapso 1990–1993 coincidente con la pérdida de subsidios soviéticos, una recuperación posterior y un estancamiento desde 2010, con mejora social sostenida hasta los 2000.",
  "retrievedAt": "2026-12-29",
  "sources": [
    {
      "name": "Our World in Data · Maddison Project Database",
      "indicator": "GDP per capita (2011 international-$)",
      "url": "https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database",
      "csvUrl": "https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database.csv",
      "coverage": "1950–2022 para Cuba"
    },
    {
      "name": "Banco Mundial · World Development Indicators (API v2)",
      "indicator": "NY.GDP.MKTP.KD.ZG; NE.TRD.GNFS.ZS; NE.GDI.TOTL.ZS; SP.DYN.LE00.IN; SP.DYN.TFRT.IN; SE.SEC.ENRR; NY.GDP.PCAP.CD",
      "url": "https://data.worldbank.org/",
      "apiUrl": "https://api.worldbank.org/v2/",
      "coverage": "1960–2024 (según indicador; Cuba con datos desde 1971 en crecimiento)"
    }
  ]
} as const;

export const CUBA_METHODOLOGY: readonly string[] = [
  "Contrato de datos: cobertura, duplicados, lagunas y anomalías de Maddison (1950–2022) y WDI (1960–2024).",
  "Serie larga de PIB per cápita de Cuba frente a la mediana de 24 países LAC y frente a un control sintético.",
  "Control sintético con ajuste 1950–1959, donantes LAC completos, placebos en el espacio y robustez leave-one-donor-out.",
  "Crecimiento por periodos (Maddison y WDI), correlación con la mediana regional y análisis de indicadores sociales, comercio e inversión.",
  "Interpretación: la brecha del control sintético mide el efecto conjunto del paquete (revolución, embargo, planificación, subsidios); no separa bloqueo de política interna."
];

export const CUBA_DATA_CONTRACT = {
  "maddisonRows": 21586,
  "maddisonDuplicates": 0,
  "wbPanelRows": 25021,
  "wbDuplicates": 0,
  "cubaMaddisonMissingYears1950_2022": [],
  "donors": [
    "ARG",
    "BOL",
    "BRA",
    "BRB",
    "CHL",
    "COL",
    "CRI",
    "DMA",
    "DOM",
    "ECU",
    "GTM",
    "HND",
    "HTI",
    "JAM",
    "LCA",
    "MEX",
    "NIC",
    "PAN",
    "PER",
    "PRY",
    "SLV",
    "TTO",
    "URY",
    "VEN"
  ],
  "donorCountries": [
    "Argentina",
    "Bolivia",
    "Brazil",
    "Barbados",
    "Chile",
    "Colombia",
    "Costa Rica",
    "Dominica",
    "Dominican Republic",
    "Ecuador",
    "Guatemala",
    "Honduras",
    "Haiti",
    "Jamaica",
    "Saint Lucia",
    "Mexico",
    "Nicaragua",
    "Panama",
    "Peru",
    "Paraguay",
    "El Salvador",
    "Trinidad and Tobago",
    "Uruguay",
    "Venezuela"
  ],
  "donorCount": 24,
  "donorMissingWithinRange": {},
  "lacMedianDefinition": "Mediana no ponderada de los 24 países LAC con serie completa 1950–2022 (se excluyen Cuba y Puerto Rico).",
  "wbCubaCoverage": {
    "NY.GDP.MKTP.KD.ZG": {
      "n": 54,
      "firstYear": 1971,
      "lastYear": 2024
    },
    "NY.GDP.PCAP.CD": {
      "n": 51,
      "firstYear": 1970,
      "lastYear": 2020
    },
    "SP.POP.TOTL": {
      "n": 65,
      "firstYear": 1960,
      "lastYear": 2024
    },
    "SP.DYN.LE00.IN": {
      "n": 65,
      "firstYear": 1960,
      "lastYear": 2024
    },
    "SP.DYN.TFRT.IN": {
      "n": 65,
      "firstYear": 1960,
      "lastYear": 2024
    },
    "NE.TRD.GNFS.ZS": {
      "n": 55,
      "firstYear": 1970,
      "lastYear": 2024
    },
    "NE.EXP.GNFS.ZS": {
      "n": 55,
      "firstYear": 1970,
      "lastYear": 2024
    },
    "NE.IMP.GNFS.ZS": {
      "n": 55,
      "firstYear": 1970,
      "lastYear": 2024
    },
    "NE.GDI.TOTL.ZS": {
      "n": 55,
      "firstYear": 1970,
      "lastYear": 2024
    },
    "NV.IND.MANF.ZS": {
      "n": 55,
      "firstYear": 1970,
      "lastYear": 2024
    },
    "BX.KLT.DINV.CD.WD": {
      "n": 35,
      "firstYear": 1990,
      "lastYear": 2024
    },
    "SE.SEC.ENRR": {
      "n": 53,
      "firstYear": 1971,
      "lastYear": 2024
    }
  },
  "anomalies": [
    "WDI 1981: crecimiento de Cuba +19,7% frente a +7,6% en Maddison.",
    "WDI 2021: comercio/PIB salta de 15,7% (2020) a 80,0% y FBKF de 9,9% a 23,8% por unificación monetaria/denominador.",
    "WDI 2021: esperanza de vida cae a 73,2 años desde 77,4 en 2020 y vuelve a 77,6 en 2022.",
    "WDI NY.GDP.PCAP.CD: sin datos para Cuba 2021–2024."
  ]
} as const;

export const CUBA_LONG_RUN_SERIES: CubaLongRunPoint[] = [
  {"year": 1950, "cuba": 2638.0, "lacMedian": 2990.5, "cubaRelativeToLacMedian": 0.8821, "synthetic": 2626.66, "gapAbs": 11.34, "gapPct": 0.43},
  {"year": 1951, "cuba": 2664.0, "lacMedian": 3017.5, "cubaRelativeToLacMedian": 0.8829, "synthetic": 2701.35, "gapAbs": -37.35, "gapPct": -1.38},
  {"year": 1952, "cuba": 2844.0, "lacMedian": 3214.0, "cubaRelativeToLacMedian": 0.8849, "synthetic": 2720.43, "gapAbs": 123.57, "gapPct": 4.54},
  {"year": 1953, "cuba": 2611.0, "lacMedian": 3091.0, "cubaRelativeToLacMedian": 0.8447, "synthetic": 2637.26, "gapAbs": -26.26, "gapPct": -1.0},
  {"year": 1954, "cuba": 2611.0, "lacMedian": 3186.0, "cubaRelativeToLacMedian": 0.8195, "synthetic": 2627.51, "gapAbs": -16.51, "gapPct": -0.63},
  {"year": 1955, "cuba": 2638.0, "lacMedian": 3254.0, "cubaRelativeToLacMedian": 0.8107, "synthetic": 2698.43, "gapAbs": -60.43, "gapPct": -2.24},
  {"year": 1956, "cuba": 2740.0, "lacMedian": 3364.0, "cubaRelativeToLacMedian": 0.8145, "synthetic": 2827.34, "gapAbs": -87.34, "gapPct": -3.09},
  {"year": 1957, "cuba": 2922.0, "lacMedian": 3430.5, "cubaRelativeToLacMedian": 0.8518, "synthetic": 2874.65, "gapAbs": 47.35, "gapPct": 1.65},
  {"year": 1958, "cuba": 2922.0, "lacMedian": 3455.5, "cubaRelativeToLacMedian": 0.8456, "synthetic": 2936.16, "gapAbs": -14.16, "gapPct": -0.48},
  {"year": 1959, "cuba": 3006.0, "lacMedian": 3524.0, "cubaRelativeToLacMedian": 0.853, "synthetic": 2951.5, "gapAbs": 54.5, "gapPct": 1.85},
  {"year": 1960, "cuba": 2994.0, "lacMedian": 3572.5, "cubaRelativeToLacMedian": 0.8381, "synthetic": 3023.05, "gapAbs": -29.05, "gapPct": -0.96},
  {"year": 1961, "cuba": 3068.0, "lacMedian": 3609.0, "cubaRelativeToLacMedian": 0.8501, "synthetic": 3030.64, "gapAbs": 37.36, "gapPct": 1.23},
  {"year": 1962, "cuba": 2974.0, "lacMedian": 3713.5, "cubaRelativeToLacMedian": 0.8009, "synthetic": 3124.31, "gapAbs": -150.31, "gapPct": -4.81},
  {"year": 1963, "cuba": 2958.0, "lacMedian": 3829.0, "cubaRelativeToLacMedian": 0.7725, "synthetic": 3259.5, "gapAbs": -301.5, "gapPct": -9.25},
  {"year": 1964, "cuba": 3158.0, "lacMedian": 4010.5, "cubaRelativeToLacMedian": 0.7874, "synthetic": 3317.88, "gapAbs": -159.88, "gapPct": -4.82},
  {"year": 1965, "cuba": 3088.0, "lacMedian": 4218.5, "cubaRelativeToLacMedian": 0.732, "synthetic": 3316.35, "gapAbs": -228.35, "gapPct": -6.89},
  {"year": 1966, "cuba": 3185.0, "lacMedian": 4336.5, "cubaRelativeToLacMedian": 0.7345, "synthetic": 3459.55, "gapAbs": -274.55, "gapPct": -7.94},
  {"year": 1967, "cuba": 3489.0, "lacMedian": 4469.0, "cubaRelativeToLacMedian": 0.7807, "synthetic": 3524.37, "gapAbs": -35.37, "gapPct": -1.0},
  {"year": 1968, "cuba": 3229.0, "lacMedian": 4500.0, "cubaRelativeToLacMedian": 0.7176, "synthetic": 3695.84, "gapAbs": -466.84, "gapPct": -12.63},
  {"year": 1969, "cuba": 3137.0, "lacMedian": 4654.0, "cubaRelativeToLacMedian": 0.674, "synthetic": 3815.15, "gapAbs": -678.15, "gapPct": -17.78},
  {"year": 1970, "cuba": 2976.0, "lacMedian": 4792.5, "cubaRelativeToLacMedian": 0.621, "synthetic": 3974.02, "gapAbs": -998.02, "gapPct": -25.11},
  {"year": 1971, "cuba": 3161.0, "lacMedian": 5057.5, "cubaRelativeToLacMedian": 0.625, "synthetic": 4078.54, "gapAbs": -917.54, "gapPct": -22.5},
  {"year": 1972, "cuba": 3253.0, "lacMedian": 5414.0, "cubaRelativeToLacMedian": 0.6008, "synthetic": 4267.83, "gapAbs": -1014.83, "gapPct": -23.78},
  {"year": 1973, "cuba": 3486.0, "lacMedian": 5648.0, "cubaRelativeToLacMedian": 0.6172, "synthetic": 4440.17, "gapAbs": -954.17, "gapPct": -21.49},
  {"year": 1974, "cuba": 3609.0, "lacMedian": 5731.0, "cubaRelativeToLacMedian": 0.6297, "synthetic": 4620.07, "gapAbs": -1011.07, "gapPct": -21.88},
  {"year": 1975, "cuba": 3733.0, "lacMedian": 5710.5, "cubaRelativeToLacMedian": 0.6537, "synthetic": 4671.22, "gapAbs": -938.22, "gapPct": -20.09},
  {"year": 1976, "cuba": 3786.0, "lacMedian": 5791.0, "cubaRelativeToLacMedian": 0.6538, "synthetic": 4950.87, "gapAbs": -1164.87, "gapPct": -23.53},
  {"year": 1977, "cuba": 3913.0, "lacMedian": 6025.5, "cubaRelativeToLacMedian": 0.6494, "synthetic": 5147.69, "gapAbs": -1234.69, "gapPct": -23.99},
  {"year": 1978, "cuba": 4114.0, "lacMedian": 6235.0, "cubaRelativeToLacMedian": 0.6598, "synthetic": 5419.58, "gapAbs": -1305.58, "gapPct": -24.09},
  {"year": 1979, "cuba": 4183.0, "lacMedian": 6385.0, "cubaRelativeToLacMedian": 0.6551, "synthetic": 5350.72, "gapAbs": -1167.72, "gapPct": -21.82},
  {"year": 1980, "cuba": 4106.0, "lacMedian": 6684.0, "cubaRelativeToLacMedian": 0.6143, "synthetic": 5553.16, "gapAbs": -1447.16, "gapPct": -26.06},
  {"year": 1981, "cuba": 4420.0, "lacMedian": 6723.0, "cubaRelativeToLacMedian": 0.6574, "synthetic": 5621.92, "gapAbs": -1201.92, "gapPct": -21.38},
  {"year": 1982, "cuba": 4487.0, "lacMedian": 6628.0, "cubaRelativeToLacMedian": 0.677, "synthetic": 5360.66, "gapAbs": -873.66, "gapPct": -16.3},
  {"year": 1983, "cuba": 4705.0, "lacMedian": 5990.5, "cubaRelativeToLacMedian": 0.7854, "synthetic": 5074.49, "gapAbs": -369.49, "gapPct": -7.28},
  {"year": 1984, "cuba": 5051.0, "lacMedian": 6097.5, "cubaRelativeToLacMedian": 0.8284, "synthetic": 5139.42, "gapAbs": -88.42, "gapPct": -1.72},
  {"year": 1985, "cuba": 5120.0, "lacMedian": 6138.5, "cubaRelativeToLacMedian": 0.8341, "synthetic": 5018.31, "gapAbs": 101.69, "gapPct": 2.03},
  {"year": 1986, "cuba": 5075.0, "lacMedian": 6371.0, "cubaRelativeToLacMedian": 0.7966, "synthetic": 4958.9, "gapAbs": 116.1, "gapPct": 2.34},
  {"year": 1987, "cuba": 4887.0, "lacMedian": 6287.5, "cubaRelativeToLacMedian": 0.7773, "synthetic": 4972.26, "gapAbs": -85.26, "gapPct": -1.71},
  {"year": 1988, "cuba": 4994.0, "lacMedian": 6180.0, "cubaRelativeToLacMedian": 0.8081, "synthetic": 5027.84, "gapAbs": -33.84, "gapPct": -0.67},
  {"year": 1989, "cuba": 4991.0, "lacMedian": 5977.5, "cubaRelativeToLacMedian": 0.835, "synthetic": 5047.98, "gapAbs": -56.98, "gapPct": -1.13},
  {"year": 1990, "cuba": 4713.0, "lacMedian": 6128.0, "cubaRelativeToLacMedian": 0.7691, "synthetic": 5148.58, "gapAbs": -435.58, "gapPct": -8.46},
  {"year": 1991, "cuba": 3982.27, "lacMedian": 6314.96, "cubaRelativeToLacMedian": 0.6306, "synthetic": 5217.42, "gapAbs": -1235.16, "gapPct": -23.67},
  {"year": 1992, "cuba": 3399.96, "lacMedian": 6503.75, "cubaRelativeToLacMedian": 0.5228, "synthetic": 5334.76, "gapAbs": -1934.8, "gapPct": -36.27},
  {"year": 1993, "cuba": 2657.47, "lacMedian": 6592.33, "cubaRelativeToLacMedian": 0.4031, "synthetic": 5377.79, "gapAbs": -2720.33, "gapPct": -50.58},
  {"year": 1994, "cuba": 2683.1, "lacMedian": 6728.57, "cubaRelativeToLacMedian": 0.3988, "synthetic": 5431.01, "gapAbs": -2747.91, "gapPct": -50.6},
  {"year": 1995, "cuba": 2860.76, "lacMedian": 6820.72, "cubaRelativeToLacMedian": 0.4194, "synthetic": 5603.12, "gapAbs": -2742.36, "gapPct": -48.94},
  {"year": 1996, "cuba": 3249.64, "lacMedian": 6821.29, "cubaRelativeToLacMedian": 0.4764, "synthetic": 5788.74, "gapAbs": -2539.11, "gapPct": -43.86},
  {"year": 1997, "cuba": 3425.56, "lacMedian": 6852.37, "cubaRelativeToLacMedian": 0.4999, "synthetic": 6014.85, "gapAbs": -2589.29, "gapPct": -43.05},
  {"year": 1998, "cuba": 3415.55, "lacMedian": 7069.2, "cubaRelativeToLacMedian": 0.4832, "synthetic": 6266.36, "gapAbs": -2850.82, "gapPct": -45.49},
  {"year": 1999, "cuba": 3623.6, "lacMedian": 6998.33, "cubaRelativeToLacMedian": 0.5178, "synthetic": 6415.18, "gapAbs": -2791.59, "gapPct": -43.52},
  {"year": 2000, "cuba": 4009.34, "lacMedian": 7049.76, "cubaRelativeToLacMedian": 0.5687, "synthetic": 6557.58, "gapAbs": -2548.24, "gapPct": -38.86},
  {"year": 2001, "cuba": 4231.32, "lacMedian": 7072.74, "cubaRelativeToLacMedian": 0.5983, "synthetic": 6643.53, "gapAbs": -2412.2, "gapPct": -36.31},
  {"year": 2002, "cuba": 4369.04, "lacMedian": 7343.54, "cubaRelativeToLacMedian": 0.595, "synthetic": 6779.79, "gapAbs": -2410.75, "gapPct": -35.56},
  {"year": 2003, "cuba": 4506.68, "lacMedian": 7535.32, "cubaRelativeToLacMedian": 0.5981, "synthetic": 7190.39, "gapAbs": -2683.71, "gapPct": -37.32},
  {"year": 2004, "cuba": 4561.02, "lacMedian": 8140.63, "cubaRelativeToLacMedian": 0.5603, "synthetic": 7462.93, "gapAbs": -2901.91, "gapPct": -38.88},
  {"year": 2005, "cuba": 4713.71, "lacMedian": 8337.84, "cubaRelativeToLacMedian": 0.5653, "synthetic": 7641.88, "gapAbs": -2928.17, "gapPct": -38.32},
  {"year": 2006, "cuba": 5416.14, "lacMedian": 9097.61, "cubaRelativeToLacMedian": 0.5953, "synthetic": 8125.57, "gapAbs": -2709.43, "gapPct": -33.34},
  {"year": 2007, "cuba": 5635.69, "lacMedian": 9622.18, "cubaRelativeToLacMedian": 0.5857, "synthetic": 8524.02, "gapAbs": -2888.33, "gapPct": -33.88},
  {"year": 2008, "cuba": 6004.89, "lacMedian": 10078.61, "cubaRelativeToLacMedian": 0.5958, "synthetic": 8907.35, "gapAbs": -2902.45, "gapPct": -32.58},
  {"year": 2009, "cuba": 6248.3, "lacMedian": 10213.65, "cubaRelativeToLacMedian": 0.6118, "synthetic": 8771.17, "gapAbs": -2522.86, "gapPct": -28.76},
  {"year": 2010, "cuba": 6578.19, "lacMedian": 10625.15, "cubaRelativeToLacMedian": 0.6191, "synthetic": 8967.7, "gapAbs": -2389.51, "gapPct": -26.65},
  {"year": 2011, "cuba": 6928.0, "lacMedian": 10967.0, "cubaRelativeToLacMedian": 0.6317, "synthetic": 9089.11, "gapAbs": -2161.11, "gapPct": -23.78},
  {"year": 2012, "cuba": 7138.0, "lacMedian": 11229.98, "cubaRelativeToLacMedian": 0.6356, "synthetic": 9200.68, "gapAbs": -2062.68, "gapPct": -22.42},
  {"year": 2013, "cuba": 7379.0, "lacMedian": 11491.22, "cubaRelativeToLacMedian": 0.6421, "synthetic": 9483.78, "gapAbs": -2104.78, "gapPct": -22.19},
  {"year": 2014, "cuba": 7628.0, "lacMedian": 11584.93, "cubaRelativeToLacMedian": 0.6584, "synthetic": 9774.07, "gapAbs": -2146.07, "gapPct": -21.96},
  {"year": 2015, "cuba": 7889.0, "lacMedian": 11781.28, "cubaRelativeToLacMedian": 0.6696, "synthetic": 9755.02, "gapAbs": -1866.02, "gapPct": -19.13},
  {"year": 2016, "cuba": 7928.05, "lacMedian": 12128.36, "cubaRelativeToLacMedian": 0.6537, "synthetic": 9705.17, "gapAbs": -1777.12, "gapPct": -18.31},
  {"year": 2017, "cuba": 8075.47, "lacMedian": 11760.64, "cubaRelativeToLacMedian": 0.6867, "synthetic": 9425.89, "gapAbs": -1350.42, "gapPct": -14.33},
  {"year": 2018, "cuba": 8262.99, "lacMedian": 11545.13, "cubaRelativeToLacMedian": 0.7157, "synthetic": 9544.97, "gapAbs": -1281.98, "gapPct": -13.43},
  {"year": 2019, "cuba": 8257.78, "lacMedian": 11509.05, "cubaRelativeToLacMedian": 0.7175, "synthetic": 9738.82, "gapAbs": -1481.03, "gapPct": -15.21},
  {"year": 2020, "cuba": 7364.11, "lacMedian": 10066.73, "cubaRelativeToLacMedian": 0.7315, "synthetic": 8803.56, "gapAbs": -1439.45, "gapPct": -16.35},
  {"year": 2021, "cuba": 7485.82, "lacMedian": 10162.11, "cubaRelativeToLacMedian": 0.7366, "synthetic": 9169.78, "gapAbs": -1683.96, "gapPct": -18.36},
  {"year": 2022, "cuba": 7648.7, "lacMedian": 10999.01, "cubaRelativeToLacMedian": 0.6954, "synthetic": 9473.38, "gapAbs": -1824.67, "gapPct": -19.26},
];

export const CUBA_PERIOD_GROWTH_MADDISON: CubaPeriodGrowthRow[] = [
  {"period": "1950–1959", "start": 1950, "end": 1959, "source": "OWID · Maddison Project Database", "cubaCagrPct": 1.46, "lacMedianCagrPct": 2.04, "cubaCumPct": 13.95, "lacMedianCumPct": 19.94, "percentile": 33.3, "n": 24},
  {"period": "1960–1969", "start": 1960, "end": 1969, "source": "OWID · Maddison Project Database", "cubaCagrPct": 0.52, "lacMedianCagrPct": 2.58, "cubaCumPct": 4.78, "lacMedianCumPct": 25.73, "percentile": 8.3, "n": 24},
  {"period": "1970–1979", "start": 1970, "end": 1979, "source": "OWID · Maddison Project Database", "cubaCagrPct": 3.86, "lacMedianCagrPct": 2.71, "cubaCumPct": 40.56, "lacMedianCumPct": 27.25, "percentile": 70.8, "n": 24},
  {"period": "1980–1989", "start": 1980, "end": 1989, "source": "OWID · Maddison Project Database", "cubaCagrPct": 2.19, "lacMedianCagrPct": -0.55, "cubaCumPct": 21.55, "lacMedianCumPct": -4.87, "percentile": 91.7, "n": 24},
  {"period": "1990–1993", "start": 1990, "end": 1993, "source": "OWID · Maddison Project Database", "cubaCagrPct": -17.39, "lacMedianCagrPct": 2.51, "cubaCumPct": -43.61, "lacMedianCumPct": 7.74, "percentile": 0.0, "n": 24},
  {"period": "1994–2008", "start": 1994, "end": 2008, "source": "OWID · Maddison Project Database", "cubaCagrPct": 5.92, "lacMedianCagrPct": 2.39, "cubaCumPct": 123.8, "lacMedianCumPct": 39.23, "percentile": 95.8, "n": 24},
  {"period": "2009–2019", "start": 2009, "end": 2019, "source": "OWID · Maddison Project Database", "cubaCagrPct": 2.83, "lacMedianCagrPct": 1.85, "cubaCumPct": 32.16, "lacMedianCumPct": 20.18, "percentile": 79.2, "n": 24},
  {"period": "2020–2022", "start": 2020, "end": 2022, "source": "OWID · Maddison Project Database", "cubaCagrPct": 1.91, "lacMedianCagrPct": 5.07, "cubaCumPct": 3.86, "lacMedianCumPct": 10.41, "percentile": 12.5, "n": 24},
];

export const CUBA_PERIOD_GROWTH_WB: CubaPeriodGrowthRow[] = [
  {"period": "1971–1979", "start": 1971, "end": 1979, "source": "Banco Mundial · WDI (NY.GDP.MKTP.KD.ZG)", "cubaCagrPct": 6.11, "lacMedianCagrPct": 3.4, "cubaCumPct": 60.75, "lacMedianCumPct": 30.72, "percentile": 72.5, "n": 40},
  {"period": "1980–1989", "start": 1980, "end": 1989, "source": "Banco Mundial · WDI (NY.GDP.MKTP.KD.ZG)", "cubaCagrPct": 4.31, "lacMedianCagrPct": 1.97, "cubaCumPct": 46.24, "lacMedianCumPct": 19.17, "percentile": 72.5, "n": 40},
  {"period": "1990–1993", "start": 1990, "end": 1993, "source": "Banco Mundial · WDI (NY.GDP.MKTP.KD.ZG)", "cubaCagrPct": -13.27, "lacMedianCagrPct": 4.63, "cubaCumPct": -34.77, "lacMedianCumPct": 14.54, "percentile": 0.0, "n": 40},
  {"period": "1994–2000", "start": 1994, "end": 2000, "source": "Banco Mundial · WDI (NY.GDP.MKTP.KD.ZG)", "cubaCagrPct": 4.31, "lacMedianCagrPct": 3.5, "cubaCumPct": 28.85, "lacMedianCumPct": 22.94, "percentile": 55.0, "n": 40},
  {"period": "2001–2010", "start": 2001, "end": 2010, "source": "Banco Mundial · WDI (NY.GDP.MKTP.KD.ZG)", "cubaCagrPct": 5.8, "lacMedianCagrPct": 2.87, "cubaCumPct": 66.1, "lacMedianCumPct": 29.02, "percentile": 92.5, "n": 40},
  {"period": "2011–2019", "start": 2011, "end": 2019, "source": "Banco Mundial · WDI (NY.GDP.MKTP.KD.ZG)", "cubaCagrPct": 2.3, "lacMedianCagrPct": 2.64, "cubaCumPct": 19.95, "lacMedianCumPct": 23.21, "percentile": 47.5, "n": 40},
  {"period": "2020–2020", "start": 2020, "end": 2020, "source": "Banco Mundial · WDI (NY.GDP.MKTP.KD.ZG)", "cubaCagrPct": null, "lacMedianCagrPct": null, "cubaCumPct": -10.95, "lacMedianCumPct": -9.11, "percentile": 42.5, "n": 40},
  {"period": "2021–2024", "start": 2021, "end": 2024, "source": "Banco Mundial · WDI (NY.GDP.MKTP.KD.ZG)", "cubaCagrPct": -0.0, "lacMedianCagrPct": 6.56, "cubaCumPct": -0.01, "lacMedianCumPct": 20.99, "percentile": 2.5, "n": 40},
  {"period": "1990–2024", "start": 1990, "end": 2024, "source": "Banco Mundial · WDI (NY.GDP.MKTP.KD.ZG)", "cubaCagrPct": 1.18, "lacMedianCagrPct": 2.62, "cubaCumPct": 49.11, "lacMedianCumPct": 140.83, "percentile": 22.5, "n": 40},
];

export const CUBA_SYNTHETIC_CONTROL = {
  prePeriod: [
  1950,
  1959
],
  postPeriod: [
  1960,
  2022
],
  outcome: "PIB per cápita (2011 int-$, Maddison)",
  donors: [
  "ARG",
  "BOL",
  "BRA",
  "BRB",
  "CHL",
  "COL",
  "CRI",
  "DMA",
  "DOM",
  "ECU",
  "GTM",
  "HND",
  "HTI",
  "JAM",
  "LCA",
  "MEX",
  "NIC",
  "PAN",
  "PER",
  "PRY",
  "SLV",
  "TTO",
  "URY",
  "VEN"
],
  weights: [
  {
    "code": "GTM",
    "country": "Guatemala",
    "weight": 0.3595
  },
  {
    "code": "DMA",
    "country": "Dominica",
    "weight": 0.3387
  },
  {
    "code": "BOL",
    "country": "Bolivia",
    "weight": 0.2016
  },
  {
    "code": "TTO",
    "country": "Trinidad and Tobago",
    "weight": 0.0743
  },
  {
    "code": "BRA",
    "country": "Brazil",
    "weight": 0.0258
  }
],
  preRmse: 58.69,
  postRmse: 1741.49,
  rmspeRatio: 29.67,
  placeboPValue: 0.52,
  placeboRank: 13,
  nPlacebos: 24,
  placebos: [
  {
    "code": "PAN",
    "country": "Panama",
    "preRmse": 30.6312,
    "postRmse": 6041.8425,
    "ratio": 197.2447,
    "gapPct2022": 166.69
  },
  {
    "code": "DOM",
    "country": "Dominican Republic",
    "preRmse": 12.2173,
    "postRmse": 2326.1879,
    "ratio": 190.4008,
    "gapPct2022": 84.92
  },
  {
    "code": "BRB",
    "country": "Barbados",
    "preRmse": 22.3365,
    "postRmse": 2573.2128,
    "ratio": 115.2023,
    "gapPct2022": -21.1
  },
  {
    "code": "MEX",
    "country": "Mexico",
    "preRmse": 32.9547,
    "postRmse": 3415.2996,
    "ratio": 103.6363,
    "gapPct2022": 54.49
  },
  {
    "code": "HTI",
    "country": "Haiti",
    "preRmse": 55.5992,
    "postRmse": 3921.0641,
    "ratio": 70.5237,
    "gapPct2022": -81.82
  },
  {
    "code": "NIC",
    "country": "Nicaragua",
    "preRmse": 81.0297,
    "postRmse": 4042.0193,
    "ratio": 49.8832,
    "gapPct2022": -54.36
  },
  {
    "code": "BRA",
    "country": "Brazil",
    "preRmse": 44.6247,
    "postRmse": 1817.4388,
    "ratio": 40.7272,
    "gapPct2022": 30.79
  },
  {
    "code": "SLV",
    "country": "El Salvador",
    "preRmse": 15.9913,
    "postRmse": 554.0261,
    "ratio": 34.6454,
    "gapPct2022": 3.42
  },
  {
    "code": "HND",
    "country": "Honduras",
    "preRmse": 56.5602,
    "postRmse": 1951.9009,
    "ratio": 34.5102,
    "gapPct2022": -37.81
  },
  {
    "code": "GTM",
    "country": "Guatemala",
    "preRmse": 61.0319,
    "postRmse": 1964.5591,
    "ratio": 32.1891,
    "gapPct2022": -28.59
  },
  {
    "code": "COL",
    "country": "Colombia",
    "preRmse": 30.871,
    "postRmse": 987.389,
    "ratio": 31.9844,
    "gapPct2022": 25.73
  },
  {
    "code": "PER",
    "country": "Peru",
    "preRmse": 27.4059,
    "postRmse": 853.0998,
    "ratio": 31.1284,
    "gapPct2022": 15.94
  },
  {
    "code": "ECU",
    "country": "Ecuador",
    "preRmse": 28.3168,
    "postRmse": 805.4761,
    "ratio": 28.4452,
    "gapPct2022": -1.86
  },
  {
    "code": "TTO",
    "country": "Trinidad and Tobago",
    "preRmse": 402.8447,
    "postRmse": 10966.542,
    "ratio": 27.2228,
    "gapPct2022": 314.77
  },
  {
    "code": "LCA",
    "country": "Saint Lucia",
    "preRmse": 31.1065,
    "postRmse": 523.9731,
    "ratio": 16.8445,
    "gapPct2022": 5.81
  },
  {
    "code": "JAM",
    "country": "Jamaica",
    "preRmse": 296.9521,
    "postRmse": 4925.1773,
    "ratio": 16.5858,
    "gapPct2022": -49.63
  },
  {
    "code": "PRY",
    "country": "Paraguay",
    "preRmse": 42.9979,
    "postRmse": 691.4267,
    "ratio": 16.0805,
    "gapPct2022": 14.53
  },
  {
    "code": "CHL",
    "country": "Chile",
    "preRmse": 196.3071,
    "postRmse": 3110.3898,
    "ratio": 15.8445,
    "gapPct2022": 33.3
  },
  {
    "code": "CRI",
    "country": "Costa Rica",
    "preRmse": 112.6268,
    "postRmse": 543.3481,
    "ratio": 4.8243,
    "gapPct2022": 10.9
  },
  {
    "code": "URY",
    "country": "Uruguay",
    "preRmse": 452.0468,
    "postRmse": 2008.9099,
    "ratio": 4.444,
    "gapPct2022": 6.28
  },
  {
    "code": "DMA",
    "country": "Dominica",
    "preRmse": 261.2784,
    "postRmse": 1132.9631,
    "ratio": 4.3362,
    "gapPct2022": -15.04
  },
  {
    "code": "ARG",
    "country": "Argentina",
    "preRmse": 369.2849,
    "postRmse": 1184.828,
    "ratio": 3.2084,
    "gapPct2022": 11.38
  },
  {
    "code": "VEN",
    "country": "Venezuela",
    "preRmse": 2330.9148,
    "postRmse": 4308.2434,
    "ratio": 1.8483,
    "gapPct2022": -71.21
  },
  {
    "code": "BOL",
    "country": "Bolivia",
    "preRmse": 278.0326,
    "postRmse": 398.2338,
    "ratio": 1.4323,
    "gapPct2022": 7.44
  }
],
  leaveOneDonorOutGapPct2022Range: [
  -36.5,
  -18.58
],
  leaveOneDonorOutGapPct2022Median: -19.26,
  caveats: [
  "Preperiodo de solo 10 años (1950–1959); posible sobreajuste y pesos concentrados en pocos donantes.",
  "El tratamiento agrupa revolución, nacionalizaciones, embargo, planificación central y subsidios soviéticos.",
  "El placebo en el espacio no es significativo (p≈0,52); la brecha no es atípica frente a la heterogeneidad regional."
],
} as const;

export const CUBA_WB_SERIES: CubaWbYearRow[] = [
  {"year": 1971, "growthPct": 8.58, "growthPctLacMedian": 4.62, "tradePctGdp": 76.81, "tradePctGdpLacMedian": 40.09, "exportsPctGdp": 32.63, "exportsPctGdpLacMedian": 17.65, "importsPctGdp": 44.18, "importsPctGdpLacMedian": 18.83, "gfcfPctGdp": 25.94, "gfcfPctGdpLacMedian": 18.66, "lifeExpectancy": 68.43, "lifeExpectancyLacMedian": 64.49, "fertility": 3.8, "fertilityLacMedian": 5.07, "manufacturingPctGdp": 7.86, "manufacturingPctGdpLacMedian": 18.72, "secondaryEnrollmentPct": 22.84, "secondaryEnrollmentPctLacMedian": 33.02, "gdpPerCapitaUsd": 770.08, "gdpPerCapitaUsdLacMedian": 500.0},
  {"year": 1972, "growthPct": 4.83, "growthPctLacMedian": 5.4, "tradePctGdp": 76.81, "tradePctGdpLacMedian": 40.36, "exportsPctGdp": 32.63, "exportsPctGdpLacMedian": 20.01, "importsPctGdp": 44.18, "importsPctGdpLacMedian": 19.26, "gfcfPctGdp": 25.93, "gfcfPctGdpLacMedian": 19.43, "lifeExpectancy": 68.95, "lifeExpectancyLacMedian": 64.75, "fertility": 3.61, "fertilityLacMedian": 4.91, "manufacturingPctGdp": 7.86, "manufacturingPctGdpLacMedian": 18.51, "secondaryEnrollmentPct": 20.81, "secondaryEnrollmentPctLacMedian": 40.61, "gdpPerCapitaUsd": 891.63, "gdpPerCapitaUsdLacMedian": 583.49},
  {"year": 1973, "growthPct": 3.43, "growthPctLacMedian": 5.55, "tradePctGdp": 76.8, "tradePctGdpLacMedian": 44.45, "exportsPctGdp": 32.62, "exportsPctGdpLacMedian": 21.72, "importsPctGdp": 44.18, "importsPctGdpLacMedian": 19.68, "gfcfPctGdp": 25.92, "gfcfPctGdpLacMedian": 21.71, "lifeExpectancy": 69.35, "lifeExpectancyLacMedian": 65.09, "fertility": 3.4, "fertilityLacMedian": 4.74, "manufacturingPctGdp": 7.86, "manufacturingPctGdpLacMedian": 18.62, "secondaryEnrollmentPct": 22.96, "secondaryEnrollmentPctLacMedian": 43.32, "gdpPerCapitaUsd": 1079.13, "gdpPerCapitaUsdLacMedian": 753.92},
  {"year": 1974, "growthPct": 0.98, "growthPctLacMedian": 5.54, "tradePctGdp": 76.79, "tradePctGdpLacMedian": 54.33, "exportsPctGdp": 32.61, "exportsPctGdpLacMedian": 24.14, "importsPctGdp": 44.17, "importsPctGdpLacMedian": 23.51, "gfcfPctGdp": 25.89, "gfcfPctGdpLacMedian": 23.26, "lifeExpectancy": 69.87, "lifeExpectancyLacMedian": 65.42, "fertility": 3.16, "fertilityLacMedian": 4.58, "manufacturingPctGdp": 7.86, "manufacturingPctGdpLacMedian": 19.88, "secondaryEnrollmentPct": 27.27, "secondaryEnrollmentPctLacMedian": 46.16, "gdpPerCapitaUsd": 1216.74, "gdpPerCapitaUsdLacMedian": 926.58},
  {"year": 1975, "growthPct": 9.48, "growthPctLacMedian": 2.56, "tradePctGdp": 76.83, "tradePctGdpLacMedian": 53.65, "exportsPctGdp": 32.64, "exportsPctGdpLacMedian": 24.73, "importsPctGdp": 44.19, "importsPctGdpLacMedian": 25.46, "gfcfPctGdp": 25.95, "gfcfPctGdpLacMedian": 23.36, "lifeExpectancy": 70.38, "lifeExpectancyLacMedian": 65.91, "fertility": 2.82, "fertilityLacMedian": 4.42, "manufacturingPctGdp": 7.86, "manufacturingPctGdpLacMedian": 18.84, "secondaryEnrollmentPct": 33.82, "secondaryEnrollmentPctLacMedian": 50.45, "gdpPerCapitaUsd": 1374.24, "gdpPerCapitaUsdLacMedian": 936.99},
  {"year": 1976, "growthPct": 5.43, "growthPctLacMedian": 5.2, "tradePctGdp": 76.82, "tradePctGdpLacMedian": 50.31, "exportsPctGdp": 32.63, "exportsPctGdpLacMedian": 22.91, "importsPctGdp": 44.19, "importsPctGdpLacMedian": 28.22, "gfcfPctGdp": 25.99, "gfcfPctGdpLacMedian": 22.15, "lifeExpectancy": 70.88, "lifeExpectancyLacMedian": 66.47, "fertility": 2.51, "fertilityLacMedian": 4.28, "manufacturingPctGdp": 7.86, "manufacturingPctGdpLacMedian": 18.49, "secondaryEnrollmentPct": 45.32, "secondaryEnrollmentPctLacMedian": 56.36, "gdpPerCapitaUsd": 1440.73, "gdpPerCapitaUsdLacMedian": 1026.41},
  {"year": 1977, "growthPct": 8.71, "growthPctLacMedian": 6.11, "tradePctGdp": 76.81, "tradePctGdpLacMedian": 50.71, "exportsPctGdp": 32.63, "exportsPctGdpLacMedian": 24.46, "importsPctGdp": 44.18, "importsPctGdpLacMedian": 28.28, "gfcfPctGdp": 25.92, "gfcfPctGdpLacMedian": 22.05, "lifeExpectancy": 71.41, "lifeExpectancyLacMedian": 66.96, "fertility": 2.21, "fertilityLacMedian": 4.12, "manufacturingPctGdp": 7.86, "manufacturingPctGdpLacMedian": 16.76, "secondaryEnrollmentPct": 55.38, "secondaryEnrollmentPctLacMedian": 55.13, "gdpPerCapitaUsd": 1472.38, "gdpPerCapitaUsdLacMedian": 1119.96},
  {"year": 1978, "growthPct": 6.6, "growthPctLacMedian": 5.71, "tradePctGdp": 76.76, "tradePctGdpLacMedian": 48.74, "exportsPctGdp": 32.61, "exportsPctGdpLacMedian": 21.48, "importsPctGdp": 44.15, "importsPctGdpLacMedian": 29.47, "gfcfPctGdp": 25.82, "gfcfPctGdpLacMedian": 23.03, "lifeExpectancy": 71.89, "lifeExpectancyLacMedian": 67.38, "fertility": 1.88, "fertilityLacMedian": 3.98, "manufacturingPctGdp": 7.85, "manufacturingPctGdpLacMedian": 16.67, "secondaryEnrollmentPct": 60.76, "secondaryEnrollmentPctLacMedian": 51.39, "gdpPerCapitaUsd": 1837.39, "gdpPerCapitaUsdLacMedian": 1203.12},
  {"year": 1979, "growthPct": 1.09, "growthPctLacMedian": 4.94, "tradePctGdp": 76.71, "tradePctGdpLacMedian": 51.57, "exportsPctGdp": 32.56, "exportsPctGdpLacMedian": 24.17, "importsPctGdp": 44.14, "importsPctGdpLacMedian": 27.4, "gfcfPctGdp": 25.77, "gfcfPctGdpLacMedian": 23.97, "lifeExpectancy": 72.27, "lifeExpectancyLacMedian": 67.94, "fertility": 1.77, "fertilityLacMedian": 3.88, "manufacturingPctGdp": 7.84, "manufacturingPctGdpLacMedian": 16.62, "secondaryEnrollmentPct": 67.02, "secondaryEnrollmentPctLacMedian": 52.06, "gdpPerCapitaUsd": 2005.91, "gdpPerCapitaUsdLacMedian": 1258.12},
  {"year": 1980, "growthPct": -4.85, "growthPctLacMedian": 4.61, "tradePctGdp": 77.03, "tradePctGdpLacMedian": 51.03, "exportsPctGdp": 32.75, "exportsPctGdpLacMedian": 24.38, "importsPctGdp": 44.28, "importsPctGdpLacMedian": 25.44, "gfcfPctGdp": 26.27, "gfcfPctGdpLacMedian": 22.59, "lifeExpectancy": 72.6, "lifeExpectancyLacMedian": 67.98, "fertility": 1.64, "fertilityLacMedian": 3.79, "manufacturingPctGdp": 7.88, "manufacturingPctGdpLacMedian": 16.49, "secondaryEnrollmentPct": 78.82, "secondaryEnrollmentPctLacMedian": 50.07, "gdpPerCapitaUsd": 2030.93, "gdpPerCapitaUsdLacMedian": 1597.65},
  {"year": 1981, "growthPct": 19.69, "growthPctLacMedian": 2.28, "tradePctGdp": 76.78, "tradePctGdpLacMedian": 48.42, "exportsPctGdp": 32.58, "exportsPctGdpLacMedian": 21.98, "importsPctGdp": 44.2, "importsPctGdpLacMedian": 25.31, "gfcfPctGdp": 26.15, "gfcfPctGdpLacMedian": 22.7, "lifeExpectancy": 73.0, "lifeExpectancyLacMedian": 68.35, "fertility": 1.59, "fertilityLacMedian": 3.71, "manufacturingPctGdp": 7.89, "manufacturingPctGdpLacMedian": 15.7, "secondaryEnrollmentPct": 79.24, "secondaryEnrollmentPctLacMedian": 59.82, "gdpPerCapitaUsd": 2045.85, "gdpPerCapitaUsdLacMedian": 1752.52},
  {"year": 1982, "growthPct": 8.92, "growthPctLacMedian": -0.08, "tradePctGdp": 76.79, "tradePctGdpLacMedian": 41.55, "exportsPctGdp": 32.64, "exportsPctGdpLacMedian": 18.63, "importsPctGdp": 44.15, "importsPctGdpLacMedian": 25.35, "gfcfPctGdp": 25.6, "gfcfPctGdpLacMedian": 20.14, "lifeExpectancy": 73.44, "lifeExpectancyLacMedian": 68.6, "fertility": 1.78, "fertilityLacMedian": 3.62, "manufacturingPctGdp": 7.84, "manufacturingPctGdpLacMedian": 15.75, "secondaryEnrollmentPct": 79.93, "secondaryEnrollmentPctLacMedian": 56.18, "gdpPerCapitaUsd": 2113.81, "gdpPerCapitaUsdLacMedian": 1629.32},
  {"year": 1983, "growthPct": 5.41, "growthPctLacMedian": 0.5, "tradePctGdp": 76.51, "tradePctGdpLacMedian": 46.77, "exportsPctGdp": 32.53, "exportsPctGdpLacMedian": 22.9, "importsPctGdp": 43.98, "importsPctGdpLacMedian": 23.82, "gfcfPctGdp": 25.34, "gfcfPctGdpLacMedian": 18.82, "lifeExpectancy": 73.56, "lifeExpectancyLacMedian": 68.8, "fertility": 1.8, "fertilityLacMedian": 3.52, "manufacturingPctGdp": 7.82, "manufacturingPctGdpLacMedian": 16.11, "secondaryEnrollmentPct": 77.38, "secondaryEnrollmentPctLacMedian": 58.74, "gdpPerCapitaUsd": 2222.49, "gdpPerCapitaUsdLacMedian": 1619.48},
  {"year": 1984, "growthPct": 7.93, "growthPctLacMedian": 2.82, "tradePctGdp": 76.41, "tradePctGdpLacMedian": 47.25, "exportsPctGdp": 32.31, "exportsPctGdpLacMedian": 22.14, "importsPctGdp": 44.11, "importsPctGdpLacMedian": 24.95, "gfcfPctGdp": 25.5, "gfcfPctGdpLacMedian": 18.25, "lifeExpectancy": 73.55, "lifeExpectancyLacMedian": 69.24, "fertility": 1.77, "fertilityLacMedian": 3.35, "manufacturingPctGdp": 7.76, "manufacturingPctGdpLacMedian": 16.04, "secondaryEnrollmentPct": 79.57, "secondaryEnrollmentPctLacMedian": 61.23, "gdpPerCapitaUsd": 2386.45, "gdpPerCapitaUsdLacMedian": 1615.41},
  {"year": 1985, "growthPct": 1.6, "growthPctLacMedian": 2.0, "tradePctGdp": 78.68, "tradePctGdpLacMedian": 48.92, "exportsPctGdp": 33.71, "exportsPctGdpLacMedian": 26.04, "importsPctGdp": 44.97, "importsPctGdpLacMedian": 23.44, "gfcfPctGdp": 28.76, "gfcfPctGdpLacMedian": 18.47, "lifeExpectancy": 73.46, "lifeExpectancyLacMedian": 69.65, "fertility": 1.77, "fertilityLacMedian": 3.43, "manufacturingPctGdp": 8.07, "manufacturingPctGdpLacMedian": 15.94, "secondaryEnrollmentPct": 80.67, "secondaryEnrollmentPctLacMedian": 63.87, "gdpPerCapitaUsd": 2256.57, "gdpPerCapitaUsdLacMedian": 1568.43},
  {"year": 1986, "growthPct": 0.1, "growthPctLacMedian": 4.98, "tradePctGdp": 75.51, "tradePctGdpLacMedian": 48.23, "exportsPctGdp": 31.73, "exportsPctGdpLacMedian": 23.8, "importsPctGdp": 43.78, "importsPctGdpLacMedian": 25.03, "gfcfPctGdp": 25.54, "gfcfPctGdpLacMedian": 18.21, "lifeExpectancy": 73.56, "lifeExpectancyLacMedian": 69.94, "fertility": 1.78, "fertilityLacMedian": 3.34, "manufacturingPctGdp": 7.95, "manufacturingPctGdpLacMedian": 16.71, "secondaryEnrollmentPct": 82.86, "secondaryEnrollmentPctLacMedian": 62.41, "gdpPerCapitaUsd": 2364.9, "gdpPerCapitaUsdLacMedian": 1805.49},
  {"year": 1987, "growthPct": -2.4, "growthPctLacMedian": 3.73, "tradePctGdp": 76.82, "tradePctGdpLacMedian": 44.36, "exportsPctGdp": 32.9, "exportsPctGdpLacMedian": 20.94, "importsPctGdp": 43.92, "importsPctGdpLacMedian": 24.72, "gfcfPctGdp": 22.85, "gfcfPctGdpLacMedian": 19.78, "lifeExpectancy": 73.6, "lifeExpectancyLacMedian": 69.81, "fertility": 1.8, "fertilityLacMedian": 3.23, "manufacturingPctGdp": 7.59, "manufacturingPctGdpLacMedian": 16.31, "secondaryEnrollmentPct": 84.85, "secondaryEnrollmentPctLacMedian": 65.12, "gdpPerCapitaUsd": 2439.58, "gdpPerCapitaUsdLacMedian": 1947.13},
  {"year": 1988, "growthPct": 3.71, "growthPctLacMedian": 3.7, "tradePctGdp": 75.14, "tradePctGdpLacMedian": 47.58, "exportsPctGdp": 32.03, "exportsPctGdpLacMedian": 20.03, "importsPctGdp": 43.11, "importsPctGdpLacMedian": 26.13, "gfcfPctGdp": 24.02, "gfcfPctGdpLacMedian": 20.73, "lifeExpectancy": 73.72, "lifeExpectancyLacMedian": 70.05, "fertility": 1.85, "fertilityLacMedian": 3.11, "manufacturingPctGdp": 7.74, "manufacturingPctGdpLacMedian": 15.49, "secondaryEnrollmentPct": 87.36, "secondaryEnrollmentPctLacMedian": 63.91, "gdpPerCapitaUsd": 2632.04, "gdpPerCapitaUsdLacMedian": 2209.73},
  {"year": 1989, "growthPct": 0.68, "growthPctLacMedian": 3.7, "tradePctGdp": 75.93, "tradePctGdpLacMedian": 53.43, "exportsPctGdp": 31.16, "exportsPctGdpLacMedian": 30.67, "importsPctGdp": 44.76, "importsPctGdpLacMedian": 27.55, "gfcfPctGdp": 26.33, "gfcfPctGdpLacMedian": 19.98, "lifeExpectancy": 73.69, "lifeExpectancyLacMedian": 70.14, "fertility": 1.83, "fertilityLacMedian": 3.06, "manufacturingPctGdp": 7.46, "manufacturingPctGdpLacMedian": 15.4, "secondaryEnrollmentPct": 90.71, "secondaryEnrollmentPctLacMedian": 65.44, "gdpPerCapitaUsd": 2565.54, "gdpPerCapitaUsdLacMedian": 2263.97},
  {"year": 1990, "growthPct": -2.95, "growthPctLacMedian": 3.64, "tradePctGdp": 71.11, "tradePctGdpLacMedian": 57.71, "exportsPctGdp": 30.24, "exportsPctGdpLacMedian": 24.95, "importsPctGdp": 40.88, "importsPctGdpLacMedian": 31.12, "gfcfPctGdp": 24.8, "gfcfPctGdpLacMedian": 20.15, "lifeExpectancy": 73.82, "lifeExpectancyLacMedian": 70.47, "fertility": 1.81, "fertilityLacMedian": 3.07, "manufacturingPctGdp": 7.14, "manufacturingPctGdpLacMedian": 15.18, "secondaryEnrollmentPct": 92.19, "secondaryEnrollmentPctLacMedian": 75.43, "gdpPerCapitaUsd": 2694.32, "gdpPerCapitaUsdLacMedian": 2469.66},
  {"year": 1991, "growthPct": -10.69, "growthPctLacMedian": 2.5, "tradePctGdp": 51.0, "tradePctGdpLacMedian": 48.44, "exportsPctGdp": 21.93, "exportsPctGdpLacMedian": 21.82, "importsPctGdp": 29.06, "importsPctGdpLacMedian": 29.5, "gfcfPctGdp": 14.0, "gfcfPctGdpLacMedian": 19.11, "lifeExpectancy": 73.76, "lifeExpectancyLacMedian": 70.54, "fertility": 1.66, "fertilityLacMedian": 3.05, "manufacturingPctGdp": 7.82, "manufacturingPctGdpLacMedian": 15.54, "secondaryEnrollmentPct": 92.74, "secondaryEnrollmentPctLacMedian": 60.67, "gdpPerCapitaUsd": 2268.83, "gdpPerCapitaUsdLacMedian": 2451.65},
  {"year": 1992, "growthPct": -11.58, "growthPctLacMedian": 4.42, "tradePctGdp": 35.15, "tradePctGdpLacMedian": 49.11, "exportsPctGdp": 16.92, "exportsPctGdpLacMedian": 20.45, "importsPctGdp": 18.23, "importsPctGdpLacMedian": 29.07, "gfcfPctGdp": 6.54, "gfcfPctGdpLacMedian": 18.93, "lifeExpectancy": 73.85, "lifeExpectancyLacMedian": 70.75, "fertility": 1.56, "fertilityLacMedian": 2.99, "manufacturingPctGdp": 8.92, "manufacturingPctGdpLacMedian": 15.14, "secondaryEnrollmentPct": 91.18, "secondaryEnrollmentPctLacMedian": 71.36, "gdpPerCapitaUsd": 2047.68, "gdpPerCapitaUsdLacMedian": 2759.85},
  {"year": 1993, "growthPct": -14.88, "growthPctLacMedian": 4.78, "tradePctGdp": 28.92, "tradePctGdpLacMedian": 52.91, "exportsPctGdp": 13.19, "exportsPctGdpLacMedian": 20.04, "importsPctGdp": 15.72, "importsPctGdpLacMedian": 34.15, "gfcfPctGdp": 6.39, "gfcfPctGdpLacMedian": 19.69, "lifeExpectancy": 73.87, "lifeExpectancyLacMedian": 71.05, "fertility": 1.49, "fertilityLacMedian": 2.94, "manufacturingPctGdp": 8.95, "manufacturingPctGdpLacMedian": 14.41, "secondaryEnrollmentPct": 88.08, "secondaryEnrollmentPctLacMedian": 62.62, "gdpPerCapitaUsd": 2063.2, "gdpPerCapitaUsdLacMedian": 2832.54},
  {"year": 1994, "growthPct": 0.72, "growthPctLacMedian": 4.22, "tradePctGdp": 27.78, "tradePctGdpLacMedian": 48.86, "exportsPctGdp": 13.24, "exportsPctGdpLacMedian": 20.28, "importsPctGdp": 14.54, "importsPctGdpLacMedian": 25.94, "gfcfPctGdp": 5.24, "gfcfPctGdpLacMedian": 20.77, "lifeExpectancy": 74.09, "lifeExpectancyLacMedian": 71.08, "fertility": 1.47, "fertilityLacMedian": 2.9, "manufacturingPctGdp": 10.73, "manufacturingPctGdpLacMedian": 14.15, "secondaryEnrollmentPct": 83.07, "secondaryEnrollmentPctLacMedian": 67.76, "gdpPerCapitaUsd": 2613.29, "gdpPerCapitaUsdLacMedian": 3095.88},
  {"year": 1995, "growthPct": 2.46, "growthPctLacMedian": 4.19, "tradePctGdp": 29.31, "tradePctGdpLacMedian": 52.21, "exportsPctGdp": 13.4, "exportsPctGdpLacMedian": 22.71, "importsPctGdp": 15.91, "importsPctGdpLacMedian": 28.33, "gfcfPctGdp": 7.01, "gfcfPctGdpLacMedian": 19.8, "lifeExpectancy": 74.35, "lifeExpectancyLacMedian": 71.17, "fertility": 1.48, "fertilityLacMedian": 2.85, "manufacturingPctGdp": 11.45, "manufacturingPctGdpLacMedian": 14.38, "secondaryEnrollmentPct": 79.06, "secondaryEnrollmentPctLacMedian": 65.44, "gdpPerCapitaUsd": 2785.24, "gdpPerCapitaUsdLacMedian": 3390.63},
  {"year": 1996, "growthPct": 7.84, "growthPctLacMedian": 3.54, "tradePctGdp": 32.63, "tradePctGdpLacMedian": 51.89, "exportsPctGdp": 15.31, "exportsPctGdpLacMedian": 23.65, "importsPctGdp": 17.31, "importsPctGdpLacMedian": 30.27, "gfcfPctGdp": 15.9, "gfcfPctGdpLacMedian": 19.9, "lifeExpectancy": 74.69, "lifeExpectancyLacMedian": 71.33, "fertility": 1.46, "fertilityLacMedian": 2.77, "manufacturingPctGdp": 17.65, "manufacturingPctGdpLacMedian": 13.79, "secondaryEnrollmentPct": 82.67, "secondaryEnrollmentPctLacMedian": 66.99, "gdpPerCapitaUsd": 2282.19, "gdpPerCapitaUsdLacMedian": 3267.57},
  {"year": 1997, "growthPct": 2.78, "growthPctLacMedian": 4.98, "tradePctGdp": 32.75, "tradePctGdpLacMedian": 56.05, "exportsPctGdp": 14.92, "exportsPctGdpLacMedian": 24.57, "importsPctGdp": 17.83, "importsPctGdpLacMedian": 33.45, "gfcfPctGdp": 14.95, "gfcfPctGdpLacMedian": 21.03, "lifeExpectancy": 75.06, "lifeExpectancyLacMedian": 71.22, "fertility": 1.59, "fertilityLacMedian": 2.74, "manufacturingPctGdp": 18.31, "manufacturingPctGdpLacMedian": 13.31, "secondaryEnrollmentPct": 82.21, "secondaryEnrollmentPctLacMedian": 69.78, "gdpPerCapitaUsd": 2306.42, "gdpPerCapitaUsdLacMedian": 3628.4},
  {"year": 1998, "growthPct": 0.16, "growthPctLacMedian": 3.87, "tradePctGdp": 32.5, "tradePctGdpLacMedian": 55.42, "exportsPctGdp": 14.25, "exportsPctGdpLacMedian": 23.8, "importsPctGdp": 18.25, "importsPctGdpLacMedian": 34.53, "gfcfPctGdp": 13.2, "gfcfPctGdpLacMedian": 22.73, "lifeExpectancy": 75.41, "lifeExpectancyLacMedian": 71.35, "fertility": 1.62, "fertilityLacMedian": 2.57, "manufacturingPctGdp": 16.9, "manufacturingPctGdpLacMedian": 12.44, "secondaryEnrollmentPct": null, "secondaryEnrollmentPctLacMedian": 53.97, "gdpPerCapitaUsd": 2332.31, "gdpPerCapitaUsdLacMedian": 3838.91},
  {"year": 1999, "growthPct": 6.19, "growthPctLacMedian": 2.69, "tradePctGdp": 31.87, "tradePctGdpLacMedian": 57.84, "exportsPctGdp": 14.54, "exportsPctGdpLacMedian": 25.39, "importsPctGdp": 17.33, "importsPctGdpLacMedian": 32.23, "gfcfPctGdp": 11.86, "gfcfPctGdpLacMedian": 20.89, "lifeExpectancy": 75.72, "lifeExpectancyLacMedian": 71.53, "fertility": 1.64, "fertilityLacMedian": 2.48, "manufacturingPctGdp": 16.61, "manufacturingPctGdpLacMedian": 12.13, "secondaryEnrollmentPct": 79.65, "secondaryEnrollmentPctLacMedian": 80.98, "gdpPerCapitaUsd": 2561.78, "gdpPerCapitaUsdLacMedian": 3820.65},
  {"year": 2000, "growthPct": 5.91, "growthPctLacMedian": 3.57, "tradePctGdp": 31.08, "tradePctGdpLacMedian": 63.35, "exportsPctGdp": 14.13, "exportsPctGdpLacMedian": 28.48, "importsPctGdp": 16.95, "importsPctGdpLacMedian": 32.13, "gfcfPctGdp": 12.5, "gfcfPctGdpLacMedian": 19.63, "lifeExpectancy": 75.92, "lifeExpectancyLacMedian": 72.09, "fertility": 1.61, "fertilityLacMedian": 2.41, "manufacturingPctGdp": 16.42, "manufacturingPctGdpLacMedian": 12.77, "secondaryEnrollmentPct": 81.88, "secondaryEnrollmentPctLacMedian": 77.69, "gdpPerCapitaUsd": 2751.38, "gdpPerCapitaUsdLacMedian": 3975.09},
  {"year": 2001, "growthPct": 3.19, "growthPctLacMedian": 1.68, "tradePctGdp": 29.36, "tradePctGdpLacMedian": 64.02, "exportsPctGdp": 13.23, "exportsPctGdpLacMedian": 28.14, "importsPctGdp": 16.13, "importsPctGdpLacMedian": 35.2, "gfcfPctGdp": 11.46, "gfcfPctGdpLacMedian": 19.98, "lifeExpectancy": 76.43, "lifeExpectancyLacMedian": 71.86, "fertility": 1.59, "fertilityLacMedian": 2.4, "manufacturingPctGdp": 16.07, "manufacturingPctGdpLacMedian": 13.2, "secondaryEnrollmentPct": 84.37, "secondaryEnrollmentPctLacMedian": 75.79, "gdpPerCapitaUsd": 2842.97, "gdpPerCapitaUsdLacMedian": 4317.34},
  {"year": 2002, "growthPct": 1.42, "growthPctLacMedian": 2.0, "tradePctGdp": 24.73, "tradePctGdpLacMedian": 65.92, "exportsPctGdp": 11.53, "exportsPctGdpLacMedian": 28.38, "importsPctGdp": 13.2, "importsPctGdpLacMedian": 34.1, "gfcfPctGdp": 9.2, "gfcfPctGdpLacMedian": 19.89, "lifeExpectancy": 76.77, "lifeExpectancyLacMedian": 72.82, "fertility": 1.65, "fertilityLacMedian": 2.3, "manufacturingPctGdp": 15.36, "manufacturingPctGdpLacMedian": 13.3, "secondaryEnrollmentPct": 88.6, "secondaryEnrollmentPctLacMedian": 79.33, "gdpPerCapitaUsd": 3005.21, "gdpPerCapitaUsdLacMedian": 4090.59},
  {"year": 2003, "growthPct": 3.79, "growthPctLacMedian": 3.18, "tradePctGdp": 26.59, "tradePctGdpLacMedian": 67.0, "exportsPctGdp": 12.95, "exportsPctGdpLacMedian": 27.43, "importsPctGdp": 13.64, "importsPctGdpLacMedian": 35.25, "gfcfPctGdp": 8.5, "gfcfPctGdpLacMedian": 18.97, "lifeExpectancy": 77.41, "lifeExpectancyLacMedian": 72.31, "fertility": 1.63, "fertilityLacMedian": 2.24, "manufacturingPctGdp": 14.23, "manufacturingPctGdpLacMedian": 13.41, "secondaryEnrollmentPct": 91.79, "secondaryEnrollmentPctLacMedian": 82.16, "gdpPerCapitaUsd": 3202.78, "gdpPerCapitaUsdLacMedian": 4173.15},
  {"year": 2004, "growthPct": 5.77, "growthPctLacMedian": 4.6, "tradePctGdp": 31.31, "tradePctGdpLacMedian": 69.89, "exportsPctGdp": 16.02, "exportsPctGdpLacMedian": 32.11, "importsPctGdp": 15.29, "importsPctGdpLacMedian": 37.79, "gfcfPctGdp": 8.8, "gfcfPctGdpLacMedian": 18.93, "lifeExpectancy": 77.33, "lifeExpectancyLacMedian": 72.75, "fertility": 1.55, "fertilityLacMedian": 2.2, "manufacturingPctGdp": 13.78, "manufacturingPctGdpLacMedian": 14.13, "secondaryEnrollmentPct": 91.12, "secondaryEnrollmentPctLacMedian": 83.61, "gdpPerCapitaUsd": 3399.22, "gdpPerCapitaUsdLacMedian": 4431.01},
  {"year": 2005, "growthPct": 11.2, "growthPctLacMedian": 3.97, "tradePctGdp": 39.36, "tradePctGdpLacMedian": 70.68, "exportsPctGdp": 21.02, "exportsPctGdpLacMedian": 34.09, "importsPctGdp": 18.34, "importsPctGdpLacMedian": 39.54, "gfcfPctGdp": 10.77, "gfcfPctGdpLacMedian": 19.51, "lifeExpectancy": 77.54, "lifeExpectancyLacMedian": 73.16, "fertility": 1.49, "fertilityLacMedian": 2.24, "manufacturingPctGdp": 13.89, "manufacturingPctGdpLacMedian": 13.19, "secondaryEnrollmentPct": 92.37, "secondaryEnrollmentPctLacMedian": 84.69, "gdpPerCapitaUsd": 3786.34, "gdpPerCapitaUsdLacMedian": 5157.39},
  {"year": 2006, "growthPct": 12.07, "growthPctLacMedian": 4.81, "tradePctGdp": 37.19, "tradePctGdpLacMedian": 74.12, "exportsPctGdp": 18.71, "exportsPctGdpLacMedian": 37.01, "importsPctGdp": 18.47, "importsPctGdpLacMedian": 40.51, "gfcfPctGdp": 11.73, "gfcfPctGdpLacMedian": 21.13, "lifeExpectancy": 77.41, "lifeExpectancyLacMedian": 73.46, "fertility": 1.4, "fertilityLacMedian": 2.1, "manufacturingPctGdp": 13.42, "manufacturingPctGdpLacMedian": 11.51, "secondaryEnrollmentPct": 93.15, "secondaryEnrollmentPctLacMedian": 83.67, "gdpPerCapitaUsd": 4329.98, "gdpPerCapitaUsdLacMedian": 5901.76},
  {"year": 2007, "growthPct": 7.26, "growthPctLacMedian": 5.08, "tradePctGdp": 37.97, "tradePctGdpLacMedian": 77.3, "exportsPctGdp": 20.34, "exportsPctGdpLacMedian": 38.79, "importsPctGdp": 17.63, "importsPctGdpLacMedian": 39.32, "gfcfPctGdp": 10.18, "gfcfPctGdpLacMedian": 22.19, "lifeExpectancy": 77.55, "lifeExpectancyLacMedian": 73.46, "fertility": 1.44, "fertilityLacMedian": 2.15, "manufacturingPctGdp": 14.51, "manufacturingPctGdpLacMedian": 11.03, "secondaryEnrollmentPct": 93.15, "secondaryEnrollmentPctLacMedian": 87.41, "gdpPerCapitaUsd": 4807.44, "gdpPerCapitaUsdLacMedian": 6661.79},
  {"year": 2008, "growthPct": 4.12, "growthPctLacMedian": 3.34, "tradePctGdp": 44.92, "tradePctGdpLacMedian": 80.73, "exportsPctGdp": 20.57, "exportsPctGdpLacMedian": 39.15, "importsPctGdp": 24.35, "importsPctGdpLacMedian": 39.78, "gfcfPctGdp": 14.84, "gfcfPctGdpLacMedian": 23.46, "lifeExpectancy": 77.59, "lifeExpectancyLacMedian": 73.44, "fertility": 1.58, "fertilityLacMedian": 2.15, "manufacturingPctGdp": 14.66, "manufacturingPctGdpLacMedian": 10.57, "secondaryEnrollmentPct": 93.17, "secondaryEnrollmentPctLacMedian": 88.16, "gdpPerCapitaUsd": 4986.12, "gdpPerCapitaUsdLacMedian": 7397.9},
  {"year": 2009, "growthPct": 1.45, "growthPctLacMedian": -1.67, "tradePctGdp": 32.91, "tradePctGdpLacMedian": 67.66, "exportsPctGdp": 17.46, "exportsPctGdpLacMedian": 34.09, "importsPctGdp": 15.45, "importsPctGdpLacMedian": 33.29, "gfcfPctGdp": 10.94, "gfcfPctGdpLacMedian": 20.29, "lifeExpectancy": 77.58, "lifeExpectancyLacMedian": 73.46, "fertility": 1.68, "fertilityLacMedian": 2.1, "manufacturingPctGdp": 14.98, "manufacturingPctGdpLacMedian": 10.94, "secondaryEnrollmentPct": 92.1, "secondaryEnrollmentPctLacMedian": 90.17, "gdpPerCapitaUsd": 5089.24, "gdpPerCapitaUsdLacMedian": 7796.93},
  {"year": 2010, "growthPct": 2.39, "growthPctLacMedian": 2.88, "tradePctGdp": 40.29, "tradePctGdpLacMedian": 71.63, "exportsPctGdp": 22.57, "exportsPctGdpLacMedian": 33.89, "importsPctGdp": 17.72, "importsPctGdpLacMedian": 36.53, "gfcfPctGdp": 10.07, "gfcfPctGdpLacMedian": 23.24, "lifeExpectancy": 77.88, "lifeExpectancyLacMedian": 73.72, "fertility": 1.67, "fertilityLacMedian": 2.14, "manufacturingPctGdp": 15.63, "manufacturingPctGdpLacMedian": 10.58, "secondaryEnrollmentPct": 92.41, "secondaryEnrollmentPctLacMedian": 91.6, "gdpPerCapitaUsd": 5272.27, "gdpPerCapitaUsdLacMedian": 8331.46},
  {"year": 2011, "growthPct": 2.8, "growthPctLacMedian": 3.97, "tradePctGdp": 46.96, "tradePctGdpLacMedian": 72.48, "exportsPctGdp": 25.1, "exportsPctGdpLacMedian": 36.11, "importsPctGdp": 21.86, "importsPctGdpLacMedian": 37.98, "gfcfPctGdp": 8.47, "gfcfPctGdpLacMedian": 23.0, "lifeExpectancy": 78.05, "lifeExpectancyLacMedian": 73.92, "fertility": 1.73, "fertilityLacMedian": 2.08, "manufacturingPctGdp": 15.34, "manufacturingPctGdpLacMedian": 9.91, "secondaryEnrollmentPct": 92.22, "secondaryEnrollmentPctLacMedian": 93.08, "gdpPerCapitaUsd": 6104.46, "gdpPerCapitaUsdLacMedian": 9469.34},
  {"year": 2012, "growthPct": 3.01, "growthPctLacMedian": 2.78, "tradePctGdp": 45.87, "tradePctGdpLacMedian": 68.16, "exportsPctGdp": 25.51, "exportsPctGdpLacMedian": 33.85, "importsPctGdp": 20.36, "importsPctGdpLacMedian": 36.69, "gfcfPctGdp": 8.58, "gfcfPctGdpLacMedian": 22.92, "lifeExpectancy": 78.16, "lifeExpectancyLacMedian": 74.13, "fertility": 1.67, "fertilityLacMedian": 2.06, "manufacturingPctGdp": 16.1, "manufacturingPctGdpLacMedian": 10.21, "secondaryEnrollmentPct": 90.93, "secondaryEnrollmentPctLacMedian": 92.22, "gdpPerCapitaUsd": 6470.84, "gdpPerCapitaUsdLacMedian": 10127.0},
  {"year": 2013, "growthPct": 2.75, "growthPctLacMedian": 2.79, "tradePctGdp": 44.32, "tradePctGdpLacMedian": 65.14, "exportsPctGdp": 24.1, "exportsPctGdpLacMedian": 32.09, "importsPctGdp": 20.22, "importsPctGdpLacMedian": 34.66, "gfcfPctGdp": 9.39, "gfcfPctGdpLacMedian": 22.11, "lifeExpectancy": 78.03, "lifeExpectancyLacMedian": 74.59, "fertility": 1.68, "fertilityLacMedian": 2.08, "manufacturingPctGdp": 15.73, "manufacturingPctGdpLacMedian": 9.99, "secondaryEnrollmentPct": 91.33, "secondaryEnrollmentPctLacMedian": 91.47, "gdpPerCapitaUsd": 6828.36, "gdpPerCapitaUsdLacMedian": 9577.22},
  {"year": 2014, "growthPct": 1.05, "growthPctLacMedian": 2.38, "tradePctGdp": 39.27, "tradePctGdpLacMedian": 67.36, "exportsPctGdp": 22.08, "exportsPctGdpLacMedian": 34.23, "importsPctGdp": 17.19, "importsPctGdpLacMedian": 33.72, "gfcfPctGdp": 7.61, "gfcfPctGdpLacMedian": 22.18, "lifeExpectancy": 77.83, "lifeExpectancyLacMedian": 74.82, "fertility": 1.66, "fertilityLacMedian": 2.03, "manufacturingPctGdp": 15.09, "manufacturingPctGdpLacMedian": 9.92, "secondaryEnrollmentPct": 96.77, "secondaryEnrollmentPctLacMedian": 95.82, "gdpPerCapitaUsd": 7146.7, "gdpPerCapitaUsdLacMedian": 10478.16},
  {"year": 2015, "growthPct": 4.44, "growthPctLacMedian": 1.79, "tradePctGdp": 31.61, "tradePctGdpLacMedian": 67.42, "exportsPctGdp": 17.15, "exportsPctGdpLacMedian": 32.52, "importsPctGdp": 14.47, "importsPctGdpLacMedian": 32.97, "gfcfPctGdp": 9.39, "gfcfPctGdpLacMedian": 21.88, "lifeExpectancy": 77.75, "lifeExpectancyLacMedian": 75.04, "fertility": 1.69, "fertilityLacMedian": 2.04, "manufacturingPctGdp": 14.91, "manufacturingPctGdpLacMedian": 10.4, "secondaryEnrollmentPct": 97.01, "secondaryEnrollmentPctLacMedian": 98.27, "gdpPerCapitaUsd": 7727.92, "gdpPerCapitaUsdLacMedian": 8936.2},
  {"year": 2016, "growthPct": 0.51, "growthPctLacMedian": 2.31, "tradePctGdp": 27.27, "tradePctGdpLacMedian": 64.67, "exportsPctGdp": 14.98, "exportsPctGdpLacMedian": 31.23, "importsPctGdp": 12.29, "importsPctGdpLacMedian": 31.42, "gfcfPctGdp": 9.56, "gfcfPctGdpLacMedian": 20.25, "lifeExpectancy": 77.57, "lifeExpectancyLacMedian": 75.01, "fertility": 1.6, "fertilityLacMedian": 1.97, "manufacturingPctGdp": 13.85, "manufacturingPctGdpLacMedian": 10.79, "secondaryEnrollmentPct": 98.72, "secondaryEnrollmentPctLacMedian": 95.36, "gdpPerCapitaUsd": 8110.56, "gdpPerCapitaUsdLacMedian": 9097.92},
  {"year": 2017, "growthPct": 1.81, "growthPctLacMedian": 2.4, "tradePctGdp": 26.22, "tradePctGdpLacMedian": 68.29, "exportsPctGdp": 14.55, "exportsPctGdpLacMedian": 32.76, "importsPctGdp": 11.67, "importsPctGdpLacMedian": 32.91, "gfcfPctGdp": 10.3, "gfcfPctGdpLacMedian": 20.71, "lifeExpectancy": 77.3, "lifeExpectancyLacMedian": 74.98, "fertility": 1.58, "fertilityLacMedian": 1.82, "manufacturingPctGdp": 13.5, "manufacturingPctGdpLacMedian": 10.27, "secondaryEnrollmentPct": 99.93, "secondaryEnrollmentPctLacMedian": 98.51, "gdpPerCapitaUsd": 8610.61, "gdpPerCapitaUsdLacMedian": 9751.43},
  {"year": 2018, "growthPct": 2.25, "growthPctLacMedian": 2.54, "tradePctGdp": 27.08, "tradePctGdpLacMedian": 71.95, "exportsPctGdp": 14.52, "exportsPctGdpLacMedian": 35.1, "importsPctGdp": 12.56, "importsPctGdpLacMedian": 35.22, "gfcfPctGdp": 12.03, "gfcfPctGdpLacMedian": 22.4, "lifeExpectancy": 77.43, "lifeExpectancyLacMedian": 74.96, "fertility": 1.61, "fertilityLacMedian": 1.74, "manufacturingPctGdp": 12.81, "manufacturingPctGdpLacMedian": 10.53, "secondaryEnrollmentPct": 100.8, "secondaryEnrollmentPctLacMedian": 100.37, "gdpPerCapitaUsd": 8911.46, "gdpPerCapitaUsdLacMedian": 10083.02},
  {"year": 2019, "growthPct": -0.16, "growthPctLacMedian": 1.59, "tradePctGdp": 22.82, "tradePctGdpLacMedian": 66.9, "exportsPctGdp": 12.21, "exportsPctGdpLacMedian": 34.42, "importsPctGdp": 10.61, "importsPctGdpLacMedian": 33.85, "gfcfPctGdp": 11.49, "gfcfPctGdpLacMedian": 20.91, "lifeExpectancy": 77.41, "lifeExpectancyLacMedian": 74.97, "fertility": 1.54, "fertilityLacMedian": 1.72, "manufacturingPctGdp": 12.48, "manufacturingPctGdpLacMedian": 10.33, "secondaryEnrollmentPct": 101.7, "secondaryEnrollmentPctLacMedian": 100.3, "gdpPerCapitaUsd": 9232.26, "gdpPerCapitaUsdLacMedian": 10162.77},
  {"year": 2020, "growthPct": -10.95, "growthPctLacMedian": -9.11, "tradePctGdp": 15.68, "tradePctGdpLacMedian": 58.96, "exportsPctGdp": 8.17, "exportsPctGdpLacMedian": 28.76, "importsPctGdp": 7.51, "importsPctGdpLacMedian": 29.63, "gfcfPctGdp": 9.87, "gfcfPctGdpLacMedian": 18.32, "lifeExpectancy": 77.41, "lifeExpectancyLacMedian": 72.99, "fertility": 1.49, "fertilityLacMedian": 1.69, "manufacturingPctGdp": 11.2, "manufacturingPctGdpLacMedian": 9.71, "secondaryEnrollmentPct": 102.69, "secondaryEnrollmentPctLacMedian": 99.86, "gdpPerCapitaUsd": 9605.28, "gdpPerCapitaUsdLacMedian": 8535.6},
  {"year": 2021, "growthPct": 1.25, "growthPctLacMedian": 8.03, "tradePctGdp": 80.02, "tradePctGdpLacMedian": 65.65, "exportsPctGdp": 34.89, "exportsPctGdpLacMedian": 31.97, "importsPctGdp": 45.13, "importsPctGdpLacMedian": 34.27, "gfcfPctGdp": 23.81, "gfcfPctGdpLacMedian": 20.84, "lifeExpectancy": 73.2, "lifeExpectancyLacMedian": 71.76, "fertility": 1.43, "fertilityLacMedian": 1.68, "manufacturingPctGdp": 10.54, "manufacturingPctGdpLacMedian": 10.47, "secondaryEnrollmentPct": 100.28, "secondaryEnrollmentPctLacMedian": 98.08, "gdpPerCapitaUsd": null, "gdpPerCapitaUsdLacMedian": 10087.46},
  {"year": 2022, "growthPct": 1.77, "growthPctLacMedian": 5.66, "tradePctGdp": 93.86, "tradePctGdpLacMedian": 75.23, "exportsPctGdp": 40.49, "exportsPctGdpLacMedian": 34.4, "importsPctGdp": 53.37, "importsPctGdpLacMedian": 38.8, "gfcfPctGdp": 18.29, "gfcfPctGdpLacMedian": 19.99, "lifeExpectancy": 77.63, "lifeExpectancyLacMedian": 74.87, "fertility": 1.41, "fertilityLacMedian": 1.66, "manufacturingPctGdp": 10.74, "manufacturingPctGdpLacMedian": 10.82, "secondaryEnrollmentPct": 104.41, "secondaryEnrollmentPctLacMedian": 97.61, "gdpPerCapitaUsd": null, "gdpPerCapitaUsdLacMedian": 11405.79},
  {"year": 2023, "growthPct": -1.93, "growthPctLacMedian": 3.44, "tradePctGdp": 120.53, "tradePctGdpLacMedian": 60.68, "exportsPctGdp": 45.63, "exportsPctGdpLacMedian": 28.79, "importsPctGdp": 74.91, "importsPctGdpLacMedian": 31.71, "gfcfPctGdp": 21.42, "gfcfPctGdpLacMedian": 19.11, "lifeExpectancy": 78.08, "lifeExpectancyLacMedian": 75.2, "fertility": 1.44, "fertilityLacMedian": 1.65, "manufacturingPctGdp": 11.08, "manufacturingPctGdpLacMedian": 10.4, "secondaryEnrollmentPct": 96.32, "secondaryEnrollmentPctLacMedian": 94.6, "gdpPerCapitaUsd": null, "gdpPerCapitaUsdLacMedian": 12515.52},
  {"year": 2024, "growthPct": -1.06, "growthPctLacMedian": 3.26, "tradePctGdp": 124.86, "tradePctGdpLacMedian": 63.96, "exportsPctGdp": 42.47, "exportsPctGdpLacMedian": 32.66, "importsPctGdp": 82.39, "importsPctGdpLacMedian": 31.42, "gfcfPctGdp": 24.21, "gfcfPctGdpLacMedian": 19.68, "lifeExpectancy": 78.26, "lifeExpectancyLacMedian": 75.37, "fertility": 1.45, "fertilityLacMedian": 1.63, "manufacturingPctGdp": 10.68, "manufacturingPctGdpLacMedian": 10.23, "secondaryEnrollmentPct": 92.37, "secondaryEnrollmentPctLacMedian": 95.29, "gdpPerCapitaUsd": null, "gdpPerCapitaUsdLacMedian": 12974.26},
];

export const CUBA_SOCIAL = {
  "lifeExpectancy": {
    "cuba": {
      "1960": 63.32,
      "1970": 67.94,
      "1980": 72.6,
      "1989": 73.69,
      "2000": 75.92,
      "2010": 77.88,
      "2019": 77.41,
      "2020": 77.41,
      "2021": 73.2,
      "2024": 78.26
    },
    "lacMedian": {
      "1960": 58.57,
      "1970": 64.07,
      "1980": 67.98,
      "1989": 70.14,
      "2000": 72.09,
      "2010": 73.72,
      "2019": 74.97,
      "2020": 72.99,
      "2021": 71.76,
      "2024": 75.37
    }
  },
  "fertility": {
    "cuba": {
      "1960": 4.13,
      "1970": 3.98,
      "1980": 1.64,
      "1989": 1.83,
      "2000": 1.61,
      "2010": 1.67,
      "2019": 1.54,
      "2020": 1.49,
      "2021": 1.43,
      "2024": 1.45
    },
    "lacMedian": {
      "1960": 6.27,
      "1970": 5.25,
      "1980": 3.79,
      "1989": 3.06,
      "2000": 2.41,
      "2010": 2.14,
      "2019": 1.72,
      "2020": 1.69,
      "2021": 1.68,
      "2024": 1.63
    }
  },
  "secondaryEnrollmentPct": {
    "cuba": {
      "1960": null,
      "1970": null,
      "1980": 78.82,
      "1989": 90.71,
      "2000": 81.88,
      "2010": 92.41,
      "2019": 101.7,
      "2020": 102.69,
      "2021": 100.28,
      "2024": 92.37
    },
    "lacMedian": {
      "1960": null,
      "1970": 24.8,
      "1980": 50.07,
      "1989": 65.44,
      "2000": 77.69,
      "2010": 91.6,
      "2019": 100.3,
      "2020": 99.86,
      "2021": 98.08,
      "2024": 95.29
    }
  }
} as const;

export const CUBA_TRADE_INVESTMENT = {
  "tradeOpennessPctGdp": {
    "cubaAvg": {
      "1970–1979": 76.79,
      "1980–1989": 76.56,
      "1990–1993": 46.54,
      "1994–2000": 31.13,
      "2001–2008": 33.93,
      "2009–2019": 34.97
    },
    "lacMedianAvg": {
      "1970–1979": 47.06,
      "1980–1989": 47.75,
      "1990–1993": 52.04,
      "1994–2000": 55.09,
      "2001–2008": 71.21,
      "2009–2019": 68.33
    },
    "note": "Media de % del PIB. Se excluye 2021–2024 por ruptura contable del denominador (unificación monetaria)."
  },
  "gfcfPctGdp": {
    "cubaAvg": {
      "1970–1979": 25.91,
      "1980–1989": 25.64,
      "1990–1993": 12.93,
      "1994–2000": 11.52,
      "2001–2008": 10.69,
      "2009–2019": 9.8
    },
    "lacMedianAvg": {
      "1970–1979": 21.73,
      "1980–1989": 19.97,
      "1990–1993": 19.47,
      "1994–2000": 20.68,
      "2001–2008": 20.51,
      "2009–2019": 21.81
    },
    "note": "Formación bruta de capital fijo (% del PIB). Se excluye 2021–2024 por la misma ruptura."
  },
  "keyYearsCuba": {
    "1970": {
      "tradePctGdp": 76.81,
      "exportsPctGdp": 32.63,
      "importsPctGdp": 44.18,
      "gfcfPctGdp": 25.93
    },
    "1980": {
      "tradePctGdp": 77.03,
      "exportsPctGdp": 32.75,
      "importsPctGdp": 44.28,
      "gfcfPctGdp": 26.27
    },
    "1989": {
      "tradePctGdp": 75.93,
      "exportsPctGdp": 31.16,
      "importsPctGdp": 44.76,
      "gfcfPctGdp": 26.33
    },
    "1993": {
      "tradePctGdp": 28.92,
      "exportsPctGdp": 13.19,
      "importsPctGdp": 15.72,
      "gfcfPctGdp": 6.39
    },
    "1994": {
      "tradePctGdp": 27.78,
      "exportsPctGdp": 13.24,
      "importsPctGdp": 14.54,
      "gfcfPctGdp": 5.24
    },
    "2000": {
      "tradePctGdp": 31.08,
      "exportsPctGdp": 14.13,
      "importsPctGdp": 16.95,
      "gfcfPctGdp": 12.5
    },
    "2008": {
      "tradePctGdp": 44.92,
      "exportsPctGdp": 20.57,
      "importsPctGdp": 24.35,
      "gfcfPctGdp": 14.84
    },
    "2010": {
      "tradePctGdp": 40.29,
      "exportsPctGdp": 22.57,
      "importsPctGdp": 17.72,
      "gfcfPctGdp": 10.07
    },
    "2019": {
      "tradePctGdp": 22.82,
      "exportsPctGdp": 12.21,
      "importsPctGdp": 10.61,
      "gfcfPctGdp": 11.49
    },
    "2020": {
      "tradePctGdp": 15.68,
      "exportsPctGdp": 8.17,
      "importsPctGdp": 7.51,
      "gfcfPctGdp": 9.87
    },
    "2021": {
      "tradePctGdp": 80.02,
      "exportsPctGdp": 34.89,
      "importsPctGdp": 45.13,
      "gfcfPctGdp": 23.81
    },
    "2024": {
      "tradePctGdp": 124.86,
      "exportsPctGdp": 42.47,
      "importsPctGdp": 82.39,
      "gfcfPctGdp": 24.21
    }
  }
} as const;

export const CUBA_REGIONAL_COMOVEMENT = {
  "pearsonGrowthVsLacMedian1971_2024": 0.187,
  "spearmanGrowthVsLacMedian1971_2024": 0.06,
  "permutationPValue": 0.167,
  "n": 54,
  "stdCuba": 5.88,
  "stdLacMedian": 2.39,
  "interpretation": "Comovimiento débil con la mediana regional; el crecimiento cubano tiene mayor volatilidad propia. Correlación no implica causalidad."
} as const;

export const CUBA_HISTORICAL_CONTEXT: CubaHistoricalEvent[] = [
  {
  "period": "1959–1961",
  "event": "Revolución cubana y nacionalizaciones de la propiedad privada y de empresas extranjeras."
  },
  {
  "period": "1960–1962",
  "event": "EE. UU. impone un embargo comercial (1960) y lo amplía a un embargo casi total (1962)."
  },
  {
  "period": "1972–1990",
  "event": "Integración de Cuba en el COMECON; el comercio y los subsidios soviéticos sostienen la economía."
  },
  {
  "period": "1989–1991",
  "event": "Caída del bloque soviético y fin de los subsidios; colapso del comercio exterior."
  },
  {
  "period": "1990–1993",
  "event": "Periodo Especial: contracción del PIB, escasez y caída de la inversión."
  },
  {
  "period": "1992 y 1996",
  "event": "Ley Torricelli (1992) y Ley Helms-Burton (1996): endurecimiento del embargo de EE. UU., ya iniciado el colapso."
  },
  {
  "period": "1993–1994",
  "event": "Reformas internas: legalización del dólar, trabajo por cuenta propia y apertura a inversión extranjera y turismo."
  },
  {
  "period": "2000s–2010s",
  "event": "Apoyo externo de Venezuela (Petrocaribe, 2005) y auge de remesas y turismo; crecimiento alto en 2001–2010."
  },
  {
  "period": "2008–2011",
  "event": "Reformas de Raúl Castro: Lineamientos económicos y ampliación del sector privado."
  },
  {
  "period": "2019–2024",
  "event": "COVID-19, unificación monetaria (2021), protestas (2021) y estancamiento económico."
  }
];

export const CUBA_HISTORICAL_CONTEXT_NOTE =
  "Contexto histórico documentado; no proviene de los datasets cuantitativos y no se usa como variable en el análisis.";

export const CUBA_FINDINGS: CubaFinding[] = [
  {
    "id": 1,
    "title": "Trayectoria relativa: de cerca de la mediana regional en 1950 a ~70% en 2022",
    "detail": "El PIB per cápita de Cuba (Maddison) pasó de 2638 en 1950 a 7649 en 2022. Frente a la mediana de 24 países de América Latina y el Caribe, el ratio cayó de 0.88 en 1950 a 0.70 en 2022, con un mínimo de 0.40 en 1993.",
    "evidence": "OWID · Maddison Project Database 2023 (GDP per capita, 2011 int-$), 1950–2022."
  },
  {
    "id": 2,
    "title": "El mayor colapso coincide con la pérdida del bloque soviético, no con el inicio del embargo",
    "detail": "El PIB per cápita cayó un 47% entre 1989 y 1993 según Maddison (Banco Mundial: 34.8% acumulado en 1990–1993). En ese mismo periodo la mediana regional creció (+7,7% acumulado 1990–1993 según Maddison); el embargo de EE. UU. era anterior (1960–1962) y sus endurecimientos legales de 1992 y 1996 llegaron después del inicio del colapso.",
    "evidence": "Maddison 1950–2022; Banco Mundial WDI NY.GDP.MKTP.KD.ZG 1990–1993."
  },
  {
    "id": 3,
    "title": "El control sintético muestra una brecha conjunta, no una atribución al bloqueo o a la política interna",
    "detail": "Frente a un contrafactual sintético construido con 24 países latinoamericanos y caribeños (ajuste 1950–1959: RMSE 59 int-$, ~2% del nivel), Cuba terminó 2022 un 19.3% por debajo (brecha máxima en 1993: -50.6%). Sin embargo, la prueba de placebo en el espacio da p=0.52 (puesto 13 de 25): la brecha no es atípica frente a la heterogeneidad de la región, y el 'tratamiento' agrupa revolución, embargo, planificación central y subsidios soviéticos.",
    "evidence": "Control sintético propio sobre Maddison; pesos en scm_weights.csv; placebos en scm_placebos.csv."
  },
  {
    "id": 4,
    "title": "Los periodos de crecimiento alto coexisten con apoyos externos y con reformas internas",
    "detail": "Cuba creció por encima de la mediana regional en 1971–1989 (percentil 85) y 2001–2010 (percentil 92 según WDI), pero quedó en el percentil 0 en 1990–1993 y en el 2 en 2021–2024. La apertura comercial cayó de ~76% del PIB en los años 80 a ~31% en 1994–2000 tras el colapso del comercio con el bloque soviético; la inversión (FBKF) pasó de ~26% a ~10–13% del PIB.",
    "evidence": "Banco Mundial WDI: NY.GDP.MKTP.KD.ZG, NE.TRD.GNFS.ZS, NE.GDI.TOTL.ZS (1971–2024; ratios hasta 2019)."
  },
  {
    "id": 5,
    "title": "El 'fracaso' es económico, no uniforme en todos los indicadores sociales",
    "detail": "La esperanza de vida cubana superó a la mediana regional durante todo el periodo (63,3 vs 58,6 años en 1960; 78,3 vs 75,4 en 2024), la fecundidad bajó antes (1,6 vs 3,8 en 1980) y la matrícula secundaria fue muy superior entre 1980 y 2000 (78,8% vs 50,1% en 1980; 81,9% vs 77,7% en 2000), se igualó en 2010 (92,4% vs 91,6%) y quedó por debajo en 2024 (92,4% vs 95,3%). El PIB per cápita, en cambio, acumuló solo +49% en 1990–2024 frente a +141% de la mediana regional (WDI).",
    "evidence": "Banco Mundial WDI SP.DYN.LE00.IN, SP.DYN.TFRT.IN, SE.SEC.ENRR, NY.GDP.MKTP.KD.ZG."
  }
];

export const CUBA_LIMITATIONS: readonly string[] = [
  "No existe en las fuentes de la whitelist (Banco Mundial WDI, OWID/Maddison) una medida directa de intensidad del embargo; no se ha inventado ni usado un índice externo no verificado.",
  "Embargo, nacionalizaciones, planificación central y subsidios soviéticos comienzan o cambian casi a la vez (1959–1962), por lo que sus efectos están confundidos en los datos observacionales.",
  "El control sintético mide el efecto conjunto del 'paquete' de tratamiento, no la contribución separada del bloqueo frente a las políticas internas; además, el preperiodo (1950–1959) es corto y el placebo en el espacio no alcanza significación estadística (p≈0,52).",
  "Las estimaciones de PIB de Cuba difieren entre fuentes: Maddison muestra una caída de ~44% en 1990–1993 y WDI de ~35%; WDI registra +19,7% en 1981 frente a +7,6% en Maddison. Las direcciones son robustas; las magnitudes no exactas.",
  "Ruptura contable en 2021: los ratios sobre PIB (comercio, inversión) saltan por la unificación monetaria y la revisión del denominador; no deben leerse como apertura o inversión reales. La esperanza de vida de 2021 (73,2 años) rompe la serie y debe tratarse con cautela.",
  "El PIB no captura economía informal, remesas, racionamiento, calidad de bienes ni bienestar; 'proyecto fallido' es una categoría normativa que el dato económico no mide por sí solo.",
  "Causalidad: este análisis es descriptivo/cuasi-experimental (benchmark sintético). No permite afirmar que el bloqueo o las políticas internas causaran el declive ni cuantificar su reparto."
];
