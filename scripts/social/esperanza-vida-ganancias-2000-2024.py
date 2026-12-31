#!/usr/bin/env python3
"""Ganancias de esperanza de vida 2000-2024 (Banco Mundial WDI, SP.DYN.LE00.IN).

Genera:
- public/data/esperanza-vida-ganancias-2000-2024.csv (panel ancho país a país)
- scripts/social/specs/data/esperanza-vida-ganancias-2000-2024.json (top 10 para la gráfica)
"""
from __future__ import annotations

import csv
import json
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BASE_URL = "https://api.worldbank.org/v2"
INDICATOR = "SP.DYN.LE00.IN"
YEARS = "2000:2024"
FIRST_YEAR = 2000
LATEST_YEAR = 2024

PUBLIC_CSV = ROOT / "public" / "data" / "esperanza-vida-ganancias-2000-2024.csv"
CHART_DATA = ROOT / "scripts" / "social" / "specs" / "data" / "esperanza-vida-ganancias-2000-2024.json"

# Etiquetas en español para los diez mayores incrementos.
LABELS_ES = {
    "MWI": "Malaui",
    "RWA": "Ruanda",
    "ZMB": "Zambia",
    "UGA": "Uganda",
    "AGO": "Angola",
    "SLE": "Sierra Leona",
    "BWA": "Botsuana",
    "ZWE": "Zimbabue",
    "ETH": "Etiopía",
    "SWZ": "Esuatini",
    "BDI": "Burundi",
    "NAM": "Namibia",
    "MOZ": "Mozambique",
    "TZA": "Tanzania",
    "GNB": "Guinea-Bisáu",
}


def fetch_json(url: str):
    with urllib.request.urlopen(url, timeout=60) as response:
        return json.load(response)


def fetch_countries() -> dict[str, dict]:
    """Metadatos de países reales (excluye agregados regionales y de renta)."""
    payload = fetch_json(f"{BASE_URL}/country?format=json&per_page=400")
    countries: dict[str, dict] = {}
    for row in payload[1]:
        if row.get("region", {}).get("id") == "NA":
            continue
        iso3 = row.get("id")
        if iso3:
            countries[iso3] = {
                "name": row.get("name", iso3),
                "income": row.get("incomeLevel", {}).get("value", ""),
                "region": row.get("region", {}).get("value", "").strip(),
            }
    return countries


def fetch_indicator() -> dict[tuple[str, int], float]:
    results: dict[tuple[str, int], float] = {}
    page = 1
    while True:
        url = (
            f"{BASE_URL}/country/all/indicator/{INDICATOR}"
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


def es_number(value: float, decimals: int = 1) -> str:
    return f"{value:.{decimals}f}".replace(".", ",")


def main() -> None:
    countries = fetch_countries()
    data = fetch_indicator()

    rows = []
    for iso3, meta in countries.items():
        v0 = data.get((iso3, FIRST_YEAR))
        v1 = data.get((iso3, LATEST_YEAR))
        if v0 is None or v1 is None:
            continue
        rows.append(
            {
                "iso3": iso3,
                "country": meta["name"],
                "income_group": meta["income"],
                "life_2000": v0,
                "life_2024": v1,
                "gain": v1 - v0,
            }
        )
    rows.sort(key=lambda r: r["gain"], reverse=True)

    PUBLIC_CSV.parent.mkdir(parents=True, exist_ok=True)
    with PUBLIC_CSV.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.writer(fh)
        writer.writerow(
            [
                "iso3",
                "country",
                "income_group",
                "life_expectancy_2000",
                "life_expectancy_2024",
                "gain_years",
            ]
        )
        for r in rows:
            writer.writerow(
                [
                    r["iso3"],
                    r["country"],
                    r["income_group"],
                    f"{r['life_2000']:.2f}",
                    f"{r['life_2024']:.2f}",
                    f"{r['gain']:.2f}",
                ]
            )

    top = rows[:10]
    chart_rows = []
    for r in top:
        iso3 = r["iso3"]
        chart_rows.append(
            {
                "iso3": iso3,
                "label": LABELS_ES.get(iso3, r["country"]),
                "country": r["country"],
                "life_2000": round(r["life_2000"], 2),
                "life_2024": round(r["life_2024"], 2),
                "gain": round(r["gain"], 2),
                "display": f"+{es_number(r['gain'])} años",
                "highlight": iso3 == "MWI",
            }
        )
    CHART_DATA.parent.mkdir(parents=True, exist_ok=True)
    CHART_DATA.write_text(
        json.dumps({"rows": chart_rows}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(f"CSV: {PUBLIC_CSV} ({len(rows)} países)")
    print(f"JSON: {CHART_DATA} (top {len(chart_rows)})")


if __name__ == "__main__":
    main()
