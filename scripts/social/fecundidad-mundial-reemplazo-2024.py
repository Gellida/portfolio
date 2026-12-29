"""Genera la gráfica de fecundidad mundial 1960 vs. 2024 (1200x628) y el CSV descargable.

Fuente oficial: Banco Mundial, Indicadores del Desarrollo Mundial (WDI).
- Tasa de fecundidad total (hijos por mujer): SP.DYN.TFRT.IN
- Población, total: SP.POP.TOTL (para ponderar el porcentaje de población bajo reemplazo)

API:
- https://api.worldbank.org/v2/country/all/indicator/SP.DYN.TFRT.IN?format=json&date=1960:2024
- https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&date=2024

Requisitos: matplotlib (ya instalado en el .venv del repo).
"""

from __future__ import annotations

import csv
import json
import urllib.request
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.lines import Line2D

ROOT = Path(__file__).resolve().parents[2]
OUT_PATH = ROOT / "public" / "social" / "fecundidad-mundial-reemplazo-2024.png"
CSV_PATH = ROOT / "public" / "data" / "fecundidad-mundial-1960-2024.csv"

BASE_URL = "https://api.worldbank.org/v2"
FERTILITY_INDICATOR = "SP.DYN.TFRT.IN"
POPULATION_INDICATOR = "SP.POP.TOTL"
YEARS = "1960:2024"
REPLACEMENT = 2.1

SELECTED_ROWS = [
    ("NER", "Níger"),
    ("NGA", "Nigeria"),
    ("WLD", "Mundo"),
    ("IND", "India"),
    ("MEX", "México"),
    ("USA", "Estados Unidos"),
    ("ESP", "España"),
    ("CHN", "China"),
    ("KOR", "Corea del Sur"),
]


def fetch_json(url: str) -> list:
    for attempt in range(4):
        try:
            with urllib.request.urlopen(url, timeout=90) as response:
                return json.load(response)
        except Exception:
            if attempt == 3:
                raise
    raise RuntimeError("No se pudo descargar " + url)


def fetch_countries() -> dict[str, str]:
    payload = fetch_json(f"{BASE_URL}/country?format=json&per_page=500")
    countries: dict[str, str] = {}
    for row in payload[1]:
        region = row.get("region", {})
        if region.get("id") == "NA":
            continue
        iso3 = row.get("id")
        if iso3:
            countries[iso3] = row.get("name", iso3)
    return countries


def fetch_indicator(indicator: str, years: str) -> dict[tuple[str, int], float]:
    results: dict[tuple[str, int], float] = {}
    page = 1
    while True:
        url = (
            f"{BASE_URL}/country/all/indicator/{indicator}"
            f"?format=json&date={years}&per_page=20000&page={page}"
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


def fmt_es(value: float, decimals: int = 2) -> str:
    return f"{value:.{decimals}f}".replace(".", ",")


def write_csv(
    countries: dict[str, str],
    fertility: dict[tuple[str, int], float],
    population: dict[tuple[str, int], float],
) -> None:
    CSV_PATH.parent.mkdir(parents=True, exist_ok=True)
    rows = []
    for iso3, name in countries.items():
        tfr_2024 = fertility.get((iso3, 2024))
        if tfr_2024 is None:
            continue
        rows.append(
            {
                "iso3": iso3,
                "pais": name,
                "tfr_1960": fertility.get((iso3, 1960), ""),
                "tfr_2000": fertility.get((iso3, 2000), ""),
                "tfr_2024": tfr_2024,
                "poblacion_2024": population.get((iso3, 2024), ""),
            }
        )
    rows.append(
        {
            "iso3": "WLD",
            "pais": "Mundo",
            "tfr_1960": fertility.get(("WLD", 1960), ""),
            "tfr_2000": fertility.get(("WLD", 2000), ""),
            "tfr_2024": fertility.get(("WLD", 2024), ""),
            "poblacion_2024": population.get(("WLD", 2024), ""),
        }
    )
    rows.sort(key=lambda row: row["pais"])
    with CSV_PATH.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)


