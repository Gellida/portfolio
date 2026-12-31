#!/usr/bin/env python3
"""Análisis reproducible: Cuba como proyecto alternativo (crecimiento, bloqueo y política interna).

Datos:
- Our World in Data · Maddison Project Database (PIB pc, 2011 int-$), 1950–2022.
- Banco Mundial · WDI / API v2 (crecimiento real, comercio, inversión, indicadores sociales), 1960–2024.

Salidas en output/: series CSV, tablas y summary.json.
No estima una descomposición causal bloqueo vs. política interna: los datos observacionales
disponibles no permiten separar ambos tratamientos simultáneos. Ver limitaciones en summary.json.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np
import pandas as pd

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
OUT_DIR = BASE_DIR / "output"
RETRIEVED_AT = "2026-12-29"
RNG = np.random.default_rng(42)

PRE_START, PRE_END = 1950, 1959
POST_START, POST_END = 1960, 2022


# ---------------------------------------------------------------------------
# Carga y contrato de datos
# ---------------------------------------------------------------------------
def load_wb_meta() -> list[dict]:
    return json.loads((DATA_DIR / "wb_countries.json").read_text(encoding="utf-8"))


def load_maddison() -> pd.DataFrame:
    df = pd.read_csv(DATA_DIR / "owid_maddison_gdp_pc.csv")
    df = df.rename(
        columns={"Entity": "country", "Code": "iso3", "Year": "year", "GDP per capita": "gdp_pc"}
    )
    return df


def load_wb() -> tuple[pd.DataFrame, pd.DataFrame]:
    panel = pd.read_csv(DATA_DIR / "wb_wdi_panel.csv")
    ind_meta = pd.read_csv(DATA_DIR / "wb_indicators_meta.csv")
    return panel, ind_meta


def lcn_codes(meta: list[dict]) -> set[str]:
    return {
        row["id"]
        for row in meta
        if (row.get("region") or {}).get("id") == "LCN" and row.get("id")
    }


# ---------------------------------------------------------------------------
# Utilidades estadísticas (sin scipy)
# ---------------------------------------------------------------------------
def cagr(start: float, end: float, years: int) -> float:
    if start <= 0 or end <= 0 or years <= 0:
        return float("nan")
    return (end / start) ** (1.0 / years) - 1.0


def project_simplex(v: np.ndarray) -> np.ndarray:
    """Proyección euclídea sobre el símplex {w>=0, sum(w)=1} (Duchi et al.)."""
    u = np.sort(v)[::-1]
    css = np.cumsum(u)
    ind = np.arange(1, len(v) + 1)
    cond = u - (css - 1.0) / ind > 0
    rho = ind[cond][-1]
    theta = (css[cond][-1] - 1.0) / rho
    return np.maximum(v - theta, 0.0)


def fit_synthetic_control(Y: np.ndarray, y: np.ndarray, pre_mask: np.ndarray) -> np.ndarray:
    """Pesos del control sintético por gradiente proyectado acelerado (FISTA).

    Minimiza ||Y_pre @ w - y_pre||^2 sujeto a w>=0, sum(w)=1.
    """
    A = Y[pre_mask].T  # donantes x periodos_pre
    target = y[pre_mask]
    Q = A @ A.T
    c = A @ target
    L = float(np.linalg.eigvalsh(Q).max())
    if L <= 0:
        return np.ones(A.shape[0]) / A.shape[0]
    w = np.ones(A.shape[0]) / A.shape[0]
    z = w.copy()
    t_k = 1.0
    step = 1.0 / L
    for _ in range(20000):
        grad = 2.0 * (Q @ z - c)
        w_new = project_simplex(z - step * grad)
        t_new = (1.0 + np.sqrt(1.0 + 4.0 * t_k * t_k)) / 2.0
        z_new = w_new + ((t_k - 1.0) / t_new) * (w_new - w)
        if np.sum((A.T @ w_new - target) ** 2) > np.sum((A.T @ z - target) ** 2):
            t_new = 1.0
            z_new = w_new.copy()
        if np.max(np.abs(w_new - w)) < 1e-12:
            w = w_new
            break
        w, z, t_k = w_new, z_new, t_new
    return w


def rmse(a: np.ndarray, b: np.ndarray) -> float:
    return float(np.sqrt(np.mean((a - b) ** 2)))


def permutation_pvalue(x: np.ndarray, y: np.ndarray, n_perm: int = 10000) -> tuple[float, float]:
    obs = float(np.corrcoef(x, y)[0, 1])
    perms = np.array(
        [np.corrcoef(x, RNG.permutation(y))[0, 1] for _ in range(n_perm)]
    )
    p = float(np.mean(np.abs(perms) >= abs(obs)))
    return obs, p


# ---------------------------------------------------------------------------
# Análisis
# ---------------------------------------------------------------------------
def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    meta = load_wb_meta()
    lcn = lcn_codes(meta)
    madd = load_maddison()
    wb, ind_meta = load_wb()

    # --- Contrato de datos -------------------------------------------------
    dup_madd = int(madd.duplicated(["iso3", "year"]).sum())
    dup_wb = int(wb.duplicated(["iso3", "year", "indicator"]).sum())

    madd_cuba = (
        madd[madd["iso3"] == "CUB"].sort_values("year").set_index("year")["gdp_pc"]
    )
    cuba_years_1950_2022 = list(range(1950, 2023))
    missing_cuba_madd = sorted(set(cuba_years_1950_2022) - set(madd_cuba.index.astype(int)))

    wb_lcn = wb[wb["iso3"].isin(lcn)].copy()
    wb_cuba = (
        wb_lcn[wb_lcn["iso3"] == "CUB"]
        .pivot(index="year", columns="indicator", values="value")
        .sort_index()
    )
    wb_cuba_coverage = {
        code: {
            "n": int(wb_cuba[code].notna().sum()) if code in wb_cuba else 0,
            "firstYear": int(wb_cuba[code].dropna().index.min())
            if code in wb_cuba and wb_cuba[code].notna().any()
            else None,
            "lastYear": int(wb_cuba[code].dropna().index.max())
            if code in wb_cuba and wb_cuba[code].notna().any()
            else None,
        }
        for code in ind_meta["indicator"].tolist()
    }

    # Panel Maddison 1950–2022 de América Latina y Caribe
    lac_panel = (
        madd[madd["iso3"].isin(lcn) & madd["year"].between(PRE_START, POST_END)]
        .pivot(index="year", columns="iso3", values="gdp_pc")
        .sort_index()
    )
    complete_donors = [
        c
        for c in lac_panel.columns
        if c not in ("CUB", "PRI") and lac_panel[c].notna().all()
    ]
    country_names = (
        madd.drop_duplicates("iso3").set_index("iso3")["country"].to_dict()
    )
    lac_median = lac_panel[complete_donors].median(axis=1)
    cuba_series = lac_panel["CUB"].loc[PRE_START:POST_END]
    donors = sorted(complete_donors)

    # Comprobación de lagunas en donantes
    donor_missing = {
        c: int(lac_panel[c].isna().sum()) for c in complete_donors if lac_panel[c].isna().any()
    }

    # --- Serie larga y posicionamiento relativo ----------------------------
    Y = lac_panel[donors].values  # años x donantes
    y = cuba_series.values
    years = lac_panel.index.values.astype(int)
    pre_mask = (years >= PRE_START) & (years <= PRE_END)
    post_mask = (years >= POST_START) & (years <= POST_END)

    scm_weights = fit_synthetic_control(Y, y, pre_mask)
    synthetic = Y @ scm_weights
    pre_rmse = rmse(synthetic[pre_mask], y[pre_mask])
    post_rmse = rmse(synthetic[post_mask], y[post_mask])
    rmspe_ratio = post_rmse / pre_rmse if pre_rmse > 0 else float("nan")

    # Efecto placebo en el espacio (cada donante como tratado)
    placebos = []
    for j, code in enumerate(donors):
        others = [c for c in donors if c != code]
        Yp = lac_panel[others].values
        yp = lac_panel[code].values
        wp = fit_synthetic_control(Yp, yp, pre_mask)
        sp = Yp @ wp
        pr = rmse(sp[pre_mask], yp[pre_mask])
        po = rmse(sp[post_mask], yp[post_mask])
        placebos.append(
            {
                "code": code,
                "country": country_names.get(code, code),
                "preRmse": round(pr, 4),
                "postRmse": round(po, 4),
                "ratio": round(po / pr, 4) if pr > 0 else None,
                "gapPct2022": round((yp[-1] / sp[-1] - 1.0) * 100.0, 2)
                if sp[-1] > 0
                else None,
            }
        )
    valid_ratios = [p["ratio"] for p in placebos if p["ratio"] is not None]
    n_higher = sum(r > rmspe_ratio for r in valid_ratios)
    placebo_p = (1 + n_higher) / (1 + len(valid_ratios))
    placebo_rank = 1 + n_higher

    # Robustez leave-one-donor-out (LOO)
    loo_gaps = []
    for code in donors:
        others = [c for c in donors if c != code]
        Yo = lac_panel[others].values
        wo = fit_synthetic_control(Yo, y, pre_mask)
        so = Yo @ wo
        loo_gaps.append((y[-1] / so[-1] - 1.0) * 100.0)

    long_rows = []
    for idx, year in enumerate(years):
        actual = float(y[idx])
        syn = float(synthetic[idx])
        med = float(lac_median.loc[year])
        long_rows.append(
            {
                "year": int(year),
                "cuba": round(actual, 2),
                "lacMedian": round(med, 2),
                "cubaRelativeToLacMedian": round(actual / med, 4) if med else None,
                "synthetic": round(syn, 2),
                "gapAbs": round(actual - syn, 2),
                "gapPct": round((actual / syn - 1.0) * 100.0, 2) if syn else None,
            }
        )
    pd.DataFrame(long_rows).to_csv(OUT_DIR / "long_run_series.csv", index=False)

    key_gap_years = [1950, 1959, 1960, 1970, 1980, 1989, 1993, 2000, 2010, 2019, 2022]
    key_gaps = [r for r in long_rows if r["year"] in key_gap_years]

    weights_rows = sorted(
        [
            {
                "code": code,
                "country": country_names.get(code, code),
                "weight": round(float(scm_weights[j]), 4),
            }
            for j, code in enumerate(donors)
        ],
        key=lambda r: r["weight"],
        reverse=True,
    )
    weights_rows = [r for r in weights_rows if r["weight"] > 0.0001]
    pd.DataFrame(weights_rows).to_csv(OUT_DIR / "scm_weights.csv", index=False)
    pd.DataFrame(placebos).sort_values("ratio", ascending=False).to_csv(
        OUT_DIR / "scm_placebos.csv", index=False
    )

    # --- Crecimiento por periodos: Maddison y Banco Mundial ----------------
    def period_row_madd(a: int, b: int) -> dict:
        c = cagr(float(madd_cuba.loc[a]), float(madd_cuba.loc[b]), b - a)
        country_cagrs = []
        for d in donors:
            s = lac_panel[d]
            if pd.notna(s.loc[a]) and pd.notna(s.loc[b]) and s.loc[a] > 0:
                country_cagrs.append(float(cagr(float(s.loc[a]), float(s.loc[b]), b - a)))
        arr = np.array(country_cagrs)
        return {
            "period": f"{a}–{b}",
            "start": a,
            "end": b,
            "source": "OWID · Maddison Project Database",
            "cubaCagrPct": round(c * 100.0, 2),
            "lacMedianCagrPct": round(float(np.median(arr)) * 100.0, 2),
            "cubaCumPct": round((float(madd_cuba.loc[b]) / float(madd_cuba.loc[a]) - 1.0) * 100.0, 2),
            "lacMedianCumPct": round(
                (float(np.median([lac_panel[d].loc[b] / lac_panel[d].loc[a] - 1.0 for d in donors])) * 100.0),
                2,
            ),
            "percentile": round(float(np.mean(arr < c) * 100.0), 1),
            "n": int(len(arr)),
        }

    madd_periods = [
        (1950, 1959),
        (1960, 1969),
        (1970, 1979),
        (1980, 1989),
        (1990, 1993),
        (1994, 2008),
        (2009, 2019),
        (2020, 2022),
    ]
    madd_period_rows = [period_row_madd(a, b) for a, b in madd_periods]

    # Banco Mundial: crecimiento real anual (disponible 1971–2024 para Cuba)
    g_wb = (
        wb_lcn[wb_lcn["indicator"] == "NY.GDP.MKTP.KD.ZG"]
        .pivot(index="year", columns="iso3", values="value")
        .sort_index()
    )
    peers_g = [c for c in g_wb.columns if c != "CUB"]

    def period_row_wb(a: int, b: int) -> dict:
        c_growth = g_wb.loc[a:b, "CUB"].dropna()
        c_cum = float((np.prod(1.0 + c_growth / 100.0) - 1.0) * 100.0)
        per_country = ((1.0 + g_wb.loc[a:b, peers_g] / 100.0).prod() - 1.0) * 100.0
        per_country = per_country.dropna()
        arr = per_country.values
        n_years = b - a
        return {
            "period": f"{a}–{b}",
            "start": a,
            "end": b,
            "source": "Banco Mundial · WDI (NY.GDP.MKTP.KD.ZG)",
            "cubaCagrPct": round((((1.0 + c_cum / 100.0) ** (1.0 / n_years) - 1.0) * 100.0), 2)
            if n_years > 0 and c_cum > -100
            else None,
            "lacMedianCagrPct": round(
                float(np.median((((1.0 + arr / 100.0) ** (1.0 / n_years) - 1.0) * 100.0))), 2
            )
            if n_years > 0 and np.all(arr > -100)
            else None,
            "cubaCumPct": round(c_cum, 2),
            "lacMedianCumPct": round(float(np.median(arr)), 2),
            "percentile": round(float(np.mean(arr < c_cum) * 100.0), 1),
            "n": int(len(arr)),
        }

    wb_periods = [
        (1971, 1979),
        (1980, 1989),
        (1990, 1993),
        (1994, 2000),
        (2001, 2010),
        (2011, 2019),
        (2020, 2020),
        (2021, 2024),
        (1990, 2024),
    ]
    wb_period_rows = [period_row_wb(a, b) for a, b in wb_periods]
    pd.DataFrame(madd_period_rows + wb_period_rows).to_csv(
        OUT_DIR / "period_growth.csv", index=False
    )

    # Correlación del crecimiento anual de Cuba con la mediana regional
    cc = pd.concat(
        [g_wb["CUB"], g_wb[peers_g].median(axis=1)], axis=1, keys=["cuba", "lacMedian"]
    ).loc[1971:2024].dropna()
    pearson = float(cc.corr().iloc[0, 1])
    spearman = float(cc.corr(method="spearman").iloc[0, 1])
    _, perm_p = permutation_pvalue(cc["cuba"].values, cc["lacMedian"].values)

    # --- Panel WB: series anuales Cuba + mediana LAC -----------------------
    def cuba_series_code(code: str) -> pd.Series:
        return wb_cuba[code] if code in wb_cuba else pd.Series(dtype=float)

    def lac_median_code(code: str) -> pd.Series:
        sub = wb_lcn[wb_lcn["indicator"] == code]
        piv = sub.pivot(index="year", columns="iso3", values="value")
        peers = [c for c in piv.columns if c != "CUB"]
        return piv[peers].median(axis=1)

    wb_codes = [
        "NY.GDP.MKTP.KD.ZG",
        "NE.TRD.GNFS.ZS",
        "NE.EXP.GNFS.ZS",
        "NE.IMP.GNFS.ZS",
        "NE.GDI.TOTL.ZS",
        "SP.DYN.LE00.IN",
        "SP.DYN.TFRT.IN",
        "NV.IND.MANF.ZS",
        "SE.SEC.ENRR",
        "NY.GDP.PCAP.CD",
    ]
    wb_cuba_wide = pd.DataFrame({code: cuba_series_code(code) for code in wb_codes})
    wb_lac_wide = pd.DataFrame({code: lac_median_code(code) for code in wb_codes})
    wb_cuba_wide.index.name = "year"
    wb_lac_wide.index.name = "year"
    wb_cuba_wide.to_csv(OUT_DIR / "wb_cuba_series.csv")
    wb_lac_wide.to_csv(OUT_DIR / "wb_lac_median_series.csv")

    def val(series: pd.Series, year: int) -> float | None:
        if year in series.index and pd.notna(series.loc[year]):
            return round(float(series.loc[year]), 2)
        return None

    wb_series_rows = []
    for year in range(1971, 2025):
        row = {"year": year}
        mapping = {
            "growthPct": "NY.GDP.MKTP.KD.ZG",
            "tradePctGdp": "NE.TRD.GNFS.ZS",
            "exportsPctGdp": "NE.EXP.GNFS.ZS",
            "importsPctGdp": "NE.IMP.GNFS.ZS",
            "gfcfPctGdp": "NE.GDI.TOTL.ZS",
            "lifeExpectancy": "SP.DYN.LE00.IN",
            "fertility": "SP.DYN.TFRT.IN",
            "manufacturingPctGdp": "NV.IND.MANF.ZS",
            "secondaryEnrollmentPct": "SE.SEC.ENRR",
            "gdpPerCapitaUsd": "NY.GDP.PCAP.CD",
        }
        for key, code in mapping.items():
            cuba_v = wb_cuba_wide[code].get(year, np.nan)
            lac_v = wb_lac_wide[code].get(year, np.nan)
            row[key] = round(float(cuba_v), 2) if pd.notna(cuba_v) else None
            row[key + "LacMedian"] = round(float(lac_v), 2) if pd.notna(lac_v) else None
        wb_series_rows.append(row)
    pd.DataFrame(wb_series_rows).to_csv(OUT_DIR / "wb_series_combined.csv", index=False)

    # Resúmenes sociales y de comercio/inversión
    social = {}
    for code, label in [
        ("SP.DYN.LE00.IN", "lifeExpectancy"),
        ("SP.DYN.TFRT.IN", "fertility"),
        ("SE.SEC.ENRR", "secondaryEnrollmentPct"),
    ]:
        social[label] = {
            "cuba": {
                str(y): val(wb_cuba_wide[code], y)
                for y in [1960, 1970, 1980, 1989, 2000, 2010, 2019, 2020, 2021, 2024]
            },
            "lacMedian": {
                str(y): val(wb_lac_wide[code], y)
                for y in [1960, 1970, 1980, 1989, 2000, 2010, 2019, 2020, 2021, 2024]
            },
        }

    def period_avg(series: pd.Series, a: int, b: int) -> float | None:
        s = series.loc[a:b].dropna()
        return round(float(s.mean()), 2) if len(s) else None

    trade_investment = {
        "tradeOpennessPctGdp": {
            "cubaAvg": {
                f"{a}–{b}": period_avg(wb_cuba_wide["NE.TRD.GNFS.ZS"], a, b)
                for a, b in [(1970, 1979), (1980, 1989), (1990, 1993), (1994, 2000), (2001, 2008), (2009, 2019)]
            },
            "lacMedianAvg": {
                f"{a}–{b}": period_avg(wb_lac_wide["NE.TRD.GNFS.ZS"], a, b)
                for a, b in [(1970, 1979), (1980, 1989), (1990, 1993), (1994, 2000), (2001, 2008), (2009, 2019)]
            },
            "note": "Media de % del PIB. Se excluye 2021–2024 por ruptura contable del denominador (unificación monetaria).",
        },
        "gfcfPctGdp": {
            "cubaAvg": {
                f"{a}–{b}": period_avg(wb_cuba_wide["NE.GDI.TOTL.ZS"], a, b)
                for a, b in [(1970, 1979), (1980, 1989), (1990, 1993), (1994, 2000), (2001, 2008), (2009, 2019)]
            },
            "lacMedianAvg": {
                f"{a}–{b}": period_avg(wb_lac_wide["NE.GDI.TOTL.ZS"], a, b)
                for a, b in [(1970, 1979), (1980, 1989), (1990, 1993), (1994, 2000), (2001, 2008), (2009, 2019)]
            },
            "note": "Formación bruta de capital fijo (% del PIB). Se excluye 2021–2024 por la misma ruptura.",
        },
        "keyYearsCuba": {
            str(y): {
                "tradePctGdp": val(wb_cuba_wide["NE.TRD.GNFS.ZS"], y),
                "exportsPctGdp": val(wb_cuba_wide["NE.EXP.GNFS.ZS"], y),
                "importsPctGdp": val(wb_cuba_wide["NE.IMP.GNFS.ZS"], y),
                "gfcfPctGdp": val(wb_cuba_wide["NE.GDI.TOTL.ZS"], y),
            }
            for y in [1970, 1980, 1989, 1993, 1994, 2000, 2008, 2010, 2019, 2020, 2021, 2024]
        },
    }

    # --- Hallazgos y límites ------------------------------------------------
    def g(year: int) -> dict:
        return next(r for r in long_rows if r["year"] == year)

    findings = [
        {
            "id": 1,
            "title": "Trayectoria relativa: de cerca de la mediana regional en 1950 a ~70% en 2022",
            "detail": (
                f"El PIB per cápita de Cuba (Maddison) pasó de {g(1950)['cuba']:.0f} en 1950 a "
                f"{g(2022)['cuba']:.0f} en 2022. Frente a la mediana de 24 países de América Latina y el Caribe, "
                f"el ratio cayó de {g(1950)['cubaRelativeToLacMedian']:.2f} en 1950 a "
                f"{g(2022)['cubaRelativeToLacMedian']:.2f} en 2022, con un mínimo de "
                f"{g(1993)['cubaRelativeToLacMedian']:.2f} en 1993."
            ),
            "evidence": "OWID · Maddison Project Database 2023 (GDP per capita, 2011 int-$), 1950–2022.",
        },
        {
            "id": 2,
            "title": "El mayor colapso coincide con la pérdida del bloque soviético, no con el inicio del embargo",
            "detail": (
                f"El PIB per cápita cayó un {abs((madd_cuba.loc[1993] / madd_cuba.loc[1989] - 1) * 100):.0f}% "
                "entre 1989 y 1993 según Maddison (Banco Mundial: "
                f"{abs(next(r['cubaCumPct'] for r in wb_period_rows if r['start'] == 1990 and r['end'] == 1993)):.1f}% "
                "acumulado en 1990–1993). En ese mismo periodo la mediana regional creció (+7,7% acumulado "
                "1990–1993 según Maddison); el embargo de EE. UU. era anterior (1960–1962) y sus endurecimientos "
                "legales de 1992 y 1996 llegaron después del inicio del colapso."
            ),
            "evidence": "Maddison 1950–2022; Banco Mundial WDI NY.GDP.MKTP.KD.ZG 1990–1993.",
        },
        {
            "id": 3,
            "title": "El control sintético muestra una brecha conjunta, no una atribución al bloqueo o a la política interna",
            "detail": (
                f"Frente a un contrafactual sintético construido con 24 países latinoamericanos y caribeños "
                f"(ajuste 1950–1959: RMSE {pre_rmse:.0f} int-$, ~2% del nivel), Cuba terminó 2022 un "
                f"{abs(g(2022)['gapPct']):.1f}% por debajo (brecha máxima en 1993: {g(1993)['gapPct']:.1f}%). "
                f"Sin embargo, la prueba de placebo en el espacio da p={placebo_p:.2f} (puesto {placebo_rank} de 25): "
                "la brecha no es atípica frente a la heterogeneidad de la región, y el 'tratamiento' agrupa revolución, "
                "embargo, planificación central y subsidios soviéticos."
            ),
            "evidence": "Control sintético propio sobre Maddison; pesos en scm_weights.csv; placebos en scm_placebos.csv.",
        },
        {
            "id": 4,
            "title": "Los periodos de crecimiento alto coexisten con apoyos externos y con reformas internas",
            "detail": (
                f"Cuba creció por encima de la mediana regional en 1971–1989 (percentil 85) y 2001–2010 "
                "(percentil 92 según WDI), pero quedó en el percentil 0 en 1990–1993 y en el 2 en 2021–2024. "
                "La apertura comercial cayó de ~76% del PIB en los años 80 a ~31% en 1994–2000 tras el colapso "
                "del comercio con el bloque soviético; la inversión (FBKF) pasó de ~26% a ~10–13% del PIB."
            ),
            "evidence": "Banco Mundial WDI: NY.GDP.MKTP.KD.ZG, NE.TRD.GNFS.ZS, NE.GDI.TOTL.ZS (1971–2024; ratios hasta 2019).",
        },
        {
            "id": 5,
            "title": "El 'fracaso' es económico, no uniforme en todos los indicadores sociales",
            "detail": (
                "La esperanza de vida cubana superó a la mediana regional durante todo el periodo (63,3 vs 58,6 años en 1960; "
                "78,3 vs 75,4 en 2024), la fecundidad bajó antes (1,6 vs 3,8 en 1980) y la matrícula secundaria fue muy superior "
                "entre 1980 y 2000 (78,8% vs 50,1% en 1980; 81,9% vs 77,7% en 2000), se igualó en 2010 (92,4% vs 91,6%) y quedó "
                "por debajo en 2024 (92,4% vs 95,3%). El PIB per cápita, en cambio, acumuló solo +49% en "
                "1990–2024 frente a +141% de la mediana regional (WDI)."
            ),
            "evidence": "Banco Mundial WDI SP.DYN.LE00.IN, SP.DYN.TFRT.IN, SE.SEC.ENRR, NY.GDP.MKTP.KD.ZG.",
        },
    ]

    limitations = [
        "No existe en las fuentes de la whitelist (Banco Mundial WDI, OWID/Maddison) una medida directa de intensidad del embargo; no se ha inventado ni usado un índice externo no verificado.",
        "Embargo, nacionalizaciones, planificación central y subsidios soviéticos comienzan o cambian casi a la vez (1959–1962), por lo que sus efectos están confundidos en los datos observacionales.",
        "El control sintético mide el efecto conjunto del 'paquete' de tratamiento, no la contribución separada del bloqueo frente a las políticas internas; además, el preperiodo (1950–1959) es corto y el placebo en el espacio no alcanza significación estadística (p≈0,52).",
        "Las estimaciones de PIB de Cuba difieren entre fuentes: Maddison muestra una caída de ~44% en 1990–1993 y WDI de ~35%; WDI registra +19,7% en 1981 frente a +7,6% en Maddison. Las direcciones son robustas; las magnitudes no exactas.",
        "Ruptura contable en 2021: los ratios sobre PIB (comercio, inversión) saltan por la unificación monetaria y la revisión del denominador; no deben leerse como apertura o inversión reales. La esperanza de vida de 2021 (73,2 años) rompe la serie y debe tratarse con cautela.",
        "El PIB no captura economía informal, remesas, racionamiento, calidad de bienes ni bienestar; 'proyecto fallido' es una categoría normativa que el dato económico no mide por sí solo.",
        "Causalidad: este análisis es descriptivo/cuasi-experimental (benchmark sintético). No permite afirmar que el bloqueo o las políticas internas causaran el declive ni cuantificar su reparto.",
    ]

    summary = {
        "meta": {
            "title": "Cuba como proyecto alternativo: crecimiento, bloqueo y política interna",
            "question": "¿Cuánto del desempeño económico de Cuba se asocia al bloqueo de EE. UU. y cuánto a políticas internas?",
            "answerShort": "Los datos observacionales no permiten separar ambos efectos; muestran una divergencia relativa moderada, un colapso 1990–1993 coincidente con la pérdida de subsidios soviéticos, una recuperación posterior y un estancamiento desde 2010, con mejora social sostenida hasta los 2000.",
            "retrievedAt": RETRIEVED_AT,
            "sources": [
                {
                    "name": "Our World in Data · Maddison Project Database",
                    "indicator": "GDP per capita (2011 international-$)",
                    "url": "https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database",
                    "csvUrl": "https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database.csv",
                    "coverage": "1950–2022 para Cuba",
                },
                {
                    "name": "Banco Mundial · World Development Indicators (API v2)",
                    "indicator": "NY.GDP.MKTP.KD.ZG; NE.TRD.GNFS.ZS; NE.GDI.TOTL.ZS; SP.DYN.LE00.IN; SP.DYN.TFRT.IN; SE.SEC.ENRR; NY.GDP.PCAP.CD",
                    "url": "https://data.worldbank.org/",
                    "apiUrl": "https://api.worldbank.org/v2/",
                    "coverage": "1960–2024 (según indicador; Cuba con datos desde 1971 en crecimiento)",
                },
            ],
        },
        "dataContract": {
            "maddisonRows": int(len(madd)),
            "maddisonDuplicates": dup_madd,
            "wbPanelRows": int(len(wb)),
            "wbDuplicates": dup_wb,
            "cubaMaddisonMissingYears1950_2022": missing_cuba_madd,
            "donors": donors,
            "donorCountries": [country_names.get(c, c) for c in donors],
            "donorCount": len(donors),
            "donorMissingWithinRange": donor_missing,
            "lacMedianDefinition": "Mediana no ponderada de los 24 países LAC con serie completa 1950–2022 (se excluyen Cuba y Puerto Rico).",
            "wbCubaCoverage": wb_cuba_coverage,
            "anomalies": [
                "WDI 1981: crecimiento de Cuba +19,7% frente a +7,6% en Maddison.",
                "WDI 2021: comercio/PIB salta de 15,7% (2020) a 80,0% y FBKF de 9,9% a 23,8% por unificación monetaria/denominador.",
                "WDI 2021: esperanza de vida cae a 73,2 años desde 77,4 en 2020 y vuelve a 77,6 en 2022.",
                "WDI NY.GDP.PCAP.CD: sin datos para Cuba 2021–2024.",
            ],
        },
        "longRun": {
            "series": long_rows,
            "keyGaps": key_gaps,
        },
        "periodGrowth": {
            "maddison": madd_period_rows,
            "worldBank": wb_period_rows,
        },
        "scm": {
            "prePeriod": [PRE_START, PRE_END],
            "postPeriod": [POST_START, POST_END],
            "outcome": "PIB per cápita (2011 int-$, Maddison)",
            "donors": donors,
            "weights": weights_rows,
            "preRmse": round(pre_rmse, 2),
            "postRmse": round(post_rmse, 2),
            "rmspeRatio": round(rmspe_ratio, 2),
            "placeboPValue": round(placebo_p, 3),
            "placeboRank": placebo_rank,
            "nPlacebos": len(valid_ratios),
            "placebos": sorted(placebos, key=lambda r: -r["ratio"] if r["ratio"] is not None else 0),
            "leaveOneDonorOutGapPct2022Range": [round(min(loo_gaps), 2), round(max(loo_gaps), 2)],
            "leaveOneDonorOutGapPct2022Median": round(float(np.median(loo_gaps)), 2),
            "caveats": [
                "Preperiodo de solo 10 años (1950–1959); posible sobreajuste y pesos concentrados en pocos donantes.",
                "El tratamiento agrupa revolución, nacionalizaciones, embargo, planificación central y subsidios soviéticos.",
                "El placebo en el espacio no es significativo (p≈0,52); la brecha no es atípica frente a la heterogeneidad regional.",
            ],
        },
        "wbSeries": wb_series_rows,
        "social": social,
        "tradeInvestment": trade_investment,
        "regionalComovement": {
            "pearsonGrowthVsLacMedian1971_2024": round(pearson, 3),
            "spearmanGrowthVsLacMedian1971_2024": round(spearman, 3),
            "permutationPValue": round(perm_p, 3),
            "n": int(len(cc)),
            "stdCuba": round(float(cc["cuba"].std()), 2),
            "stdLacMedian": round(float(cc["lacMedian"].std()), 2),
            "interpretation": "Comovimiento débil con la mediana regional; el crecimiento cubano tiene mayor volatilidad propia. Correlación no implica causalidad.",
        },
        "findings": findings,
        "limitations": limitations,
    }

    (OUT_DIR / "summary.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print("OK -> output/summary.json")
    print(
        f"SCM: preRMSE={pre_rmse:.1f}, postRMSE={post_rmse:.1f}, ratio={rmspe_ratio:.1f}, "
        f"placebo p={placebo_p:.2f} (rank {placebo_rank}/25)"
    )
    print(
        f"Cuba 1950={long_rows[0]['cuba']:.0f}, 2022={long_rows[-1]['cuba']:.0f}, "
        f"gap 2022={long_rows[-1]['gapPct']:.1f}%"
    )


if __name__ == "__main__":
    main()
