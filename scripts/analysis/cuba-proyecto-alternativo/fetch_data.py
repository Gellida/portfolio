#!/usr/bin/env python3
"""Descarga y cachea los datos del estudio «Cuba: proyecto alternativo».

Fuentes (whitelist de AGENTS.md):
- Our World in Data · Maddison Project Database (GDP per capita, 2011 int-$)
  https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database.csv
- Banco Mundial · World Development Indicators (API v2)
  https://api.worldbank.org/v2/

Uso:
  .venv/bin/python scripts/analysis/cuba-proyecto-alternativo/fetch_data.py [--force]
"""
from __future__ import annotations

import argparse
import csv
import json
import time
import urllib.parse
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"

OWID_SLUG = "gdp-per-capita-maddison-project-database"
OWID_URL = f"https://ourworldindata.org/grapher/{OWID_SLUG}.csv"
WB_API = "https://api.worldbank.org/v2"

INDICATORS = {
    "NY.GDP.MKTP.KD.ZG": "GDP growth (annual %, constant 2015 US$)",
    "NY.GDP.PCAP.CD": "GDP per capita (current US$)",
    "SP.POP.TOTL": "Population, total",
    "SP.DYN.LE00.IN": "Life expectancy at birth, total (years)",
    "SP.DYN.TFRT.IN": "Fertility rate, total (births per woman)",
    "NE.TRD.GNFS.ZS": "Trade (% of GDP)",
    "NE.EXP.GNFS.ZS": "Exports of goods and services (% of GDP)",
    "NE.IMP.GNFS.ZS": "Imports of goods and services (% of GDP)",
    "NE.GDI.TOTL.ZS": "Gross capital formation (% of GDP)",
    "NV.IND.MANF.ZS": "Manufacturing, value added (% of GDP)",
    "BX.KLT.DINV.CD.WD": "Foreign direct investment, net inflows (BoP, current US$)",
    "SE.SEC.ENRR": "School enrollment, secondary (% gross)",
}

EXTRA_ISO3 = ["CHN", "VNM"]  # comparadores ilustrativos (reformas en economías planificadas)


def get_bytes(url: str, retries: int = 4, timeout: int = 60) -> bytes:
    last_err: Exception | None = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(
                url, headers={"User-Agent": "josegellida-portfolio/1.0 (research)"}
            )
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read()
        except Exception as err:  # noqa: BLE001 - reintento de red
            last_err = err
            time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"No se pudo descargar {url}: {last_err!r}")


def fetch_owid(force: bool) -> None:
    out = DATA_DIR / "owid_maddison_gdp_pc.csv"
    if out.exists() and not force:
        print(f"cache OK: {out}")
        return
    body = get_bytes(OWID_URL)
    out.write_bytes(body)
    lines = body.decode("utf-8", errors="replace").splitlines()
    print(f"OWID: {max(0, len(lines) - 1)} filas -> {out}")


def fetch_wb_meta(force: bool) -> list[dict]:
    out = DATA_DIR / "wb_countries.json"
    if out.exists() and not force:
        rows = json.loads(out.read_text(encoding="utf-8"))
        print(f"cache OK: {out} ({len(rows)} países/agregados)")
        return rows
    url = f"{WB_API}/country?format=json&per_page=400"
    payload = json.loads(get_bytes(url))
    rows = payload[1]
    out.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"WB meta: {len(rows)} países/agregados -> {out}")
    return rows


def country_list(meta: list[dict]) -> list[str]:
    lcn = [
        row["id"]
        for row in meta
        if (row.get("region") or {}).get("id") == "LCN" and row.get("id")
    ]
    return sorted(set(lcn) | set(EXTRA_ISO3))


def fetch_wb_indicator(iso_list: list[str], code: str, force: bool) -> list[dict]:
    cache = DATA_DIR / f"wb_raw_{code}.json"
    if cache.exists() and not force:
        rows = json.loads(cache.read_text(encoding="utf-8"))
        return rows
    params = urllib.parse.urlencode(
        {"format": "json", "per_page": 20000, "date": "1960:2024"}
    )
    countries = ";".join(iso_list)
    url = f"{WB_API}/country/{countries}/indicator/{code}?{params}"

    out: list[dict] = []
    page = 1
    while url:
        payload = json.loads(get_bytes(url))
        if not isinstance(payload, list) or len(payload) < 2:
            raise RuntimeError(f"Respuesta inesperada WB {code}: {url}")
        meta_page = payload[0]
        data = payload[1] or []
        for row in data:
            iso3 = (row.get("countryiso3code") or "").upper()
            value = row.get("value")
            if not iso3 or value is None:
                continue
            out.append(
                {
                    "iso3": iso3,
                    "country": (row.get("country") or {}).get("value") or iso3,
                    "year": int(row["date"]),
                    "indicator": code,
                    "value": float(value),
                }
            )
        total_pages = int(meta_page.get("pages") or 1)
        if page < total_pages:
            page += 1
            page_params = urllib.parse.urlencode(
                {
                    "format": "json",
                    "per_page": 20000,
                    "date": "1960:2024",
                    "page": page,
                }
            )
            url = f"{WB_API}/country/{countries}/indicator/{code}?{page_params}"
            time.sleep(0.4)
        else:
            url = ""
    cache.write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
    print(f"WB {code}: {len(out)} filas")
    return out


def write_panel(rows: list[dict]) -> None:
    rows_sorted = sorted(rows, key=lambda r: (r["indicator"], r["iso3"], r["year"]))
    out = DATA_DIR / "wb_wdi_panel.csv"
    with out.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(
            fh, fieldnames=["iso3", "country", "year", "indicator", "value"]
        )
        writer.writeheader()
        writer.writerows(rows_sorted)
    with (DATA_DIR / "wb_indicators_meta.csv").open(
        "w", newline="", encoding="utf-8"
    ) as fh:
        writer = csv.writer(fh)
        writer.writerow(["indicator", "name"])
        for code, name in INDICATORS.items():
            writer.writerow([code, name])
    print(f"Panel WB: {len(rows_sorted)} filas -> {out}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true", help="Ignorar caché y redescargar")
    args = parser.parse_args()

    DATA_DIR.mkdir(parents=True, exist_ok=True)
    fetch_owid(args.force)
    meta = fetch_wb_meta(args.force)
    isos = country_list(meta)
    print(f"Países WB solicitados: {len(isos)} (LCN + {', '.join(EXTRA_ISO3)})")

    all_rows: list[dict] = []
    for code in INDICATORS:
        all_rows.extend(fetch_wb_indicator(isos, code, args.force))
        time.sleep(0.5)
    write_panel(all_rows)


if __name__ == "__main__":
    main()
