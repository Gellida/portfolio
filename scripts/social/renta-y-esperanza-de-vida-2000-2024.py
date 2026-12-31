"""Datos y métricas de esperanza de vida frente a PIB per cápita PPA (2000-2024).

Fuente oficial: Banco Mundial, Indicadores del Desarrollo Mundial (WDI).
- Esperanza de vida al nacer, total (años): SP.DYN.LE00.IN
- PIB per cápita, PPA (dólares internacionales actuales): NY.GDP.PCAP.PP.CD

Salidas:
- public/data/renta-esperanza-vida-2000-2024.csv (panel largo 2000-2024)
- scripts/social/specs/data/renta-y-esperanza-de-vida-2000-2024.json
  (datos de la gráfica 4:5: países 2024 y referencia 2000)
"""

from __future__ import annotations

import csv
import json
import math
import statistics
import urllib.request
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
BASE_URL = "https://api.worldbank.org/v2"
LIFE_INDICATOR = "SP.DYN.LE00.IN"
GDP_INDICATOR = "NY.GDP.PCAP.PP.CD"
YEARS = "2000:2024"
FIRST_YEAR = 2000
LATEST_YEAR = 2024

PUBLIC_CSV = ROOT / "public" / "data" / "renta-esperanza-vida-2000-2024.csv"
CHART_DATA = ROOT / "scripts" / "social" / "specs" / "data" / "renta-y-esperanza-de-vida-2000-2024.json"

# Países etiquetados en la gráfica (selección ilustrativa, no aleatoria).
HIGHLIGHTS = {
    "ESP": {"text": "España 83,9", "dx": -130, "dy": -20},
    "USA": {"text": "EE. UU. 78,9", "dx": 10, "dy": 26},
    "CHN": {"text": "China 78,0", "dx": -100, "dy": -28},
    "IND": {"text": "India 72,2", "dx": 10, "dy": -16},
    "NGA": {"text": "Nigeria 54,6", "dx": 10, "dy": -16},
    "MWI": {"text": "Malawi +21,4 años", "dx": 10, "dy": -16},
}


def fetch_json(url: str) -> list:
    with urllib.request.urlopen(url, timeout=60) as response:
        return json.load(response)


def fetch_countries() -> dict[str, str]:
    """Devuelve {iso3: nombre} solo para países (excluye agregados)."""
    payload = fetch_json(f"{BASE_URL}/country?format=json&per_page=400")
    countries: dict[str, str] = {}
    for row in payload[1]:
        if row.get("region", {}).get("id") == "NA":
            continue
        iso3 = row.get("id")
        if iso3:
            countries[iso3] = row.get("name", iso3)
    return countries


def fetch_indicator(indicator: str) -> dict[tuple[str, int], float]:
    results: dict[tuple[str, int], float] = {}
    page = 1
    while True:
        url = (
            f"{BASE_URL}/country/all/indicator/{indicator}"
            f"?format=json&date={YEARS}&per_page=10000&page={page}"
        )
        payload = fetch_json(url)
        meta, rows = payload[0], payload[1]
        for row in rows:
            value = row.get("value")
            iso3 = row.get("countryiso3code")
            if value is None or not iso3:
                continue
            results[(iso3, int(row["date"]))] = float(value)
        if page >= int(meta.get("pages", 1)):
            break
        page += 1
    return results


def ols_slope(x: np.ndarray, y: np.ndarray) -> tuple[float, float]:
    slope, intercept = np.polyfit(x, y, 1)
    return float(slope), float(intercept)


