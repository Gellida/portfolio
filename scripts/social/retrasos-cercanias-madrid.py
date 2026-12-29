"""Genera la gráfica de puntualidad de Cercanías Madrid 2024 vs 2025 (1200x628).

Fuente oficial: Renfe, Carta de Servicios de Cercanías Madrid. Cumplimiento de
compromisos con los clientes, años 2024 y 2025. El indicador es el porcentaje de
trenes que llegan a destino con 5 minutos o menos de retraso; los trenes
suprimidos o no circulados cuentan como impuntuales.

Páginas de origen:
- https://www.renfe.com/es/es/cercanias/cercanias-madrid/atencion-al-cliente/carta-servicios/cumplimiento-compromisos/ano-2024
- https://www.renfe.com/es/es/cercanias/cercanias-madrid/atencion-al-cliente/carta-servicios/cumplimiento-compromisos/ano-2025

Requisitos:
    pip install matplotlib
"""

from __future__ import annotations

from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.lines import Line2D

OUT_PATH = Path(__file__).resolve().parents[2] / "public" / "social" / "retrasos-cercanias-madrid.png"

# Porcentaje de trenes puntuales (≤ 5 min de retraso) según Renfe.
PUNTUALIDAD_2024_2025 = [
    ("C-1", 95.15, 98.37),
    ("C-2", 95.09, 91.76),
    ("C-3", 96.31, 94.29),
    ("C-4a", 95.48, 94.10),
    ("C-4b", 94.62, 94.11),
    ("C-5", 96.86, 95.11),
    ("C-7", 92.58, 89.81),
    ("C-8a", 95.72, 93.17),
    ("C-8b", 95.00, 91.64),
    ("C-10", 96.14, 90.75),
]


def fmt_es(value: float, decimals: int = 2) -> str:
    return f"{value:.{decimals}f}".replace(".", ",")


def main() -> None:
    rows = sorted(PUNTUALIDAD_2024_2025, key=lambda row: row[2], reverse=True)
    labels = [row[0] for row in rows]
    y2024 = [row[1] for row in rows]
    y2025 = [row[2] for row in rows]
    deltas = [b - a for a, b in zip(y2024, y2025)]

    fig = plt.figure(figsize=(12, 6.28), dpi=100, facecolor="#f8fafc")

    fig.text(
        0.045,
        0.965,
        "La puntualidad cayó en 9 de las 10 líneas de Cercanías Madrid en 2025",
        fontsize=17.5,
        fontweight="bold",
        color="#0f172a",
        ha="left",
        va="top",
    )
    fig.text(
        0.045,
        0.895,
        "Carta de Servicios de Cercanías Madrid · % de trenes que llegan a destino "
        "con 5 min o menos de retraso · 2024 vs. 2025",
        fontsize=10.3,
        color="#475569",
        ha="left",
        va="top",
    )

    ax = fig.add_axes([0.095, 0.19, 0.60, 0.63])
    ax.set_facecolor("#f8fafc")
    y = list(range(len(rows)))

    for i, (a, b) in enumerate(zip(y2024, y2025)):
        ax.plot([a, b], [i, i], color="#cbd5e1", linewidth=2.6, zorder=1, solid_capstyle="round")
    ax.scatter(
        y2024,
        y,
        s=92,
        facecolors="white",
        edgecolors="#64748b",
        linewidths=1.8,
        zorder=2,
        label="2024",
    )
    ax.scatter(
        y2025,
        y,
        s=92,
        color="#0d9488",
        edgecolors="#0d9488",
        linewidths=1.2,
        zorder=3,
        label="2025",
    )

    ax.set_yticks(y)
    ax.set_yticklabels(labels, fontsize=10, fontweight="bold", color="#0f172a")
    ax.set_ylim(len(rows) - 0.5, -0.5)
    ax.set_xlim(88.6, 99.4)
    ax.set_xticks([90, 92, 94, 96, 98])
    ax.set_xticklabels([f"{t} %" for t in [90, 92, 94, 96, 98]], fontsize=8.5, color="#475569")
    ax.tick_params(axis="both", length=0)
    ax.grid(axis="x", color="#e2e8f0", linewidth=0.9)
    ax.set_axisbelow(True)
    for spine in ax.spines.values():
        spine.set_visible(False)
    ax.set_xlabel(
        "Trenes puntuales (≤ 5 min de retraso), %",
        fontsize=8.8,
        color="#475569",
        labelpad=7,
    )

    ax.legend(
        handles=[
            Line2D(
                [0],
                [0],
                marker="o",
                color="none",
                markerfacecolor="white",
                markeredgecolor="#64748b",
                markeredgewidth=1.8,
                markersize=8,
                label="2024",
            ),
            Line2D(
                [0],
                [0],
                marker="o",
                color="none",
                markerfacecolor="#0d9488",
                markeredgecolor="#0d9488",
                markersize=8,
                label="2025",
            ),
        ],
        loc="upper left",
        bbox_to_anchor=(0.005, 0.995),
        frameon=False,
        ncol=2,
        fontsize=8.5,
        handletextpad=0.25,
        columnspacing=0.9,
    )

    ax_top, ax_height = 0.19 + 0.63, 0.63
    n = len(rows)
    fig.text(0.735, 0.842, "2025", fontsize=9, fontweight="bold", color="#0d9488", ha="left")
    fig.text(0.86, 0.842, "Cambio", fontsize=9, fontweight="bold", color="#475569", ha="left")

    for i, (p2025, delta) in enumerate(zip(y2025, deltas)):
        row_y = ax_top - ((i + 0.5) / n) * ax_height
        fig.text(
            0.735,
            row_y,
            f"{fmt_es(p2025)} %",
            fontsize=9.5,
            fontweight="bold",
            color="#0f172a",
            ha="left",
            va="center",
        )
        color = "#0d9488" if delta >= 0 else "#b45309"
        fig.text(
            0.86,
            row_y,
            f"{delta:+.2f} pp".replace(".", ","),
            fontsize=9.3,
            fontweight="bold",
            color=color,
            ha="left",
            va="center",
        )

    fig.text(
        0.045,
        0.03,
        "Fuente: Renfe, Carta de Servicios de Cercanías Madrid (cumplimiento 2024 y 2025) · "
        "≤5 min de retraso; suprimidos cuentan como impuntuales · "
        "Visualización con Python · josegellida.com",
        fontsize=7.7,
        color="#475569",
        ha="left",
    )

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(OUT_PATH, dpi=100, facecolor=fig.get_facecolor())
    plt.close(fig)
    print(f"Gráfica generada en: {OUT_PATH}")
    for label, a, b in rows:
        print(f"{label}: 2024={a:.2f}% 2025={b:.2f}% delta={b - a:+.2f} pp")


if __name__ == "__main__":
    main()
