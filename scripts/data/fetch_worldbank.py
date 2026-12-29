#!/usr/bin/env python3
"""Descarga un indicador del Banco Mundial (WDI) a CSV para la Capa 2 visual.

Uso:
  .venv/bin/python scripts/data/fetch_worldbank.py \
      --indicator NY.GDP.PCAP.PP.CD --date 2024 \
      --out content/visuals/<slug>/data.csv
"""
from __future__ import annotations

import argparse
import csv
import json
import urllib.parse
import urllib.request
from pathlib import Path

API = "https://api.worldbank.org/v2"
COUNTRY_API = f"{API}/country?format=json&per_page=400"


def get_json(url: str):
    req = urllib.request.Request(url, headers={"User-Agent": "josegellida-portfolio/1.0"})
    with urllib.request.urlopen(req, timeout=45) as resp:
        return json.load(resp)


def country_meta() -> tuple[dict[str, str], set[str]]:
    names: dict[str, str] = {}
    aggregates: set[str] = set()
    data = get_json(COUNTRY_API)
    if isinstance(data, list) and len(data) > 1:
        for row in data[1]:
            iso = (row.get("id") or "").upper()
            if not iso:
                continue
            names[iso] = row.get("name") or iso
            region = row.get("region") or {}
            if region.get("id") == "NA":
                aggregates.add(iso)
    return names, aggregates


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--indicator", required=True, help="Código WDI, p. ej. NY.GDP.PCAP.PP.CD")
    parser.add_argument("--date", default="2024", help="Año o rango (2024, 2000:2024, all)")
    parser.add_argument(
        "--countries",
        default="all",
        help="all o lista de ISO3 separada por comas (MEX,ESP,FRA)",
    )
    parser.add_argument("--keep-aggregates", action="store_true")
    parser.add_argument("--out", required=True)
    args = parser.parse_args()

    countries = args.countries.strip()
    if countries.lower() == "all":
        country_part = "all"
    else:
        country_part = ";".join(c.strip().upper() for c in countries.split(",") if c.strip())

    params = urllib.parse.urlencode(
        {"format": "json", "per_page": 20000, "date": args.date}
    )
    url = f"{API}/country/{country_part}/indicator/{args.indicator}?{params}"
    data = get_json(url)

    if not isinstance(data, list) or len(data) < 2 or not isinstance(data[1], list):
        raise SystemExit(f"Respuesta inesperada de la API del Banco Mundial: {url}")

    names, aggregates = country_meta()
    rows = []
    for row in data[1]:
        iso = (row.get("countryiso3code") or "").upper()
        value = row.get("value")
        if not iso or value is None:
            continue
        if not args.keep_aggregates and iso in aggregates:
            continue
        country_name = (row.get("country") or {}).get("value") or names.get(iso, iso)
        rows.append(
            {
                "country_iso3": iso,
                "country": country_name,
                "date": row.get("date") or "",
                "value": value,
            }
        )

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    with out.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(
            fh, fieldnames=["country_iso3", "country", "date", "value"]
        )
        writer.writeheader()
        writer.writerows(rows)

    print(f"OK: {len(rows)} filas -> {out} ({url})")


if __name__ == "__main__":
    main()
