"""Genera la gráfica de esperanza de vida vs. PIB per cápita PPA (2000-2024).

Fuente oficial: Banco Mundial, Indicadores del Desarrollo Mundial (WDI).
- Esperanza de vida al nacer, total (años): SP.DYN.LE00.IN
- PIB per cápita, PPA (dólares internacionales actuales): NY.GDP.PCAP.PP.CD

API:
- https://api.worldbank.org/v2/country/all/indicator/SP.DYN.LE00.IN?format=json
- https://api.worldbank.org/v2/country/all/indicator/NY.GDP.PCAP.PP.CD?format=json

La gráfica muestra la dispersión de los países en 2024 (eje X logarítmico),
una curva de tendencia por decil de renta y la trayectoria 2000→2024 de seis
países. Requisitos: matplotlib, numpy (ya instalados en el .venv del repo).
"""

from __future__ import annotations

import json
import urllib.request
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.lines import Line2D
from matplotlib.ticker import FuncFormatter

OUT_PATH = Path(__file__).resolve().parents[2] / "public" / "social" / "esperanza-vida-pib-ppa-2000-2024.png"

BASE_URL = "https://api.worldbank.org/v2"
LIFE_INDICATOR = "SP.DYN.LE00.IN"
GDP_INDICATOR = "NY.GDP.PCAP.PP.CD"
YEARS = "2000:2024"

# Países seleccionados para la trayectoria 2000→2024 (código ISO3, etiqueta, offset etiqueta)
TRAJECTORY_COUNTRIES = [
    ("ESP", "España", (6, 4)),
    ("MEX", "México", (-8, 8)),
    ("USA", "EE. UU.", (-10, 8)),
    ("CHN", "China", (-44, 8)),
    ("IND", "India", (-40, -4)),
    ("NGA", "Nigeria", (10, -3)),
]
TRAJECTORY_COLORS = {
    "ESP": "#0f766e",
    "MEX": "#0d9488",
    "USA": "#1d4ed8",
    "CHN": "#b45309",
    "IND": "#7c3aed",
    "NGA": "#be123c",
}


def fetch_json(url: str) -> list:
    with urllib.request.urlopen(url, timeout=60) as response:
        return json.load(response)


def fetch_countries() -> dict[str, str]:
    """Devuelve {iso3: nombre} solo para países (excluye agregados regionales)."""
    url = f"{BASE_URL}/country?format=json&per_page=400"
    payload = fetch_json(url)
    countries: dict[str, str] = {}
    for row in payload[1]:
        region = row.get("region", {})
        if region.get("id") == "NA":
            continue
        iso3 = row.get("id")
        if iso3:
            countries[iso3] = row.get("name", iso3)
    return countries


def fetch_indicator(indicator: str) -> dict[tuple[str, int], float]:
    """Devuelve {(iso3, año): valor} para todos los países y años 2000-2024."""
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


def fmt_money(value: float) -> str:
    if value >= 1000:
        return f"${value / 1000:.0f}k"
    return f"${value:.0f}"


