"""Genera la imagen social (1200x628) del artículo de Cuba a partir de la serie larga.

Entrada: scripts/analysis/cuba-proyecto-alternativo/output/long_run_series.csv
Salida:  public/social/cuba-proyecto-alternativo.png

Fuentes: Our World in Data (Maddison Project Database 2023) para PIB per cápita
1950-2022 y Banco Mundial WDI para la mediana regional de 24 países LAC.
"""

from __future__ import annotations

import csv
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter

ROOT = Path(__file__).resolve().parents[2]
CSV_PATH = (
    ROOT
    / "scripts"
    / "analysis"
    / "cuba-proyecto-alternativo"
    / "output"
    / "long_run_series.csv"
)
OUT_PATH = ROOT / "public" / "social" / "cuba-proyecto-alternativo.png"


def load_series() -> list[dict[str, float]]:
    with CSV_PATH.open(encoding="utf-8") as handle:
        rows = []
        for raw in csv.DictReader(handle):
            rows.append({key: float(value) for key, value in raw.items()})
    return rows


def main() -> None:
    rows = load_series()
    years = [int(row["year"]) for row in rows]
    cuba = [row["cuba"] for row in rows]
    lac = [row["lacMedian"] for row in rows]
    synthetic = [row["synthetic"] for row in rows]

    fig = plt.figure(figsize=(12, 6.28), dpi=100, facecolor="#f8fafc")

    fig.text(
        0.045,
        0.965,
        "Cuba cayó del 88 % al 70 % de la mediana regional de renta (1950–2022)",
        fontsize=17.0,
        fontweight="bold",
        color="#0f172a",
        ha="left",
        va="top",
    )
    fig.text(
        0.045,
        0.898,
        "PIB per cápita en dólares internacionales de 2011 · Cuba frente a la mediana de 24 países "
        "de América Latina y el Caribe y a un control sintético",
        fontsize=9.6,
        color="#475569",
        ha="left",
        va="top",
    )

    ax = fig.add_axes([0.09, 0.145, 0.875, 0.675])
    ax.set_facecolor("#f8fafc")

    ax.axvspan(1990, 1993, color="#fecaca", alpha=0.55, lw=0, zorder=0)
    ax.text(
        1991.5,
        11100,
        "1990–1993\n−44 %",
        ha="center",
        va="top",
        fontsize=8.6,
        color="#991b1b",
        fontweight="bold",
        linespacing=1.2,
    )

    ax.plot(years, lac, color="#64748b", lw=2.0, label="Mediana LAC (24 países)", zorder=2)
    ax.plot(
        years,
        synthetic,
        color="#f97316",
        lw=2.0,
        ls=(0, (5, 3)),
        label="Contrafactual sintético",
        zorder=3,
    )
    ax.plot(years, cuba, color="#0d9488", lw=3.2, label="Cuba", zorder=4)

    ax.annotate(
        "Cuba, 2022: 7.649 $",
        xy=(2022, 7648.7),
        xytext=(2014.0, 4700),
        fontsize=9.2,
        color="#0f766e",
        fontweight="bold",
        arrowprops={"arrowstyle": "-", "color": "#0f766e", "lw": 1.2},
    )
    ax.annotate(
        "Mediana LAC, 2022: 10.999 $",
        xy=(2022, 10999.01),
        xytext=(2004.5, 12850),
        fontsize=9.2,
        color="#475569",
        fontweight="bold",
        arrowprops={"arrowstyle": "-", "color": "#64748b", "lw": 1.2},
    )
    ax.scatter([2022, 2022], [7648.7, 10999.01], s=[46, 46], color=["#0d9488", "#64748b"], zorder=5)

    ax.set_xlim(1948, 2027)
    ax.set_ylim(0, 14000)
    ax.set_xticks(range(1950, 2025, 10))
    ax.yaxis.set_major_formatter(FuncFormatter(lambda value, _: f"{int(value):,}".replace(",", ".")))
    ax.tick_params(axis="both", labelsize=9, colors="#475569", length=0)
    ax.grid(axis="y", color="#e2e8f0", lw=0.9, zorder=0)
    ax.set_axisbelow(True)
    for spine in ("top", "right"):
        ax.spines[spine].set_visible(False)
    ax.spines["left"].set_color("#cbd5e1")
    ax.spines["bottom"].set_color("#cbd5e1")

    ax.legend(
        loc="upper left",
        frameon=True,
        facecolor="white",
        edgecolor="#cbd5e1",
        fontsize=8.8,
        borderpad=0.7,
        labelspacing=0.45,
    )

    fig.text(
        0.045,
        0.035,
        "Fuente: OWID · Maddison Project Database 2023 y Banco Mundial WDI · "
        "Visualización con Python · josegellida.com",
        fontsize=8.4,
        color="#64748b",
        ha="left",
    )

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(OUT_PATH, dpi=100, facecolor=fig.get_facecolor())
    plt.close(fig)
    print(f"PNG: {OUT_PATH}")


if __name__ == "__main__":
    main()
