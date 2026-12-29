"""Genera la imagen social de 'rezago-social-mexico-geopandas' (1200x628).

Reutiliza los datos ya extraídos en scripts/social/mexico_rezago_social.py
(Grado de Rezago Social por entidad federativa, INEGI / CONEVAL).
Solo requiere matplotlib.
"""

from pathlib import Path
import matplotlib.pyplot as plt

# Datos reales de Grado de Rezago Social por entidad federativa (INEGI / CONEVAL)
REZAGO_DATA = [
    ("Chiapas", "Muy alto"),
    ("Guerrero", "Muy alto"),
    ("Oaxaca", "Muy alto"),
    ("Veracruz", "Muy alto"),
    ("Campeche", "Alto"),
    ("Hidalgo", "Alto"),
    ("Michoacán", "Alto"),
    ("Nayarit", "Alto"),
    ("Puebla", "Alto"),
    ("San Luis Potosí", "Alto"),
    ("Yucatán", "Alto"),
    ("Durango", "Medio"),
    ("Guanajuato", "Medio"),
    ("Morelos", "Medio"),
    ("Querétaro", "Medio"),
    ("Tabasco", "Medio"),
    ("Tlaxcala", "Medio"),
    ("Zacatecas", "Medio"),
    ("Baja California", "Bajo"),
    ("Baja California Sur", "Bajo"),
    ("Chihuahua", "Bajo"),
    ("Colima", "Bajo"),
    ("Quintana Roo", "Bajo"),
    ("Sinaloa", "Bajo"),
    ("Sonora", "Bajo"),
    ("Tamaulipas", "Bajo"),
    ("Aguascalientes", "Muy bajo"),
    ("Ciudad de México", "Muy bajo"),
    ("Coahuila", "Muy bajo"),
    ("Jalisco", "Muy bajo"),
    ("México", "Muy bajo"),
    ("Nuevo León", "Muy bajo"),
]

LEVELS = ["Muy bajo", "Bajo", "Medio", "Alto", "Muy alto"]
COLORS = {
    "Muy bajo": "#ccfbf1",
    "Bajo": "#5eead4",
    "Medio": "#2dd4bf",
    "Alto": "#0d9488",
    "Muy alto": "#134e4a",
}
TEXT_COLOR = {
    "Muy bajo": "#0f172a",
    "Bajo": "#0f172a",
    "Medio": "#0f172a",
    "Alto": "#f8fafc",
    "Muy alto": "#f8fafc",
}

OUT_PATH = (
    Path(__file__).resolve().parents[2]
    / "public"
    / "social"
    / "rezago-social-mexico-geopandas.png"
)


def main() -> None:
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    by_level: dict[str, list[str]] = {lvl: [] for lvl in LEVELS}
    for estado, grado in REZAGO_DATA:
        by_level[grado].append(estado)

    counts = [len(by_level[lvl]) for lvl in LEVELS]

    fig, ax = plt.subplots(figsize=(12, 6.28), dpi=100)
    fig.patch.set_facecolor("#f8fafc")
    ax.set_facecolor("#f8fafc")

    y = list(range(len(LEVELS)))
    bars = ax.barh(y, counts, color=[COLORS[l] for l in LEVELS], height=0.62, zorder=3)
    for bar, lvl in zip(bars, LEVELS):
        bar.set_edgecolor("#cbd5e1")
        bar.set_linewidth(0.6)

    ax.set_yticks(y)
    ax.set_yticklabels(LEVELS, fontsize=11.5, color="#334155", fontweight="bold")
    ax.set_xlim(0, 11.8)
    ax.set_xticks(range(0, 10))
    ax.tick_params(axis="x", labelsize=8.5, colors="#64748b")
    ax.set_xlabel("Número de entidades federativas", fontsize=9.5, color="#475569", labelpad=6)
    ax.grid(axis="x", color="#e2e8f0", linewidth=0.8, zorder=0)
    for spine in ("top", "right", "left"):
        ax.spines[spine].set_visible(False)
    ax.spines["bottom"].set_color("#cbd5e1")

    for i, lvl in enumerate(LEVELS):
        n = len(by_level[lvl])
        x_in = 0.18
        text = ", ".join(by_level[lvl])
        ax.text(
            x_in,
            i,
            text,
            va="center",
            ha="left",
            fontsize=8.7,
            color=TEXT_COLOR[lvl],
            fontweight="bold" if lvl in ("Alto", "Muy alto", "Muy bajo") else "normal",
        )
        ax.text(
            n + 0.18,
            i,
            f"{n}",
            va="center",
            ha="left",
            fontsize=11,
            color="#0f172a",
            fontweight="bold",
        )

    fig.suptitle(
        "El rezago social en México se concentra en el sur: 4 estados en nivel «Muy alto»",
        fontsize=14.5,
        fontweight="bold",
        color="#0f172a",
        y=0.945,
    )
    fig.text(
        0.5,
        0.03,
        "Fuente: INEGI / CONEVAL · Visualización con Python · josegellida.com",
        ha="center",
        fontsize=8.5,
        color="#475569",
    )

    plt.tight_layout(rect=[0.01, 0.06, 0.99, 0.92])
    fig.savefig(OUT_PATH, dpi=100, facecolor="#f8fafc")
    plt.close(fig)
    print(f"Imagen generada en: {OUT_PATH}")


if __name__ == "__main__":
    main()
