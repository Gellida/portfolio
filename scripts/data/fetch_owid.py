#!/usr/bin/env python3
"""Descarga un CSV de Our World in Data para la Capa 2 visual.

Uso:
  .venv/bin/python scripts/data/fetch_owid.py \
      --slug life-expectancy --out content/visuals/<slug>/data.csv
"""
from __future__ import annotations

import argparse
import urllib.request
from pathlib import Path

BASE = "https://ourworldindata.org/grapher"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--slug", required=True, help="Slug del grapher de OWID")
    parser.add_argument("--out", required=True)
    parser.add_argument("--time", default="", help="Opcional: año o rango (2024, 2000..2024)")
    args = parser.parse_args()

    url = f"{BASE}/{args.slug}.csv"
    if args.time:
        url += f"?time={args.time}"
    req = urllib.request.Request(url, headers={"User-Agent": "josegellida-portfolio/1.0"})
    with urllib.request.urlopen(req, timeout=45) as resp:
        body = resp.read()

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(body)
    lines = body.decode("utf-8", errors="replace").splitlines()
    print(f"OK: {max(0, len(lines) - 1)} filas -> {out} ({url})")


if __name__ == "__main__":
    main()