def main() -> None:
    countries = fetch_countries()
    life = fetch_indicator(LIFE_INDICATOR)
    gdp = fetch_indicator(GDP_INDICATOR)

    panel: dict[tuple[str, int], tuple[float, float]] = {}
    for (iso3, year), life_val in life.items():
        if iso3 not in countries:
            continue
        gdp_val = gdp.get((iso3, year))
        if gdp_val is None or gdp_val <= 0:
            continue
        panel[(iso3, year)] = (gdp_val, life_val)

    # Panel largo CSV para descarga.
    PUBLIC_CSV.parent.mkdir(parents=True, exist_ok=True)
    with PUBLIC_CSV.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.writer(fh)
        writer.writerow(["iso3", "country", "year", "gdp_ppa_usd", "life_expectancy_years"])
        for (iso3, year) in sorted(panel, key=lambda k: (k[1], countries[k[0]])):
            gdp_val, life_val = panel[(iso3, year)]
            writer.writerow([iso3, countries[iso3], year, f"{gdp_val:.2f}", f"{life_val:.2f}"])

    # Datos de la gráfica: países 2024 + referencia 2000.
    chart_rows: list[dict] = []
    for year in (FIRST_YEAR, LATEST_YEAR):
        year_rows = [
            (iso3, gdp_val, life_val, countries[iso3])
            for (iso3, y), (gdp_val, life_val) in panel.items()
            if y == year
        ]
        year_rows.sort(key=lambda row: row[1])
        for iso3, gdp_val, life_val, name in year_rows:
            row = {
                "iso3": iso3,
                "country": name,
                "year": year,
                "x": round(gdp_val, 2),
                "y": round(life_val, 2),
            }
            if year == LATEST_YEAR and iso3 in HIGHLIGHTS:
                row.update(HIGHLIGHTS[iso3])
                row["highlight"] = True
            chart_rows.append(row)

    CHART_DATA.parent.mkdir(parents=True, exist_ok=True)
    CHART_DATA.write_text(
        json.dumps({"rows": chart_rows}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    # Métricas verificables para el artículo.
    latest = sorted(
        [(iso3, gdp_val, life_val, countries[iso3]) for (iso3, y), (gdp_val, life_val) in panel.items() if y == LATEST_YEAR],
        key=lambda row: row[1],
    )
    first = sorted(
        [(iso3, gdp_val, life_val, countries[iso3]) for (iso3, y), (gdp_val, life_val) in panel.items() if y == FIRST_YEAR],
        key=lambda row: row[1],
    )
    gdp_latest = np.array([row[1] for row in latest])
    life_latest = np.array([row[2] for row in latest])
    log_gdp_latest = np.log(gdp_latest)
    slope_latest, _ = ols_slope(log_gdp_latest, life_latest)
    corr_latest = float(np.corrcoef(log_gdp_latest, life_latest)[0, 1])

    gdp_first = np.array([row[1] for row in first])
    life_first = np.array([row[2] for row in first])
    log_gdp_first = np.log(gdp_first)
    slope_first, _ = ols_slope(log_gdp_first, life_first)
    corr_first = float(np.corrcoef(log_gdp_first, life_first)[0, 1])

    median_gdp = float(np.median(gdp_latest))
    lower_mask = gdp_latest <= median_gdp
    upper_mask = ~lower_mask
    slope_lower, _ = ols_slope(np.log(gdp_latest[lower_mask]), life_latest[lower_mask])
    slope_upper, _ = ols_slope(np.log(gdp_latest[upper_mask]), life_latest[upper_mask])

    order = np.argsort(log_gdp_latest)
    deciles = []
    for idx_group in np.array_split(order, 10):
        deciles.append(
            (
                float(np.median(gdp_latest[idx_group])),
                float(np.mean(life_latest[idx_group])),
            )
        )

    improvements = []
    for iso3 in countries:
        start = panel.get((iso3, FIRST_YEAR))
        end = panel.get((iso3, LATEST_YEAR))
        if start and end:
            improvements.append((end[1] - start[1], countries[iso3], start[1], end[1]))
    improvements.sort(reverse=True)

    print(f"CSV: {PUBLIC_CSV.relative_to(ROOT)} ({len(panel)} filas)")
    print(f"Datos gráfica: {CHART_DATA.relative_to(ROOT)} ({len(chart_rows)} filas)")
    print(f"{LATEST_YEAR}: n={len(latest)}; r(log PIB, vida)={corr_latest:.3f}; "
          f"duplicar renta=+{slope_latest * math.log(2):.2f} años; "
          f"+1 año requiere x{2 ** (1 / (slope_latest * math.log(2))):.3f} renta")
    print(f"{FIRST_YEAR}: n={len(first)}; r(log PIB, vida)={corr_first:.3f}; "
          f"duplicar renta=+{slope_first * math.log(2):.2f} años; "
          f"+1 año requiere x{2 ** (1 / (slope_first * math.log(2))):.3f} renta")
    print(f"Mitad inferior (<= {median_gdp:,.0f} $): +{slope_lower * math.log(2):.2f} años por duplicar; "
          f"mitad superior: +{slope_upper * math.log(2):.2f} años")
    print("Deciles 2024 (mediana PIB, media esperanza de vida):")
    for i, (x, y) in enumerate(deciles, start=1):
        print(f"  D{i}: {x:,.0f} $ -> {y:.1f} años")
    print("Trayectorias 2000->2024:")
    for iso3 in ("ESP", "USA", "CHN", "IND", "NGA", "MWI"):
        start = panel.get((iso3, FIRST_YEAR))
        end = panel.get((iso3, LATEST_YEAR))
        if start and end:
            print(
                f"  {countries[iso3]}: {start[0]:,.0f} $ / {start[1]:.1f} años -> "
                f"{end[0]:,.0f} $ / {end[1]:.1f} años (vida +{end[1] - start[1]:.1f})"
            )
    print("Mayores mejoras absolutas 2000->2024:")
    for delta, name, start_life, end_life in improvements[:5]:
        print(f"  {name}: +{delta:.1f} años ({start_life:.1f} -> {end_life:.1f})")
    print(f"Mediana PIB 2024: {statistics.median(gdp_latest):,.0f} $; "
          f"mediana vida 2024: {statistics.median(life_latest):.1f} años")


if __name__ == "__main__":
    main()