def main() -> None:
    countries = fetch_countries()
    raw_fertility = fetch_indicator(FERTILITY_INDICATOR, YEARS)
    raw_population = fetch_indicator(POPULATION_INDICATOR, "2024:2024")

    fertility: dict[tuple[str, int], float] = {}
    for (iso3, year), value in raw_fertility.items():
        if iso3 == "WLD" or iso3 in countries:
            fertility[(iso3, year)] = value

    population: dict[tuple[str, int], float] = {}
    for (iso3, year), value in raw_population.items():
        if iso3 == "WLD" or iso3 in countries:
            population[(iso3, year)] = value

    write_csv(countries, fertility, population)

    # Cifras globales.
    latest = {
        iso3: value
        for (iso3, year), value in fertility.items()
        if year == 2024 and iso3 in countries
    }
    below = {iso3: value for iso3, value in latest.items() if value < REPLACEMENT}
    total_pop = sum(
        population[(iso3, 2024)] for iso3 in latest if (iso3, 2024) in population
    )
    below_pop = sum(
        population[(iso3, 2024)] for iso3 in below if (iso3, 2024) in population
    )
    below_share = 100 * len(below) / len(latest)
    pop_share = 100 * below_pop / total_pop
    world_1960 = fertility[("WLD", 1960)]
    world_2024 = fertility[("WLD", 2024)]

    # Gráfica 1200x628: dumbbell 1960 → 2024 para países seleccionados.
    rows = []
    for iso3, label in SELECTED_ROWS:
        y1960 = fertility.get((iso3, 1960))
        y2024 = fertility.get((iso3, 2024))
        if y1960 is None or y2024 is None:
            continue
        rows.append((iso3, label, y1960, y2024))
    rows.sort(key=lambda row: row[3])

    fig = plt.figure(figsize=(12, 6.28), dpi=100, facecolor="#f8fafc")

    fig.text(
        0.045,
        0.965,
        "Más de la mitad de los países ya no reemplaza a su población",
        fontsize=17.5,
        fontweight="bold",
        color="#0f172a",
        ha="left",
        va="top",
    )
    fig.text(
        0.045,
        0.895,
        f"Hijos por mujer · 1960 vs. 2024 · En 2024 hay {len(below)} países por debajo "
        f"de 2,1 ({fmt_es(below_share, 1)}%), con el {fmt_es(pop_share, 1)}% de la población mundial",
        fontsize=10.3,
        color="#475569",
        ha="left",
        va="top",
    )

    ax = fig.add_axes([0.145, 0.135, 0.825, 0.685])
    ax.set_facecolor("#f8fafc")

    ax.axvline(
        REPLACEMENT,
        color="#f97316",
        linestyle=(0, (4, 3)),
        linewidth=1.8,
        zorder=1,
    )
    ax.text(
        REPLACEMENT + 0.08,
        len(rows) - 0.42,
        "Nivel de reemplazo: 2,1",
        color="#c2410c",
        fontsize=8.8,
        fontweight="bold",
        va="center",
    )

    for index, (_, label, y1960, y2024) in enumerate(rows):
        ax.plot(
            [y1960, y2024],
            [index, index],
            color="#cbd5e1",
            linewidth=2.4,
            zorder=2,
            solid_capstyle="round",
        )
        ax.scatter(
            [y1960],
            [index],
            s=74,
            facecolors="white",
            edgecolors="#64748b",
            linewidths=1.9,
            zorder=4,
        )
        color_2024 = "#0d9488" if y2024 < REPLACEMENT else "#ea580c"
        ax.scatter(
            [y2024],
            [index],
            s=88,
            color=color_2024,
            edgecolors="white",
            linewidths=1.0,
            zorder=5,
        )
        ax.text(
            y1960 - 0.14,
            index,
            fmt_es(y1960),
            ha="right",
            va="center",
            fontsize=8.8,
            color="#64748b",
        )
        ax.text(
            y2024 + 0.14,
            index,
            fmt_es(y2024),
            ha="left",
            va="center",
            fontsize=9.6,
            fontweight="bold",
            color=color_2024,
        )

    ax.set_yticks(range(len(rows)))
    ax.set_yticklabels([row[1] for row in rows], fontsize=10.2, color="#0f172a")
    ax.set_ylim(-0.65, len(rows) - 0.35)
    ax.set_xlim(0, 8.6)
    ax.set_xlabel("Hijos por mujer", fontsize=9.5, color="#475569")
    ax.tick_params(axis="x", labelsize=9, colors="#475569", length=0)
    ax.tick_params(axis="y", length=0, pad=8)
    ax.grid(axis="x", color="#e2e8f0", linewidth=0.9, zorder=0)
    for spine in ("top", "right", "left"):
        ax.spines[spine].set_visible(False)
    ax.spines["bottom"].set_color("#cbd5e1")

    legend_handles = [
        Line2D(
            [0],
            [0],
            marker="o",
            linestyle="none",
            markerfacecolor="white",
            markeredgecolor="#64748b",
            markeredgewidth=1.8,
            markersize=9,
            label="1960",
        ),
        Line2D(
            [0],
            [0],
            marker="o",
            linestyle="none",
            color="#0d9488",
            markersize=9.5,
            label="2024 (bajo reemplazo)",
        ),
        Line2D(
            [0],
            [0],
            marker="o",
            linestyle="none",
            color="#ea580c",
            markersize=9.5,
            label="2024 (sobre reemplazo)",
        ),
    ]
    ax.legend(
        handles=legend_handles,
        loc="lower right",
        frameon=True,
        facecolor="white",
        edgecolor="#cbd5e1",
        fontsize=8.6,
        borderpad=0.7,
        labelspacing=0.5,
    )

    fig.text(
        0.045,
        0.035,
        "Fuente: Banco Mundial, Indicadores del Desarrollo Mundial (SP.DYN.TFRT.IN) · "
        "Visualización con Python · josegellida.com",
        fontsize=8.4,
        color="#64748b",
        ha="left",
    )

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(OUT_PATH, dpi=100, facecolor=fig.get_facecolor())
    plt.close(fig)

    print(f"PNG: {OUT_PATH}")
    print(f"CSV: {CSV_PATH}")
    print(
        f"Mundo 1960={world_1960:.2f} 2024={world_2024:.2f}; "
        f"bajo reemplazo={len(below)}/{len(latest)} ({below_share:.1f}%), "
        f"población={pop_share:.1f}%"
    )


if __name__ == "__main__":
    main()