def main() -> None:
    countries = fetch_countries()
    life = fetch_indicator(LIFE_INDICATOR)
    gdp = fetch_indicator(GDP_INDICATOR)

    # Construir panel emparejado por país y año.
    panel: dict[tuple[str, int], tuple[float, float]] = {}
    for (iso3, year), life_val in life.items():
        if iso3 not in countries:
            continue
        gdp_val = gdp.get((iso3, year))
        if gdp_val is None or gdp_val <= 0:
            continue
        panel[(iso3, year)] = (gdp_val, life_val)

    years_available = sorted({year for (_, year) in panel})
    latest_year = max(years_available)

    # Puntos del último año disponible (2024).
    latest = [
        (countries[iso3], gdp_val, life_val, iso3)
        for (iso3, year), (gdp_val, life_val) in panel.items()
        if year == latest_year
    ]
    latest.sort(key=lambda row: row[1])

    gdp_latest = np.array([row[1] for row in latest])
    life_latest = np.array([row[2] for row in latest])
    log_gdp_latest = np.log(gdp_latest)

    slope_latest, intercept_latest = ols_slope(log_gdp_latest, life_latest)
    corr_2024 = float(np.corrcoef(log_gdp_latest, life_latest)[0, 1])
    doubling_latest = slope_latest * np.log(2)

    # Años extremos comparables (2000 y último año).
    first_year = 2000
    first = [
        (gdp_val, life_val)
        for (iso3, year), (gdp_val, life_val) in panel.items()
        if year == first_year
    ]
    gdp_first = np.array([row[0] for row in first])
    life_first = np.array([row[1] for row in first])
    slope_first, _ = ols_slope(np.log(gdp_first), life_first)
    corr_2000 = float(np.corrcoef(np.log(gdp_first), life_first)[0, 1])
    doubling_first = slope_first * np.log(2)

    # Tramos de renta en 2024: mitad inferior vs. mitad superior.
    median_gdp = float(np.median(gdp_latest))
    lower_mask = gdp_latest <= median_gdp
    upper_mask = ~lower_mask
    slope_lower, _ = ols_slope(np.log(gdp_latest[lower_mask]), life_latest[lower_mask])
    slope_upper, _ = ols_slope(np.log(gdp_latest[upper_mask]), life_latest[upper_mask])

    # Curva de tendencia por decil de renta (media de esperanza de vida y mediana de PIB).
    order = np.argsort(log_gdp_latest)
    decile_x, decile_y = [], []
    for idx_group in np.array_split(order, 10):
        decile_x.append(float(np.median(gdp_latest[idx_group])))
        decile_y.append(float(np.mean(life_latest[idx_group])))

    # Figura 1200x628.
    fig = plt.figure(figsize=(12, 6.28), dpi=100, facecolor="#f8fafc")
    fig.text(
        0.045,
        0.965,
        "El PIB compra años de vida, pero cada punto extra rinde menos",
        fontsize=17.5,
        fontweight="bold",
        color="#0f172a",
        ha="left",
        va="top",
    )
    fig.text(
        0.045,
        0.895,
        f"Esperanza de vida al nacer vs. PIB per cápita PPA (escala log) · {latest_year} · "
        f"{len(latest)} países · trayectoria 2000→{latest_year} en 6 países",
        fontsize=10.2,
        color="#475569",
        ha="left",
        va="top",
    )

    ax = fig.add_axes([0.085, 0.17, 0.885, 0.655])
    ax.set_facecolor("#f8fafc")

    # Dispersión de países.
    ax.scatter(
        gdp_latest,
        life_latest,
        s=26,
        color="#0d9488",
        alpha=0.38,
        edgecolors="none",
        zorder=2,
        label=f"Países en {latest_year}",
    )

    # Curva de tendencia por decil.
    ax.plot(
        decile_x,
        decile_y,
        color="#f97316",
        linewidth=2.8,
        marker="o",
        markersize=5.5,
        markerfacecolor="white",
        markeredgewidth=1.8,
        zorder=4,
        label="Tendencia por decil de renta",
    )

    # Trayectorias 2000→2024 de seis países.
    for iso3, label, offset in TRAJECTORY_COUNTRIES:
        points = []
        for year in range(first_year, latest_year + 1):
            if (iso3, year) in panel:
                points.append((year, *panel[(iso3, year)]))
        if not points:
            continue
        color = TRAJECTORY_COLORS[iso3]
        xs = [p[1] for p in points]
        ys = [p[2] for p in points]
        ax.plot(xs, ys, color=color, linewidth=1.9, alpha=0.85, zorder=3)
        ax.scatter(
            [xs[0]],
            [ys[0]],
            s=34,
            facecolors="white",
            edgecolors=color,
            linewidths=1.6,
            zorder=5,
        )
        ax.scatter([xs[-1]], [ys[-1]], s=44, color=color, edgecolors="white", linewidths=0.8, zorder=6)
        ax.annotate(
            label,
            xy=(xs[-1], ys[-1]),
            xytext=offset,
            textcoords="offset points",
            fontsize=8.6,
            fontweight="bold",
            color=color,
            ha="left" if offset[0] >= 0 else "right",
            zorder=7,
        )

    ax.set_xscale("log")
    ax.set_xlim(500, 180000)
    ax.set_ylim(44, 89)
    callout = (
        f"Correlación con log(PIB) = {corr_2024:.2f}\n"
        f"Duplicar la renta se asocia a +{doubling_latest:.1f} años en {latest_year} "
        f"(+{doubling_first:.1f} en {first_year})"
    ).replace(".", ",")
    ax.text(
        0.016,
        0.975,
        callout,
        transform=ax.transAxes,
        va="top",
        ha="left",
        fontsize=8.6,
        color="#334155",
        linespacing=1.35,
        bbox=dict(facecolor="#ffffff", edgecolor="#e2e8f0", boxstyle="round,pad=0.45", alpha=0.92),
        zorder=8,
    )
    ax.set_xticks([1000, 2000, 5000, 10000, 20000, 50000, 100000])
    ax.xaxis.set_major_formatter(FuncFormatter(lambda v, _: fmt_money(v)))
    ax.set_yticks([50, 60, 70, 80, 86])
    ax.tick_params(axis="both", labelsize=8.8, colors="#475569", length=0)
    ax.grid(color="#e2e8f0", linewidth=0.9)
    ax.set_axisbelow(True)
    for spine in ax.spines.values():
        spine.set_visible(False)
    ax.set_xlabel(
        "PIB per cápita PPA (escala logarítmica, $ internacionales)",
        fontsize=9.2,
        color="#475569",
        labelpad=7,
    )
    ax.set_ylabel("Esperanza de vida al nacer (años)", fontsize=9.2, color="#475569", labelpad=7)

    handles = [
        Line2D(
            [0],
            [0],
            marker="o",
            linestyle="none",
            markerfacecolor="#0d9488",
            markeredgecolor="#0d9488",
            alpha=0.55,
            markersize=7,
            label=f"Países en {latest_year}",
        ),
        Line2D(
            [0],
            [0],
            color="#f97316",
            marker="o",
            markerfacecolor="white",
            markeredgecolor="#f97316",
            linewidth=2.4,
            markersize=6,
            label="Tendencia por decil de renta",
        ),
        Line2D(
            [0],
            [0],
            color="#334155",
            marker="o",
            markerfacecolor="white",
            markeredgecolor="#334155",
            linewidth=1.7,
            markersize=6,
            label=f"Trayectoria 2000→{latest_year} (inicio ○ → fin ●)",
        ),
    ]
    ax.legend(
        handles=handles,
        loc="lower right",
        frameon=False,
        fontsize=8.4,
        handletextpad=0.5,
        labelspacing=0.5,
        borderaxespad=0.2,
    )

    fig.text(
        0.045,
        0.03,
        "Fuente: Banco Mundial, WDI (SP.DYN.LE00.IN y NY.GDP.PCAP.PP.CD, 2000–2024) · "
        "puntos = países en 2024; curva = media por decil de renta · "
        "Visualización con Python · josegellida.com",
        fontsize=7.6,
        color="#475569",
        ha="left",
    )

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(OUT_PATH, dpi=100, facecolor=fig.get_facecolor())
    plt.close(fig)

    print(f"Gráfica generada en: {OUT_PATH}")
    print(f"Países con datos en {latest_year}: {len(latest)}")
    print(
        f"{latest_year}: r(log PIB, esperanza de vida)={corr_2024:.3f}; "
        f"pendiente={slope_latest:.2f} años por ln($); duplicar PIB={doubling_latest:.2f} años"
    )
    print(
        f"{first_year}: n={len(first)}; r(log PIB, esperanza de vida)={corr_2000:.3f}; "
        f"pendiente={slope_first:.2f}; duplicar PIB={doubling_first:.2f} años"
    )
    print(
        f"Mitad inferior (<= {median_gdp:,.0f} $): duplicar PIB={slope_lower * np.log(2):.2f} años; "
        f"mitad superior: duplicar PIB={slope_upper * np.log(2):.2f} años"
    )
    print("Deciles de renta (mediana PIB, media esperanza de vida):")
    for i, (x, y) in enumerate(zip(decile_x, decile_y), start=1):
        print(f"  D{i}: {x:,.0f} $ -> {y:.1f} años")
    print("Trayectorias 2000→2024:")
    for iso3, label, _ in TRAJECTORY_COUNTRIES:
        start = panel.get((iso3, first_year))
        end = panel.get((iso3, latest_year))
        if start and end:
            print(
                f"  {label}: {start[0]:,.0f} $ / {start[1]:.1f} años -> "
                f"{end[0]:,.0f} $ / {end[1]:.1f} años"
            )
    # Top mejoras absolutas de esperanza de vida 2000→2024.
    improvements = []
    for iso3 in countries:
        start = panel.get((iso3, first_year))
        end = panel.get((iso3, latest_year))
        if start and end:
            improvements.append((end[1] - start[1], countries[iso3], start[1], end[1]))
    improvements.sort(reverse=True)
    print("Mayores mejoras en esperanza de vida 2000→2024:")
    for delta, name, start_life, end_life in improvements[:5]:
        print(f"  {name}: +{delta:.1f} años ({start_life:.1f} -> {end_life:.1f})")


if __name__ == "__main__":
    main()
