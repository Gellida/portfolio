"""Genera un mapa coroplético de Rezago Social por entidad federativa en México (1200x628).

Requisitos:
    pip install pandas geopandas matplotlib requests
"""

from pathlib import Path
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import geopandas as gpd
import pandas as pd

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

PALETTE = {
    "Muy alto": "#6b2748",
    "Alto": "#9c4d73",
    "Medio": "#c57da0",
    "Bajo": "#e2b2c8",
    "Muy bajo": "#f4dfea",
}

GEOJSON_URL = "https://raw.githubusercontent.com/angelnmara/geojson/master/mexicoHigh.json"
OUT_PATH = Path(__file__).resolve().parents[2] / "public" / "social" / "rezago-social-mexico.png"


def main() -> None:
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    gdf = gpd.read_file(GEOJSON_URL)
    df = pd.DataFrame(REZAGO_DATA, columns=["estado", "grado"])

    merged = gdf.merge(df, left_on="name", right_on="estado", how="left")
    merged["color"] = merged["grado"].map(PALETTE).fillna("#e5e7eb")

    fig, ax = plt.subplots(figsize=(12, 6.28), dpi=100)
    fig.patch.set_facecolor("#f8fafc")
    ax.set_facecolor("#e6f2f5")

    merged.plot(ax=ax, color=merged["color"], edgecolor="#ffffff", linewidth=0.6)
    ax.set_axis_off()

    counts = df["grado"].value_counts().to_dict()
    patches = [
        mpatches.Patch(color=color, label=f"{label} ({counts.get(label, 0)})")
        for label, color in PALETTE.items()
    ]
    ax.legend(
        handles=patches,
        title="Grado de rezago social",
        loc="lower left",
        frameon=True,
        facecolor="white",
        edgecolor="#cbd5e1",
        fontsize=9,
        title_fontsize=9.5,
    )

    fig.suptitle(
        "Grado de rezago social por entidad federativa en México",
        fontsize=15,
        fontweight="bold",
        color="#0f172a",
        y=0.95,
    )
    fig.text(
        0.5,
        0.03,
        "Fuente: INEGI / CONEVAL · Visualización con Python + GeoPandas · josegellida.com",
        ha="center",
        fontsize=8.5,
        color="#475569",
    )

    plt.tight_layout(rect=[0, 0.05, 1, 0.91])
    fig.savefig(OUT_PATH, dpi=100)
    plt.close(fig)
    print(f"Mapa generado en: {OUT_PATH}")


if __name__ == "__main__":
    main()
