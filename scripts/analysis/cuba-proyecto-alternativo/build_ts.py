#!/usr/bin/env python3
"""Genera src/data/cubaProyectoAlternativoData.ts a partir de output/summary.json.

Uso:
  .venv/bin/python scripts/analysis/cuba-proyecto-alternativo/build_ts.py
"""
from __future__ import annotations

import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
SUMMARY = BASE_DIR / "output" / "summary.json"
TARGET = BASE_DIR.parents[2] / "src" / "data" / "cubaProyectoAlternativoData.ts"

HISTORICAL_CONTEXT = [
    {
        "period": "1959–1961",
        "event": "Revolución cubana y nacionalizaciones de la propiedad privada y de empresas extranjeras.",
    },
    {
        "period": "1960–1962",
        "event": "EE. UU. impone un embargo comercial (1960) y lo amplía a un embargo casi total (1962).",
    },
    {
        "period": "1972–1990",
        "event": "Integración de Cuba en el COMECON; el comercio y los subsidios soviéticos sostienen la economía.",
    },
    {
        "period": "1989–1991",
        "event": "Caída del bloque soviético y fin de los subsidios; colapso del comercio exterior.",
    },
    {
        "period": "1990–1993",
        "event": "Periodo Especial: contracción del PIB, escasez y caída de la inversión.",
    },
    {
        "period": "1992 y 1996",
        "event": "Ley Torricelli (1992) y Ley Helms-Burton (1996): endurecimiento del embargo de EE. UU., ya iniciado el colapso.",
    },
    {
        "period": "1993–1994",
        "event": "Reformas internas: legalización del dólar, trabajo por cuenta propia y apertura a inversión extranjera y turismo.",
    },
    {
        "period": "2000s–2010s",
        "event": "Apoyo externo de Venezuela (Petrocaribe, 2005) y auge de remesas y turismo; crecimiento alto en 2001–2010.",
    },
    {
        "period": "2008–2011",
        "event": "Reformas de Raúl Castro: Lineamientos económicos y ampliación del sector privado.",
    },
    {
        "period": "2019–2024",
        "event": "COVID-19, unificación monetaria (2021), protestas (2021) y estancamiento económico.",
    },
]

METHODOLOGY = [
    "Contrato de datos: cobertura, duplicados, lagunas y anomalías de Maddison (1950–2022) y WDI (1960–2024).",
    "Serie larga de PIB per cápita de Cuba frente a la mediana de 24 países LAC y frente a un control sintético.",
    "Control sintético con ajuste 1950–1959, donantes LAC completos, placebos en el espacio y robustez leave-one-donor-out.",
    "Crecimiento por periodos (Maddison y WDI), correlación con la mediana regional y análisis de indicadores sociales, comercio e inversión.",
    "Interpretación: la brecha del control sintético mide el efecto conjunto del paquete (revolución, embargo, planificación, subsidios); no separa bloqueo de política interna.",
]

INTERFACES = """export interface CubaLongRunPoint {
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
"""


def dumps(value) -> str:
    return json.dumps(value, ensure_ascii=False, indent=2)


def rows_literal(rows: list[dict]) -> str:
    lines = ["["]
    for row in rows:
        lines.append("  " + json.dumps(row, ensure_ascii=False) + ",")
    lines.append("]")
    return "\n".join(lines)


def main() -> None:
    summary = json.loads(SUMMARY.read_text(encoding="utf-8"))
    long_series = summary["longRun"]["series"]
    wb_series = summary["wbSeries"]

    parts: list[str] = []
    parts.append(
        "// Generado automáticamente por scripts/analysis/cuba-proyecto-alternativo/build_ts.py.\n"
        "// No editar a mano: regenera con .venv/bin/python scripts/analysis/cuba-proyecto-alternativo/build_ts.py\n"
    )
    parts.append(INTERFACES)
    parts.append(
        f"export const CUBA_META = {dumps(summary['meta'])} as const;\n"
    )
    parts.append(
        f"export const CUBA_METHODOLOGY: readonly string[] = {dumps(METHODOLOGY)};\n"
    )
    parts.append(
        f"export const CUBA_DATA_CONTRACT = {dumps(summary['dataContract'])} as const;\n"
    )
    parts.append(
        "export const CUBA_LONG_RUN_SERIES: CubaLongRunPoint[] = "
        + rows_literal(long_series)
        + ";\n"
    )
    parts.append(
        "export const CUBA_PERIOD_GROWTH_MADDISON: CubaPeriodGrowthRow[] = "
        + rows_literal(summary["periodGrowth"]["maddison"])
        + ";\n"
    )
    parts.append(
        "export const CUBA_PERIOD_GROWTH_WB: CubaPeriodGrowthRow[] = "
        + rows_literal(summary["periodGrowth"]["worldBank"])
        + ";\n"
    )
    scm = summary["scm"]
    parts.append(
        "export const CUBA_SYNTHETIC_CONTROL = {\n"
        f"  prePeriod: {dumps(scm['prePeriod'])},\n"
        f"  postPeriod: {dumps(scm['postPeriod'])},\n"
        f"  outcome: {json.dumps(scm['outcome'], ensure_ascii=False)},\n"
        f"  donors: {dumps(scm['donors'])},\n"
        f"  weights: {dumps(scm['weights'])},\n"
        f"  preRmse: {scm['preRmse']},\n"
        f"  postRmse: {scm['postRmse']},\n"
        f"  rmspeRatio: {scm['rmspeRatio']},\n"
        f"  placeboPValue: {scm['placeboPValue']},\n"
        f"  placeboRank: {scm['placeboRank']},\n"
        f"  nPlacebos: {scm['nPlacebos']},\n"
        f"  placebos: {dumps(scm['placebos'])},\n"
        f"  leaveOneDonorOutGapPct2022Range: {dumps(scm['leaveOneDonorOutGapPct2022Range'])},\n"
        f"  leaveOneDonorOutGapPct2022Median: {scm['leaveOneDonorOutGapPct2022Median']},\n"
        f"  caveats: {dumps(scm['caveats'])},\n"
        "} as const;\n"
    )
    parts.append(
        "export const CUBA_WB_SERIES: CubaWbYearRow[] = "
        + rows_literal(wb_series)
        + ";\n"
    )
    parts.append(
        f"export const CUBA_SOCIAL = {dumps(summary['social'])} as const;\n"
    )
    parts.append(
        f"export const CUBA_TRADE_INVESTMENT = {dumps(summary['tradeInvestment'])} as const;\n"
    )
    parts.append(
        f"export const CUBA_REGIONAL_COMOVEMENT = {dumps(summary['regionalComovement'])} as const;\n"
    )
    parts.append(
        "export const CUBA_HISTORICAL_CONTEXT: CubaHistoricalEvent[] = "
        + dumps(HISTORICAL_CONTEXT).replace("    ", "  ")
        + ";\n"
    )
    parts.append(
        "export const CUBA_HISTORICAL_CONTEXT_NOTE =\n"
        "  \"Contexto histórico documentado; no proviene de los datasets cuantitativos y no se usa como variable en el análisis.\";\n"
    )
    parts.append(
        "export const CUBA_FINDINGS: CubaFinding[] = "
        + dumps(summary["findings"])
        + ";\n"
    )
    parts.append(
        f"export const CUBA_LIMITATIONS: readonly string[] = {dumps(summary['limitations'])};\n"
    )

    TARGET.parent.mkdir(parents=True, exist_ok=True)
    TARGET.write_text("\n".join(parts), encoding="utf-8")
    print(f"OK -> {TARGET} ({TARGET.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
