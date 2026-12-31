#!/usr/bin/env python3
"""Renderiza plantillas visuales de la Capa 2 (HTML/CSS+SVG -> PNG con Chromium).

Uso:
  .venv/bin/python scripts/visuals/render.py content/visuals/<slug>/spec.json

Plantillas: map_labels, ranking_grid. Salida: slide-1.png (o slide-N.png si hay
varias slides) en la carpeta del spec.
"""
from __future__ import annotations

import html
import json
import math
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
GEO_PATH = Path(__file__).resolve().parent / "assets" / "geo" / "countries-110m.geojson"

CANVASES = {
    "4:5": (1080, 1350),
    "1:1": (1080, 1080),
    "9:16": (1080, 1920),
    "16:9": (1200, 675),
}

REGIONS = {
    "world": (-180, -60, 180, 85),
    "latin_america": (-118, -56, -33, 33),
    "south_america": (-82, -56, -34, 13),
    "north_america": (-170, 10, -50, 75),
    "europe": (-12, 35, 34, 70),
    "mexico": (-118, 14, -86, 33),
    "spain": (-19, 27, 5, 44),
    "africa": (-20, -36, 52, 38),
    "asia": (25, -12, 150, 75),
}

THEMES = {
    "ink": {
        "bg": "#06070a",
        "bg2": "#0d1018",
        "panel": "#111622",
        "land": "#222836",
        "land_stroke": "#06070a",
        "low": "#6d3fa8",
        "mid": "#8a4ad4",
        "high": "#f4d83c",
        "accent": "#f4d83c",
        "accent2": "#9a6bff",
        "text": "#f7f7fa",
        "muted": "#9aa1b4",
        "grid": "#1a1f2c",
        "card": "#0e111a",
        "card_border": "#252c3d",
        "card_text": "#f1f3f8",
        "value_bg": "#151a26",
        "rank_bg": "#f4d83c",
        "rank_fg": "#06070a",
    },
    "paper": {
        "bg": "#f7f6f1",
        "bg2": "#ffffff",
        "panel": "#ffffff",
        "land": "#b9bdc4",
        "land_stroke": "#f7f6f1",
        "low": "#d62f3a",
        "mid": "#f3b0a6",
        "high": "#189a3d",
        "accent": "#111418",
        "accent2": "#189a3d",
        "text": "#0e1116",
        "muted": "#5f6672",
        "grid": "#e4dfd5",
        "card": "#ffffff",
        "card_border": "#ded8cc",
        "card_text": "#14171d",
        "value_bg": "#f0ede5",
        "rank_bg": "#0e1116",
        "rank_fg": "#ffffff",
    },
}
THEMES["night"] = THEMES["ink"]


def esc(value: object) -> str:
    return html.escape(str(value), quote=True)


def fmt_value(value: object, display: object | None = None) -> str:
    if display not in (None, ""):
        return str(display)
    if isinstance(value, (int, float)):
        if float(value).is_integer():
            return f"{int(value):,}".replace(",", ".")
        return f"{value:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return str(value)


def feature_iso(feature: dict) -> str:
    props = feature.get("properties") or {}
    for key in ("ISO_A3", "ADM0_A3", "ISO_A3_EH", "SU_A3", "NAME"):
        val = props.get(key)
        if val and str(val) != "-99" and len(str(val)) == 3:
            return str(val).upper()
    return ""


def load_geojson() -> list[dict]:
    if not GEO_PATH.exists():
        raise SystemExit(f"Falta el GeoJSON de países: {GEO_PATH}")
    data = json.loads(GEO_PATH.read_text(encoding="utf-8"))
    return data.get("features", [])


def iter_polygons(geometry: dict):
    if not geometry:
        return
    gtype = geometry.get("type")
    coords = geometry.get("coordinates") or []
    if gtype == "Polygon":
        yield coords
    elif gtype == "MultiPolygon":
        for poly in coords:
            yield poly


def ring_area(ring: list) -> float:
    area = 0.0
    for i in range(len(ring)):
        x1, y1 = ring[i][0], ring[i][1]
        x2, y2 = ring[(i + 1) % len(ring)][0], ring[(i + 1) % len(ring)][1]
        area += x1 * y2 - x2 * y1
    return abs(area) / 2.0


def ring_centroid(ring: list) -> tuple[float, float]:
    area = 0.0
    cx = 0.0
    cy = 0.0
    for i in range(len(ring)):
        x1, y1 = ring[i][0], ring[i][1]
        x2, y2 = ring[(i + 1) % len(ring)][0], ring[(i + 1) % len(ring)][1]
        cross = x1 * y2 - x2 * y1
        area += cross
        cx += (x1 + x2) * cross
        cy += (y1 + y2) * cross
    if abs(area) < 1e-9:
        sx = sum(p[0] for p in ring) / len(ring)
        sy = sum(p[1] for p in ring) / len(ring)
        return sx, sy
    area /= 2.0
    return cx / (6.0 * area), cy / (6.0 * area)


def feature_centroid(feature: dict) -> tuple[float, float] | None:
    best = None
    best_area = -1.0
    for poly in iter_polygons(feature.get("geometry") or {}) or []:
        if not poly:
            continue
        outer = poly[0]
        area = ring_area(outer)
        if area > best_area:
            best_area = area
            best = ring_centroid(outer)
    return best


def mercator_y(lat: float) -> float:
    lat = max(-80.0, min(80.0, lat))
    rad = math.radians(lat)
    return math.log(math.tan(math.pi / 4 + rad / 2))


def blend_hex(a: str, b: str, t: float) -> str:
    a = a.lstrip("#")
    b = b.lstrip("#")
    ca = [int(a[i : i + 2], 16) for i in (0, 2, 4)]
    cb = [int(b[i : i + 2], 16) for i in (0, 2, 4)]
    mixed = [round(ca[i] + (cb[i] - ca[i]) * t) for i in range(3)]
    return "#" + "".join(f"{v:02x}" for v in mixed)


def color_scale(theme: dict, t: float, mode: str) -> str:
    t = max(0.0, min(1.0, t))
    if mode == "diverging":
        if t < 0.5:
            return blend_hex(theme["low"], theme["mid"], t * 2)
        return blend_hex(theme["mid"], theme["high"], (t - 0.5) * 2)
    return blend_hex(theme["low"], theme["high"], t)


class Projector:
    def __init__(self, bbox: tuple[float, float, float, float], width: float, height: float, pad: float = 10.0):
        min_lon, min_lat, max_lon, max_lat = bbox
        self.x0 = math.radians(min_lon)
        self.x1 = math.radians(max_lon)
        self.y0 = mercator_y(min_lat)
        self.y1 = mercator_y(max_lat)
        span_x = self.x1 - self.x0
        span_y = self.y1 - self.y0
        inner_w = width - pad * 2
        inner_h = height - pad * 2
        scale = min(inner_w / span_x, inner_h / span_y)
        self.scale = scale
        self.tx = pad + (inner_w - span_x * scale) / 2
        self.ty = pad + (inner_h - span_y * scale) / 2

    def point(self, lon: float, lat: float) -> tuple[float, float]:
        x = self.tx + (math.radians(lon) - self.x0) * self.scale
        y = self.ty + (self.y1 - mercator_y(lat)) * self.scale
        return round(x, 2), round(y, 2)


def build_map_svg(spec: dict, theme: dict, width: int, height: int):
    data = spec.get("data") or {}
    rows = data.get("rows") or []
    region = str(data.get("region") or "world").lower()
    bbox = data.get("bbox") or REGIONS.get(region, REGIONS["world"])
    min_lon, min_lat, max_lon, max_lat = bbox
    scale_mode = str(data.get("color_mode") or "sequential").lower()
    show_grid = data.get("grid", theme is THEMES["ink"])

    rows_by_iso = {}
    numeric = []
    for row in rows:
        iso = str(row.get("iso3") or "").upper()
        if iso:
            rows_by_iso[iso] = row
        try:
            numeric.append(float(row.get("value")))
        except (TypeError, ValueError):
            pass
    vmin = float(data["value_min"]) if data.get("value_min") is not None else (min(numeric) if numeric else 0.0)
    vmax = float(data["value_max"]) if data.get("value_max") is not None else (max(numeric) if numeric else 1.0)
    if vmax == vmin:
        vmax = vmin + 1.0
    center = data.get("center")
    if center is None:
        center = (vmin + vmax) / 2.0
    center = float(center)

    proj = Projector((min_lon, min_lat, max_lon, max_lat), float(width), float(height), pad=10)

    features = []
    for feat in load_geojson():
        geom = feat.get("geometry") or {}
        visible = False
        for poly in iter_polygons(geom) or []:
            if not poly:
                continue
            ring = poly[0]
            xs = [p[0] for p in ring]
            ys = [p[1] for p in ring]
            if max(xs) < min_lon - 5 or min(xs) > max_lon + 5:
                continue
            if max(ys) < min_lat - 5 or min(ys) > max_lat + 5:
                continue
            visible = True
            break
        if visible:
            features.append(feat)

    paths: list[str] = []
    for feat in features:
        iso = feature_iso(feat)
        row = rows_by_iso.get(iso)
        geom = feat.get("geometry") or {}
        d_parts: list[str] = []
        for poly in iter_polygons(geom) or []:
            for ring in poly:
                if not ring:
                    continue
                pts = [proj.point(p[0], p[1]) for p in ring]
                d_parts.append("M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z")
        if not d_parts:
            continue
        if row is not None:
            try:
                val = float(row.get("value"))
                if scale_mode == "diverging":
                    if val < center:
                        t = 0.5 * max(0.0, min(1.0, (val - vmin) / max(1e-9, center - vmin)))
                    else:
                        t = 0.5 + 0.5 * max(0.0, min(1.0, (val - center) / max(1e-9, vmax - center)))
                else:
                    t = max(0.0, min(1.0, (val - vmin) / (vmax - vmin)))
            except (TypeError, ValueError):
                t = 0.5
            fill = theme["accent"] if row.get("highlight") else color_scale(theme, t, scale_mode)
            opacity = "1"
        else:
            fill = theme["land"]
            opacity = "1"
        paths.append(
            f'<path d="{" ".join(d_parts)}" fill="{fill}" fill-opacity="{opacity}" '
            f'stroke="{theme["land_stroke"]}" stroke-width="0.8" stroke-linejoin="round"/>'
        )

    feature_by_iso = {feature_iso(f): f for f in features}

    # Callout labels: data.labels has priority; fallback to rows.
    label_specs = data.get("labels")
    if not isinstance(label_specs, list) or not label_specs:
        label_specs = [r for r in rows if r.get("label") is not False]
    label_items = []
    for spec_row in label_specs:
        iso = str(spec_row.get("iso3") or "").upper()
        feat = feature_by_iso.get(iso)
        if not feat:
            continue
        centroid = feature_centroid(feat)
        if not centroid:
            continue
        lon, lat = centroid
        if not (min_lon - 2 <= lon <= max_lon + 2 and min_lat - 2 <= lat <= max_lat + 2):
            continue
        ax, ay = proj.point(lon, lat)
        dx = float(spec_row.get("dx") or 0)
        dy = float(spec_row.get("dy") or 0)
        label_items.append((spec_row, ax, ay, ax + dx, ay + dy))

    clamp_info = []
    for row, ax, ay, tx, ty in label_items:
        display = fmt_value(row.get("value"), row.get("display")) if row.get("value") is not None else ""
        text = str(row.get("text") or "")
        est = max(len(display) + len(str(row.get("label") or "")), len(text)) * 10 + 24
        if abs(tx - ax) > 4:
            anchor = "start" if tx > ax else "end"
        else:
            anchor = "middle"
        if anchor == "start":
            tx = min(tx, width - est)
        elif anchor == "end":
            tx = max(tx, est)
        else:
            tx = min(max(tx, est / 2), width - est / 2)
        ty = min(max(ty, 26), height - 18)
        clamp_info.append((row, ax, ay, tx, ty))

    count = max(1, len(label_items))
    base_font = 46 if count <= 7 else 36 if count <= 13 else 28
    labels_svg: list[str] = []
    for row, ax, ay, tx, ty in clamp_info:
        display = fmt_value(row.get("value"), row.get("display")) if row.get("value") is not None else ""
        label = str(row.get("label") or "")
        text = str(row.get("text") or "")
        highlight = bool(row.get("highlight"))
        color = theme["accent"] if highlight else theme["text"]
        outline = theme["bg"]
        leader = ""
        if abs(tx - ax) > 1 or abs(ty - ay) > 1:
            leader = (
                f'<line x1="{ax:.1f}" y1="{ay:.1f}" x2="{tx:.1f}" y2="{ty:.1f}" '
                f'stroke="{color}" stroke-width="2" opacity="0.85"/>'
                f'<circle cx="{ax:.1f}" cy="{ay:.1f}" r="4.5" fill="{color}"/>'
            )
            if abs(tx - ax) > 4:
                anchor = "start" if tx > ax else "end"
            else:
                anchor = "middle"
        else:
            anchor = "middle"
        if text:
            labels_svg.append(
                f'<g>{leader}'
                f'<text x="{tx:.1f}" y="{ty + 7:.1f}" text-anchor="{anchor}" '
                f'font-size="{max(18, int(base_font * 0.58))}" font-weight="900" '
                f'fill="{color}" stroke="{outline}" stroke-width="6" paint-order="stroke" '
                f'style="font-family:\'Lato\',\'DejaVu Sans\',sans-serif">{esc(text)}</text>'
                f'</g>'
            )
        else:
            size = base_font if len(display) <= 4 else int(base_font * 0.7)
            labels_svg.append(
                f'<g>{leader}'
                f'<text x="{tx:.1f}" y="{ty:.1f}" text-anchor="{anchor}" '
                f'font-size="{size}" font-weight="900" fill="{color}" stroke="{outline}" '
                f'stroke-width="7" paint-order="stroke" '
                f'style="font-family:\'Lato\',\'DejaVu Sans\',sans-serif">{esc(display)}</text>'
                f'<text x="{tx:.1f}" y="{ty + max(18, size * 0.58):.1f}" text-anchor="{anchor}" '
                f'font-size="{max(13, int(size * 0.36))}" font-weight="800" fill="{theme["text"]}" '
                f'stroke="{outline}" stroke-width="4" paint-order="stroke" '
                f'letter-spacing="0.02em" style="font-family:\'Lato\',\'DejaVu Sans\',sans-serif">'
                f'{esc(label.upper())}</text>'
                f'</g>'
            )

    grid_svg = ""
    if show_grid:
        step = max(40, width // 16)
        lines = []
        for gx in range(0, width + step, step):
            lines.append(
                f'<line x1="{gx}" y1="0" x2="{gx}" y2="{height}" stroke="{theme["grid"]}" stroke-width="1"/>'
            )
        for gy in range(0, height + step, step):
            lines.append(
                f'<line x1="0" y1="{gy}" x2="{width}" y2="{gy}" stroke="{theme["grid"]}" stroke-width="1"/>'
            )
        grid_svg = f'<g opacity="0.55">{"".join(lines)}</g>'

    clip_defs = (
        f'<defs><clipPath id="mapclip"><rect x="0" y="0" width="{width}" height="{height}"/></clipPath></defs>'
    )
    svg = (
        f'<svg viewBox="0 0 {width} {height}" width="{width}" height="{height}" '
        f'xmlns="http://www.w3.org/2000/svg" role="img" style="overflow:hidden">'
        f"{clip_defs}{grid_svg}"
        f'<g clip-path="url(#mapclip)">{"".join(paths)}</g>'
        f"{''.join(labels_svg)}</svg>"
    )
    bins = build_legend_bins(rows, vmin, vmax, center, scale_mode)
    return svg, bins


def build_legend_bins(rows: list, vmin: float, vmax: float, center: float, mode: str):
    values = []
    for row in rows:
        try:
            values.append(float(row.get("value")))
        except (TypeError, ValueError):
            pass
    if not values:
        return []
    if mode == "diverging":
        lo = [v for v in values if v < center]
        hi = [v for v in values if v >= center]
        cuts = []
        if lo:
            cuts += [min(lo), min(lo) + (center - min(lo)) * 0.5, center]
        if hi:
            cuts += [center + (max(hi) - center) * 0.5, max(hi)]
        cuts = sorted(set(round(c, 2) for c in cuts))
        bins = []
        for i in range(len(cuts) - 1):
            a, b = cuts[i], cuts[i + 1]
            mid = (a + b) / 2
            t = 0.5 * ((a - vmin) / max(1e-9, center - vmin)) if mid < center else (
                0.5 + 0.5 * ((mid - center) / max(1e-9, vmax - center))
            )
            bins.append({"a": a, "b": b, "color": color_scale(THEMES["paper"], t, mode)})
        return bins
    n = 5
    step = (vmax - vmin) / n
    bins = []
    for i in range(n):
        a, b = vmin + i * step, vmin + (i + 1) * step
        t = i / max(1, n - 1)
        bins.append({"a": a, "b": b, "color": color_scale(THEMES["paper"], t, mode)})
    return bins


def bin_label(a: float, b: float, unit: str) -> str:
    def short(v: float) -> str:
        if abs(v) >= 1000:
            return f"{v / 1000:.1f}".rstrip("0").rstrip(".").replace(".", ",") + " mil"
        if float(v).is_integer():
            return f"{int(v)}"
        return f"{v:.1f}".rstrip("0").rstrip(".").replace(".", ",")

    return f"{short(a)}–{short(b)}{(' ' + unit) if unit else ''}"


def base_css(theme: dict, width: int, height: int) -> str:
    return f"""
    @page {{ size: {width}px {height}px; margin: 0; }}
    * {{ box-sizing: border-box; }}
    html, body {{ margin: 0; padding: 0; width: {width}px; height: {height}px;
      overflow: hidden; background: {theme['bg']}; color: {theme['text']};
      font-family: 'Lato', 'DejaVu Sans', sans-serif; -webkit-font-smoothing: antialiased; }}
    .frame {{ width: {width}px; height: {height}px; padding: 48px 52px 38px;
      display: flex; flex-direction: column; position: relative;
      background: radial-gradient(circle at 78% 8%, {theme['bg2']} 0%, {theme['bg']} 58%); }}
    .eyebrow {{ font-size: 20px; font-weight: 900; letter-spacing: .18em;
      text-transform: uppercase; color: {theme['accent']}; }}
    h1.title {{ margin: 10px 0 0; font-size: 68px; line-height: .98; font-weight: 900;
      letter-spacing: -.025em; color: {theme['text']}; max-width: 97%; }}
    .subtitle {{ margin-top: 12px; font-size: 24px; line-height: 1.24;
      color: {theme['muted']}; max-width: 92%; }}
    .footer {{ margin-top: auto; display: flex; justify-content: space-between;
      align-items: center; gap: 20px; font-size: 16px; color: {theme['muted']};
      padding-top: 14px; position: relative; z-index: 3; }}
    .footer .brand {{ font-weight: 900; color: {theme['text']}; white-space: nowrap;
      letter-spacing: -.01em; }}
    """


def render_map_html(spec: dict) -> tuple[str, int, int]:
    theme_name = str(spec.get("theme") or "ink")
    theme = THEMES.get(theme_name, THEMES["ink"])
    width, height = CANVASES[str(spec.get("canvas") or "4:5")]
    data = spec.get("data") or {}
    metrics = data.get("metrics") if isinstance(data.get("metrics"), list) else []
    benchmark = data.get("benchmark") if isinstance(data.get("benchmark"), dict) else None
    metric_h = 150 if metrics else 0
    head_h = 198 if not spec.get("subtitle") else 232
    foot_h = 62
    map_h = height - 48 - 38 - head_h - foot_h - metric_h - 16
    svg, bins = build_map_svg(spec, theme, width - 104, max(300, map_h))

    show_legend = data.get("legend", theme_name == "paper")
    unit = str(data.get("unit") or "")
    legend_html = ""
    if show_legend and bins:
        items = []
        for b in bins:
            items.append(
                f'<div class="leg-item"><span class="leg-swatch" style="background:{b["color"]}"></span>'
                f'<span>{esc(bin_label(b["a"], b["b"], unit))}</span></div>'
            )
        items.append(
            f'<div class="leg-item"><span class="leg-swatch" style="background:{theme["land"]}"></span>'
            f'<span>Sin dato</span></div>'
        )
        legend_title = str(data.get("legend_title") or data.get("value_label") or "Escala")
        legend_html = (
            f'<div class="legend"><div class="legend-title">{esc(legend_title)}</div>'
            + "".join(items)
            + "</div>"
        )

    benchmark_html = ""
    if benchmark:
        benchmark_html = (
            f'<div class="benchmark"><div class="bench-label">{esc(benchmark.get("label") or "")}</div>'
            f'<div class="bench-value">{esc(benchmark.get("display") or fmt_value(benchmark.get("value")))}</div></div>'
        )

    metrics_html = ""
    if metrics:
        cols = []
        for m in metrics:
            cols.append(
                f'<div class="metric"><div class="metric-value">{esc(m.get("value") or "")}</div>'
                f'<div class="metric-label">{esc(m.get("label") or "")}</div>'
                f'{f"<div class=metic-sub>{esc(m.get(chr(115)+chr(117)+chr(98)))}</div>" if m.get("sub") else ""}'
                f"</div>"
            )
        metrics_html = f'<div class="metrics">{"".join(cols)}</div>'

    dark = theme_name in ("ink", "night")
    title_size = 66 if len(str(spec.get("title") or "")) <= 52 else 56
    css = base_css(theme, width, height) + f"""
    .frame {{ background: {'radial-gradient(circle at 70% 12%, #141826 0%, #06070a 55%)' if dark else 'linear-gradient(180deg, #f9f8f4 0%, #f4f1e8 100%)'}; }}
    .eyebrow {{ color: {theme['accent'] if dark else '#189a3d'}; }}
    h1.title {{ font-size: {title_size}px; }}
    .map-wrap {{ position: relative; flex: 1; min-height: 0; margin-top: 8px;
      display: flex; align-items: center; justify-content: center; overflow: hidden; }}
    .map-wrap svg {{ width: 100%; height: 100%; display: block; overflow: hidden; }}
    .legend {{ position: absolute; left: 0; bottom: 6px; background: {'rgba(10,13,20,0.82)' if dark else 'rgba(255,255,255,0.92)'};
      border: 1px solid {theme['card_border']}; border-radius: 4px; padding: 12px 14px;
      display: flex; flex-direction: column; gap: 5px; min-width: 168px;
      backdrop-filter: blur(8px); }}
    .legend-title {{ font-size: 12px; font-weight: 900; letter-spacing: .1em;
      text-transform: uppercase; color: {theme['muted']}; margin-bottom: 3px; }}
    .leg-item {{ display: flex; align-items: center; gap: 8px; font-size: 14px;
      font-weight: 700; color: {theme['text']}; white-space: nowrap; }}
    .leg-swatch {{ width: 20px; height: 14px; border-radius: 2px;
      border: 1px solid rgba(0,0,0,0.12); flex: 0 0 auto; }}
    .benchmark {{ position: absolute; right: 4px; bottom: 16px; text-align: right;
      border-top: 3px solid {theme['text']}; padding-top: 8px; min-width: 150px; }}
    .bench-label {{ font-size: 13px; font-weight: 800; color: {theme['muted']};
      text-transform: uppercase; letter-spacing: .08em; }}
    .bench-value {{ font-size: 42px; font-weight: 900; line-height: 1;
      color: {theme['accent'] if dark else '#0e1116'}; margin-top: 2px; }}
    .metrics {{ display: flex; gap: 36px; align-items: flex-end; padding: 18px 0 6px;
      border-top: 1px solid {theme['card_border']}; }}
    .metric {{ flex: 1; min-width: 0; }}
    .metric-value {{ font-size: 54px; font-weight: 900; line-height: .95;
      color: {theme['accent'] if dark else '#0e1116'}; letter-spacing: -.02em; }}
    .metric-label {{ margin-top: 6px; font-size: 14px; font-weight: 800;
      color: {theme['muted']}; text-transform: uppercase; letter-spacing: .08em; }}
    .sub {{ font-size: 13px; color: {theme['muted']}; margin-top: 2px; }}
    """
    body = f"""
    <div class="frame theme-{esc(theme_name)}">
      {f'<div class="eyebrow">{esc(spec.get("eyebrow"))}</div>' if spec.get('eyebrow') else ''}
      <h1 class="title">{esc(spec.get('title') or '')}</h1>
      {f'<div class="subtitle">{esc(spec.get("subtitle"))}</div>' if spec.get('subtitle') else ''}
      <div class="map-wrap">{svg}{legend_html}{benchmark_html}</div>
      {metrics_html}
      <div class="footer">
        <span>{esc(spec.get('source') or '')}</span>
        <span class="brand">{esc(spec.get('brand') or 'josegellida.com')}</span>
      </div>
    </div>
    """
    return (
        '<!doctype html><html lang="es"><head><meta charset="utf-8"><style>'
        f"{css}</style></head><body>{body}</body></html>",
        width,
        height,
    )


def parse_metric(text: object) -> float | None:
    if isinstance(text, (int, float)):
        return float(text)
    if not text:
        return None
    cleaned = str(text).replace(".", "").replace(",", ".")
    digits = "".join(ch for ch in cleaned if ch.isdigit() or ch in ".-")
    try:
        return float(digits)
    except ValueError:
        return None


def render_ranking_html(spec: dict) -> tuple[str, int, int]:
    theme_name = str(spec.get("theme") or "ink")
    theme = THEMES.get(theme_name, THEMES["ink"])
    dark = theme_name in ("ink", "night")
    width, height = CANVASES[str(spec.get("canvas") or "4:5")]
    data = spec.get("data") or {}
    rows = data.get("rows") or []
    n = max(1, len(rows))
    cols = int(data.get("columns") or (4 if n <= 12 else 5 if n <= 25 else 6))
    cols = max(2, min(6, cols))
    grid_rows = max(1, math.ceil(n / cols))

    head_h = 180 if not spec.get("subtitle") else 216
    foot_h = 62
    grid_h = height - 48 - 38 - head_h - foot_h - 14
    gap_x = 20
    gap_y = 16
    available_w = width - 104
    card_w = (available_w - gap_x * (cols - 1)) / cols
    card_h = min((grid_h - gap_y * (grid_rows - 1)) / grid_rows, card_w * 1.38)
    scale = min(1.0, card_w / 185.0, card_h / 185.0)

    values = [parse_metric(r.get("metric") if r.get("metric") is not None else r.get("value")) for r in rows]
    numeric_values = [v for v in values if v is not None]
    max_val = max(numeric_values) if numeric_values else 1.0

    rank_size = max(18, int(30 * scale))
    label_size = max(13, int(23 * scale))
    sub_size = max(11, int(14 * scale))
    value_size = max(15, int(27 * scale))
    icon_size = max(20, int(36 * scale))
    bar_h = max(4, int(6 * scale))

    cards = []
    for idx, row in enumerate(rows):
        highlight = bool(row.get("highlight"))
        rank = row.get("rank", idx + 1)
        icon = str(row.get("icon") or "")
        label = str(row.get("label") or "")
        subtitle = str(row.get("subtitle") or "")
        value = str(row.get("value") or "")
        val_num = values[idx] if idx < len(values) else None
        bar_pct = 0
        if val_num is not None and max_val > 0:
            bar_pct = max(4, min(100, val_num / max_val * 100))
        card_cls = "card highlight" if highlight else "card"
        cards.append(
            f'<div class="{card_cls}">'
            f'<div class="card-top"><span class="rank">{esc(rank)}</span>'
            f'<span class="icon">{esc(icon)}</span></div>'
            f'<div class="label">{esc(label)}</div>'
            f'{f"<div class=sub>{esc(subtitle)}</div>" if subtitle else ""}'
            f'<div class="value">{esc(value)}</div>'
            f'<div class="bar-track"><div class="bar-fill" style="width:{bar_pct:.1f}%"></div></div>'
            f'</div>'
        )

    accent = theme["accent"]
    muted_accent = theme["muted"]
    css = base_css(theme, width, height) + f"""
    .frame {{ background: {'linear-gradient(180deg, #090b10 0%, #06070a 100%)' if dark else 'linear-gradient(180deg, #faf8f3 0%, #f2eee4 100%)'}; }}
    .eyebrow {{ color: {accent if dark else '#189a3d'}; }}
    h1.title {{ font-size: {64 if len(str(spec.get('title') or '')) <= 48 else 54}px; }}
    .grid {{ flex: 1; display: grid; grid-template-columns: repeat({cols}, 1fr);
      grid-auto-rows: {card_h:.1f}px; gap: {gap_y}px {gap_x}px; margin-top: 10px;
      min-height: 0; align-content: center; }}
    .card {{ position: relative; display: flex; flex-direction: column;
      align-items: flex-start; justify-content: flex-start; padding: {int(12 * scale)}px 4px {int(8 * scale)}px;
      border-top: 1.5px solid {theme['card_border']}; background: transparent; }}
    .card.highlight {{ border-top: 3px solid {accent}; }}
    .card-top {{ display: flex; align-items: center; justify-content: space-between;
      width: 100%; margin-bottom: {max(4, int(8 * scale))}px; }}
    .rank {{ font-size: {rank_size}px; font-weight: 900; line-height: 1;
      color: {accent if dark else '#9aa0a8'}; font-family: 'Lato', sans-serif;
      letter-spacing: -.04em; }}
    .card.highlight .rank {{ color: {accent}; }}
    .icon {{ font-size: {icon_size}px; line-height: 1; font-family: 'Noto Color Emoji', 'Lato', sans-serif; }}
    .label {{ font-size: {label_size}px; font-weight: 900; line-height: 1.05;
      color: {theme['card_text']}; max-width: 100%; overflow: hidden;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }}
    .sub {{ font-size: {sub_size}px; font-weight: 700; color: {theme['muted']};
      margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }}
    .value {{ margin-top: auto; padding-top: {max(4, int(8 * scale))}px;
      font-size: {value_size}px; font-weight: 900; line-height: 1;
      color: {accent if dark else '#0e1116'}; white-space: nowrap; max-width: 100%;
      overflow: hidden; text-overflow: ellipsis; letter-spacing: -.02em; }}
    .bar-track {{ width: 100%; height: {bar_h}px; margin-top: {max(4, int(7 * scale))}px;
      background: {theme['grid']}; overflow: hidden; }}
    .bar-fill {{ height: 100%; background: {accent if dark else '#189a3d'}; }}
    .card.highlight .bar-fill {{ background: {accent if dark else '#189a3d'}; }}
    .card:not(.highlight) .bar-fill {{ background: {theme['accent2'] if dark else '#5d6673'}; }}
    """
    body = f"""
    <div class="frame theme-{esc(theme_name)}">
      {f'<div class="eyebrow">{esc(spec.get("eyebrow"))}</div>' if spec.get('eyebrow') else ''}
      <h1 class="title">{esc(spec.get('title') or '')}</h1>
      {f'<div class="subtitle">{esc(spec.get("subtitle"))}</div>' if spec.get('subtitle') else ''}
      <div class="grid">{''.join(cards)}</div>
      <div class="footer">
        <span>{esc(spec.get('source') or '')}</span>
        <span class="brand">{esc(spec.get('brand') or 'josegellida.com')}</span>
      </div>
    </div>
    """
    return (
        '<!doctype html><html lang="es"><head><meta charset="utf-8"><style>'
        f"{css}</style></head><body>{body}</body></html>",
        width,
        height,
    )


def _theme(spec: dict, default: str = "paper"):
    name = str(spec.get("theme") or default)
    if name not in THEMES:
        name = default
    return name, THEMES[name]


def _rows(spec: dict) -> list[dict]:
    data = spec.get("data") or {}
    rows = data.get("rows")
    return rows if isinstance(rows, list) else []


def _field(row: dict, data: dict, names: tuple[str, ...], fallback: object = "") -> object:
    for suffix in ("_key",):
        for base in names:
            key = data.get(base + suffix)
            if key and row.get(str(key)) not in (None, ""):
                return row.get(str(key))
    for name in names:
        if row.get(name) not in (None, ""):
            return row.get(name)
    return fallback


def _to_float(value: object) -> float | None:
    if isinstance(value, (int, float)):
        return float(value)
    if value is None:
        return None
    s = str(value).strip().replace(" ", "").replace("%", "").replace("$", "")
    if not s:
        return None
    if "," in s and "." in s:
        s = s.replace(".", "").replace(",", ".")
    elif "," in s:
        s = s.replace(",", ".")
    try:
        return float(s)
    except ValueError:
        return None


def _truncate(text: str, max_chars: int) -> str:
    text = str(text).strip()
    return text if len(text) <= max_chars else text[: max_chars - 1].rstrip() + "…"


def _chart_shell(
    spec: dict, theme: dict, theme_name: str, width: int, height: int, svg: str, extra_css: str = ""
):
    dark = theme_name in ("ink", "night")
    accent = theme["accent"] if dark else "#0f766e"
    css = base_css(theme, width, height) + f"""
    .frame {{ background: {'linear-gradient(180deg, #090b10 0%, #06070a 100%)' if dark else 'linear-gradient(180deg, #faf8f3 0%, #f2eee4 100%)'}; }}
    .eyebrow {{ color: {accent}; }}
    h1.title {{ font-size: {60 if len(str(spec.get('title') or '')) <= 52 else 50}px; }}
    .chart-wrap {{ flex: 1; min-height: 0; margin-top: 14px; display: flex;
      align-items: center; justify-content: center; overflow: hidden; }}
    .chart-wrap svg {{ width: 100%; height: 100%; display: block; overflow: hidden; }}
    {extra_css}
    """
    body = f"""
    <div class="frame theme-{esc(theme_name)}">
      {f'<div class="eyebrow">{esc(spec.get("eyebrow"))}</div>' if spec.get('eyebrow') else ''}
      <h1 class="title">{esc(spec.get('title') or '')}</h1>
      {f'<div class="subtitle">{esc(spec.get("subtitle"))}</div>' if spec.get('subtitle') else ''}
      <div class="chart-wrap">{svg}</div>
      <div class="footer">
        <span>{esc(spec.get('source') or '')}</span>
        <span class="brand">{esc(spec.get('brand') or 'josegellida.com')}</span>
      </div>
    </div>
    """
    return (
        '<!doctype html><html lang="es"><head><meta charset="utf-8"><style>'
        f"{css}</style></head><body>{body}</body></html>",
        width,
        height,
    )


def render_bar_html(spec: dict):
    theme_name, theme = _theme(spec, "paper")
    dark = theme_name in ("ink", "night")
    width, height = CANVASES[str(spec.get("canvas") or "4:5")]
    data = spec.get("data") or {}
    rows = _rows(spec)
    if data.get("sort") == "desc":
        rows = sorted(rows, key=lambda r: _to_float(_field(r, data, ("value", "valor"))) or 0, reverse=True)
    elif data.get("sort") == "asc":
        rows = sorted(rows, key=lambda r: _to_float(_field(r, data, ("value", "valor"))) or 0)
    limit = int(data.get("max_items") or 20)
    rows = rows[:limit]
    if not rows:
        raise SystemExit("bar_chart necesita filas en data.rows o data_file")
    values = [_to_float(_field(r, data, ("value", "valor"))) or 0 for r in rows]
    vmin = min(values)
    vmax = max(values)
    span = (vmax - vmin) or 1.0
    scale_mode = str(data.get("color_mode") or "sequential").lower()
    base_color = theme["accent2"] if dark else "#0f766e"
    hi_color = theme["accent"] if dark else "#d97706"
    grid_color = theme["grid"]

    svg_w = width - 104
    head_h = 196 if not spec.get("subtitle") else 230
    svg_h = height - 48 - 38 - head_h - 62 - 24
    pad_top = 12
    pad_bottom = 12
    row_h = (svg_h - pad_top - pad_bottom) / len(rows)
    label_w = min(300, max(150, svg_w * 0.33))
    value_w = 128
    bar_x = label_w + 14
    bar_max = svg_w - bar_x - value_w - 14
    max_abs = max(vmax, 0.1)
    font_label = max(15, min(24, int(row_h * 0.36)))
    font_value = max(16, min(28, int(row_h * 0.4)))

    parts = []
    for idx, row in enumerate(rows):
        label = str(_field(row, data, ("label", "name", "country", "Entity", "entity", "date", "País")))
        value = values[idx]
        display = str(_field(row, data, ("display", "label_value"), fmt_value(value)))
        highlight = bool(row.get("highlight"))
        y = pad_top + idx * row_h
        cy = y + row_h * 0.48
        color = hi_color if highlight else (
            color_scale(theme, (value - vmin) / span, scale_mode) if scale_mode == "sequential" else base_color
        )
        if not highlight and scale_mode == "sequential":
            color = blend_hex(theme["card_border"], base_color, 0.35 + 0.65 * (value - vmin) / span)
            if dark:
                color = blend_hex("#252c3d", theme["accent2"], 0.25 + 0.75 * (value - vmin) / span)
        bar_w = max(6.0, bar_max * (max(value, 0) / max_abs))
        ty = cy + font_label * 0.34
        parts.append(
            f'<line x1="0" x2="{svg_w}" y1="{y:.1f}" y2="{y:.1f}" stroke="{grid_color}" stroke-width="1" opacity="0.5"/>'
            f'<text x="0" y="{ty:.1f}" font-size="{font_label}" font-weight="{900 if highlight else 700}" '
            f'fill="{theme["text"]}" style="font-family:\'Lato\',\'DejaVu Sans\',sans-serif">'
            f'{esc(_truncate(label, 30))}</text>'
            f'<rect x="{bar_x:.1f}" y="{cy - row_h * 0.22:.1f}" width="{bar_w:.1f}" '
            f'height="{max(8, row_h * 0.44):.1f}" rx="{min(6, row_h * 0.12):.1f}" fill="{color}"/>'
            f'<text x="{svg_w}" y="{ty:.1f}" text-anchor="end" font-size="{font_value}" '
            f'font-weight="900" fill="{hi_color if highlight else theme["text"]}" '
            f'style="font-family:\'Lato\',\'DejaVu Sans\',sans-serif;font-variant-numeric:tabular-nums">'
            f'{esc(_truncate(display, 14))}</text>'
        )
    svg = (
        f'<svg viewBox="0 0 {svg_w} {svg_h}" width="{svg_w}" height="{svg_h}" '
        f'xmlns="http://www.w3.org/2000/svg" role="img">{"".join(parts)}</svg>'
    )
    return _chart_shell(spec, theme, theme_name, width, height, svg)


def render_line_html(spec: dict):
    theme_name, theme = _theme(spec, "ink")
    dark = theme_name in ("ink", "night")
    width, height = CANVASES[str(spec.get("canvas") or "4:5")]
    data = spec.get("data") or {}
    raw_rows = _rows(spec)
    rows = []
    for row in raw_rows:
        x = str(_field(row, data, ("x", "date", "year", "Year", "fecha", "label")))
        y = _to_float(_field(row, data, ("y", "value", "Value", "valor")))
        if y is None:
            continue
        rows.append({"x": x, "y": y, "highlight": bool(row.get("highlight"))})
    if len(rows) < 2:
        raise SystemExit("line_chart necesita al menos 2 filas con x e y numéricos")
    svg_w = width - 104
    head_h = 196 if not spec.get("subtitle") else 230
    svg_h = height - 48 - 38 - head_h - 62 - 24
    pad_l, pad_r, pad_t, pad_b = 74, 24, 40, 60
    plot_w = svg_w - pad_l - pad_r
    plot_h = svg_h - pad_t - pad_b
    ys = [r["y"] for r in rows]
    ymin, ymax = min(ys), max(ys)
    if ymin == ymax:
        ymin -= 1
        ymax += 1
    pad = (ymax - ymin) * 0.08
    ymin -= pad
    ymax += pad
    accent = theme["accent"] if dark else "#0f766e"
    grid_color = theme["grid"]

    def px(i: int) -> float:
        return pad_l + (i / max(1, len(rows) - 1)) * plot_w

    def py(v: float) -> float:
        return pad_t + plot_h - ((v - ymin) / (ymax - ymin)) * plot_h

    parts = []
    for k in range(5):
        val = ymin + (ymax - ymin) * k / 4
        gy = py(val)
        parts.append(
            f'<line x1="{pad_l}" x2="{svg_w - pad_r}" y1="{gy:.1f}" y2="{gy:.1f}" '
            f'stroke="{grid_color}" stroke-width="1" stroke-dasharray="3 6" opacity="0.7"/>'
            f'<text x="{pad_l - 12}" y="{gy + 5:.1f}" text-anchor="end" font-size="15" '
            f'fill="{theme["muted"]}" style="font-family:\'Lato\',sans-serif">{esc(fmt_value(round(val, 2)))}</text>'
        )
    pts = [(px(i), py(r["y"])) for i, r in enumerate(rows)]
    path = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    area = f"M{pts[0][0]:.1f},{pad_t + plot_h:.1f} L" + " L".join(
        f"{x:.1f},{y:.1f}" for x, y in pts
    ) + f" L{pts[-1][0]:.1f},{pad_t + plot_h:.1f} Z"
    grad = (
        f'<defs><linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">'
        f'<stop offset="0%" stop-color="{accent}" stop-opacity="0.35"/>'
        f'<stop offset="100%" stop-color="{accent}" stop-opacity="0.02"/></linearGradient></defs>'
    )
    parts.append(grad)
    parts.append(f'<path d="{area}" fill="url(#areaGrad)"/>')
    parts.append(
        f'<path d="{path}" fill="none" stroke="{accent}" stroke-width="5" '
        'stroke-linecap="round" stroke-linejoin="round"/>'
    )
    for i, (x, y) in enumerate(pts):
        if i == len(pts) - 1 or rows[i].get("highlight"):
            parts.append(
                f'<circle cx="{x:.1f}" cy="{y:.1f}" r="8" fill="{theme["accent"]}" '
                f'stroke="{theme["bg"]}" stroke-width="3"/>'
            )
    last = rows[-1]
    lx, ly = pts[-1]
    label_text = str(_field(raw_rows[-1], data, ("display",), fmt_value(last["y"])))
    parts.append(
        f'<text x="{min(lx + 12, svg_w - 10):.1f}" y="{max(ly - 16, 24):.1f}" '
        f'text-anchor="{"end" if lx > svg_w - 120 else "start"}" font-size="28" font-weight="900" '
        f'fill="{theme["accent"]}" stroke="{theme["bg"]}" stroke-width="5" paint-order="stroke" '
        f'style="font-family:\'Lato\',sans-serif">{esc(label_text)}</text>'
    )
    step = max(1, len(rows) // 5)
    for i in range(0, len(rows), step):
        x = px(i)
        parts.append(
            f'<text x="{x:.1f}" y="{svg_h - 18}" text-anchor="middle" font-size="16" '
            f'fill="{theme["muted"]}" style="font-family:\'Lato\',sans-serif">'
            f'{esc(_truncate(rows[i]["x"], 10))}</text>'
        )
    if len(rows) - 1 not in range(0, len(rows), step):
        x = px(len(rows) - 1)
        parts.append(
            f'<text x="{x:.1f}" y="{svg_h - 18}" text-anchor="end" font-size="16" '
            f'fill="{theme["muted"]}" style="font-family:\'Lato\',sans-serif">'
            f'{esc(_truncate(rows[-1]["x"], 10))}</text>'
        )
    if data.get("y_label"):
        parts.append(
            f'<text x="{pad_l}" y="22" font-size="15" font-weight="800" letter-spacing="0.08em" '
            f'text-transform="uppercase" fill="{theme["muted"]}" '
            f'style="font-family:\'Lato\',sans-serif">{esc(str(data["y_label"]).upper())}</text>'
        )
    svg = (
        f'<svg viewBox="0 0 {svg_w} {svg_h}" width="{svg_w}" height="{svg_h}" '
        f'xmlns="http://www.w3.org/2000/svg" role="img">{"".join(parts)}</svg>'
    )
    return _chart_shell(spec, theme, theme_name, width, height, svg)


def render_scatter_html(spec: dict):
    theme_name, theme = _theme(spec, "ink")
    dark = theme_name in ("ink", "night")
    width, height = CANVASES[str(spec.get("canvas") or "4:5")]
    data = spec.get("data") or {}
    raw_rows = _rows(spec)
    series_key = str(data.get("series_key") or "")
    primary_series = str(data.get("primary_series") or "")
    reference_series = str(data.get("reference_series") or "")
    x_scale = str(data.get("x_scale") or "linear").lower()
    show_reference_points = bool(data.get("reference_points", False))

    def transform_x(value: float) -> float:
        return math.log10(value) if x_scale == "log" else value

    rows = []
    for row in raw_rows:
        x_raw = _to_float(_field(row, data, ("x", "gdp", "value_x")))
        y = _to_float(_field(row, data, ("y", "happiness", "value_y")))
        if x_raw is None or y is None:
            continue
        if x_scale == "log" and x_raw <= 0:
            continue
        rows.append(
            {
                "x_raw": x_raw,
                "x": transform_x(x_raw),
                "y": y,
                "series": str(row.get(series_key) or "") if series_key else "",
                "label": str(_field(row, data, ("label", "country", "name", "Entity"))),
                "highlight": row.get("highlight") in (True, "true", "True", 1, "1"),
                "dx": float(row.get("dx") or 0),
                "dy": float(row.get("dy") or 0),
                "text": str(row.get("text") or ""),
            }
        )
    if len(rows) < 2:
        raise SystemExit("scatter_plot necesita al menos 2 filas con x e y numéricos")

    primary_rows = rows
    if series_key and primary_series:
        filtered = [r for r in rows if r["series"] == primary_series]
        if len(filtered) >= 2:
            primary_rows = filtered
    reference_rows = []
    if series_key and reference_series:
        reference_rows = [r for r in rows if r["series"] == reference_series]

    svg_w = width - 104
    head_h = 196 if not spec.get("subtitle") else 230
    svg_h = height - 48 - 38 - head_h - 62 - 24
    pad_l, pad_r, pad_t, pad_b = 74, 30, 36, 58
    plot_w = svg_w - pad_l - pad_r
    plot_h = svg_h - pad_t - pad_b
    xs = [r["x"] for r in rows]
    ys = [r["y"] for r in rows]
    xmin, xmax = min(xs), max(xs)
    ymin, ymax = min(ys), max(ys)
    if xmin == xmax:
        xmin -= 1
        xmax += 1
    if ymin == ymax:
        ymin -= 1
        ymax += 1
    xp = (xmax - xmin) * 0.05
    yp = (ymax - ymin) * 0.08
    xmin -= xp
    xmax += xp
    ymin -= yp
    ymax += yp
    accent = theme["accent"] if dark else "#0f766e"
    point_color = theme["accent2"] if dark else "#0f766e"
    grid_color = theme["grid"]

    def px(v: float) -> float:
        return pad_l + (v - xmin) / (xmax - xmin) * plot_w

    def py(v: float) -> float:
        return pad_t + plot_h - (v - ymin) / (ymax - ymin) * plot_h

    def ols(points: list[dict]) -> tuple[float, float]:
        n = len(points)
        mx = sum(p["x"] for p in points) / n
        my = sum(p["y"] for p in points) / n
        denom = sum((p["x"] - mx) ** 2 for p in points)
        slope = sum((p["x"] - mx) * (p["y"] - my) for p in points) / denom if denom else 0
        return slope, my - slope * mx

    slope, intercept = ols(primary_rows)
    ref_slope, ref_intercept = ols(reference_rows) if len(reference_rows) >= 2 else (None, None)

    def fmt_axis_money(value: float) -> str:
        if value >= 1000:
            thousands = value / 1000
            label = f"{thousands:.0f}" if thousands >= 10 or float(thousands).is_integer() else f"{thousands:.1f}".replace(".", ",")
            return f"${label}k"
        return f"${value:.0f}"

    parts = []
    # y grid + optional explicit ticks
    y_ticks_spec = data.get("y_ticks")
    if isinstance(y_ticks_spec, list) and y_ticks_spec:
        y_ticks = [float(v) for v in y_ticks_spec if ymin <= float(v) <= ymax]
    else:
        y_ticks = [ymin + (ymax - ymin) * k / 4 for k in range(5)]
    for val in y_ticks:
        gy = py(val)
        parts.append(
            f'<line x1="{pad_l}" x2="{svg_w - pad_r}" y1="{gy:.1f}" y2="{gy:.1f}" '
            f'stroke="{grid_color}" stroke-width="1" stroke-dasharray="3 6" opacity="0.7"/>'
            f'<text x="{pad_l - 10}" y="{gy + 5:.1f}" text-anchor="end" font-size="14" '
            f'fill="{theme["muted"]}" style="font-family:\'Lato\',sans-serif">{esc(fmt_value(round(val, 1)))}</text>'
        )
    # x grid + ticks
    if x_scale == "log":
        x_ticks_spec = data.get("x_ticks")
        if isinstance(x_ticks_spec, list) and x_ticks_spec:
            x_tick_values = [float(v) for v in x_ticks_spec]
        else:
            x_tick_values = []
            for exp in range(0, 8):
                for mult in (1, 2, 5):
                    candidate = float(mult * (10 ** exp))
                    pos = transform_x(candidate)
                    if xmin <= pos <= xmax:
                        x_tick_values.append(candidate)
        for val in x_tick_values:
            pos = transform_x(val)
            if not (xmin <= pos <= xmax):
                continue
            gx = px(pos)
            parts.append(
                f'<line x1="{gx:.1f}" x2="{gx:.1f}" y1="{pad_t}" y2="{pad_t + plot_h}" '
                f'stroke="{grid_color}" stroke-width="1" stroke-dasharray="3 6" opacity="0.5"/>'
                f'<text x="{gx:.1f}" y="{svg_h - 24}" text-anchor="middle" font-size="14" '
                f'fill="{theme["muted"]}" style="font-family:\'Lato\',sans-serif">{esc(fmt_axis_money(val))}</text>'
            )
    else:
        for k in range(5):
            val = xmin + (xmax - xmin) * k / 4
            gx = px(val)
            parts.append(
                f'<line x1="{gx:.1f}" x2="{gx:.1f}" y1="{pad_t}" y2="{pad_t + plot_h}" '
                f'stroke="{grid_color}" stroke-width="1" stroke-dasharray="3 6" opacity="0.5"/>'
                f'<text x="{gx:.1f}" y="{svg_h - 24}" text-anchor="middle" font-size="14" '
                f'fill="{theme["muted"]}" style="font-family:\'Lato\',sans-serif">{esc(fmt_value(round(val, 1)))}</text>'
            )

    parts.append(
        f'<defs><clipPath id="plotclip"><rect x="{pad_l}" y="{pad_t}" '
        f'width="{plot_w}" height="{plot_h}"/></clipPath></defs>'
    )
    lx1, lx2 = xmin, xmax
    line_parts = []
    if ref_slope is not None and ref_intercept is not None:
        line_parts.append(
            f'<line x1="{px(lx1):.1f}" y1="{py(ref_intercept + ref_slope * lx1):.1f}" '
            f'x2="{px(lx2):.1f}" y2="{py(ref_intercept + ref_slope * lx2):.1f}" '
            f'stroke="{theme["muted"]}" stroke-width="2.0" stroke-dasharray="3 7" opacity="0.55"/>'
        )
    line_parts.append(
        f'<line x1="{px(lx1):.1f}" y1="{py(intercept + slope * lx1):.1f}" '
        f'x2="{px(lx2):.1f}" y2="{py(intercept + slope * lx2):.1f}" '
        f'stroke="{accent}" stroke-width="2.4" stroke-dasharray="8 6" opacity="0.75"/>'
    )
    if show_reference_points:
        for row in reference_rows:
            x, y = px(row["x"]), py(row["y"])
            line_parts.append(
                f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3.5" fill="{theme["muted"]}" '
                f'fill-opacity="0.22" stroke="none"/>'
            )
    for row in primary_rows:
        x, y = px(row["x"]), py(row["y"])
        r = 8 if row["highlight"] else 5
        fill = accent if row["highlight"] else point_color
        line_parts.append(
            f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{fill}" '
            f'fill-opacity="{0.95 if row["highlight"] else 0.5}" '
            f'stroke="{theme["bg"]}" stroke-width="2"/>'
        )
    parts.append(f'<g clip-path="url(#plotclip)">{"".join(line_parts)}</g>')

    for row in primary_rows:
        if not (row["highlight"] or row.get("text")):
            continue
        x, y = px(row["x"]), py(row["y"])
        tx = min(max(x + row["dx"] + 10, 12), svg_w - 120)
        ty = min(max(y + row["dy"] - 8, 22), svg_h - 22)
        text = row.get("text") or row["label"]
        parts.append(
            f'<text x="{tx:.1f}" y="{ty:.1f}" font-size="16" font-weight="900" '
            f'fill="{theme["text"]}" stroke="{theme["bg"]}" stroke-width="4" paint-order="stroke" '
            f'style="font-family:\'Lato\',sans-serif">{esc(_truncate(str(text), 18))}</text>'
        )
    if data.get("x_label"):
        parts.append(
            f'<text x="{svg_w - pad_r}" y="{svg_h - 4}" text-anchor="end" font-size="14" '
            f'font-weight="800" fill="{theme["muted"]}" style="font-family:\'Lato\',sans-serif">'
            f'{esc(str(data["x_label"]).upper())}</text>'
        )
    if data.get("y_label"):
        parts.append(
            f'<text x="8" y="{pad_t + 4}" font-size="14" font-weight="800" '
            f'fill="{theme["muted"]}" style="font-family:\'Lato\',sans-serif">'
            f'{esc(str(data["y_label"]).upper())}</text>'
        )
    svg = (
        f'<svg viewBox="0 0 {svg_w} {svg_h}" width="{svg_w}" height="{svg_h}" '
        f'xmlns="http://www.w3.org/2000/svg" role="img">{"".join(parts)}</svg>'
    )
    return _chart_shell(spec, theme, theme_name, width, height, svg)


def render_big_number_html(spec: dict):
    theme_name, theme = _theme(spec, "ink")
    dark = theme_name in ("ink", "night")
    width, height = CANVASES[str(spec.get("canvas") or "4:5")]
    data = spec.get("data") or {}
    value = str(data.get("value") or "")
    label = str(data.get("label") or "")
    sub = str(data.get("sub") or "")
    metrics = data.get("metrics") if isinstance(data.get("metrics"), list) else []
    accent = theme["accent"] if dark else "#0f766e"
    cards = ""
    if metrics:
        items = "".join(
            f'<div class="bn-metric"><div class="bn-mval">{esc(m.get("value") or "")}</div>'
            f'<div class="bn-mlabel">{esc(m.get("label") or "")}</div></div>'
            for m in metrics[:3]
        )
        cards = f'<div class="bn-metrics">{items}</div>'
    extra = f"""
    .bn-wrap {{ flex: 1; display: flex; flex-direction: column; justify-content: center;
      gap: 18px; }}
    .bn-value {{ font-size: 220px; line-height: .88; font-weight: 900; letter-spacing: -.055em;
      color: {accent}; }}
    .bn-label {{ font-size: 40px; line-height: 1.1; font-weight: 900; color: {theme['text']}; max-width: 92%; }}
    .bn-sub {{ font-size: 22px; line-height: 1.35; color: {theme['muted']}; max-width: 86%; }}
    .bn-metrics {{ display: flex; gap: 28px; border-top: 1px solid {theme['card_border']};
      padding-top: 18px; margin-top: 10px; }}
    .bn-metric {{ flex: 1; }}
    .bn-mval {{ font-size: 42px; font-weight: 900; color: {theme['text']}; line-height: 1; }}
    .bn-mlabel {{ font-size: 15px; font-weight: 800; letter-spacing: .06em;
      color: {theme['muted']}; text-transform: uppercase; margin-top: 6px; }}
    """
    svg = f'<div style="width:100%;height:100%;display:flex;flex-direction:column;justify-content:center">' \
          f'<div class="bn-value">{esc(value)}</div><div class="bn-label">{esc(label)}</div>' \
          f'{f"<div class=bn-sub>{esc(sub)}</div>" if sub else ""}{cards}</div>'
    return _chart_shell(spec, theme, theme_name, width, height, svg, extra)


RENDERERS = {
    "map_labels": render_map_html,
    "ranking_grid": render_ranking_html,
    "bar_chart": render_bar_html,
    "line_chart": render_line_html,
    "scatter_plot": render_scatter_html,
    "big_number": render_big_number_html,
}


def chromium_bin() -> str:
    for candidate in ("chromium", "chromium-browser", "google-chrome", "chrome"):
        path = shutil.which(candidate)
        if path:
            return path
    raise SystemExit("No encuentro Chromium/Chrome para renderizar")


def hydrate_spec(spec: dict, source_dir: Path) -> dict:
    spec = dict(spec)
    data = dict(spec.get("data") or {})
    data_file = spec.get("data_file")
    if data_file:
        candidates = [Path(str(data_file)), source_dir / str(data_file), ROOT / str(data_file)]
        path = next((p for p in candidates if p.exists()), None)
        if path is None:
            raise SystemExit(f"No encuentro data_file: {data_file}")
        if path.suffix.lower() == ".json":
            payload = json.loads(path.read_text(encoding="utf-8"))
            rows = payload if isinstance(payload, list) else payload.get("rows", [])
        else:
            import csv

            with path.open("r", encoding="utf-8-sig", newline="") as fh:
                rows = [dict(r) for r in csv.DictReader(fh)]
        data["rows"] = rows
    spec["data"] = data
    return spec


def render_spec(spec: dict, out_dir: Path, index: int | None = None, source_dir: Path | None = None) -> list[Path]:
    spec = hydrate_spec(spec, source_dir or out_dir)
    template = str(spec.get("template") or "").strip()
    if template not in RENDERERS:
        raise SystemExit(f"Plantilla no soportada: {template!r}. Usa: {', '.join(RENDERERS)}")
    html_doc, width, height = RENDERERS[template](spec)
    if spec.get("output"):
        custom = Path(str(spec["output"]))
        if not custom.is_absolute():
            custom = ROOT / custom
        if custom.suffix.lower() != ".png":
            custom = custom / (f"slide-{index}" if index is not None else "slide-1")
        elif index is not None:
            custom = custom.with_name(f"{custom.stem}-{index}{custom.suffix}")
        out_png = custom
    else:
        suffix = f"slide-{index}" if index is not None else "slide-1"
        out_png = out_dir / f"{suffix}.png"
    out_png.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(
        "w", suffix=".html", dir=str(out_dir), delete=False, encoding="utf-8"
    ) as fh:
        fh.write(html_doc)
        html_path = Path(fh.name)
    try:
        cmd = [
            chromium_bin(),
            "--headless=new",
            "--no-sandbox",
            "--disable-gpu",
            "--hide-scrollbars",
            f"--window-size={width},{height}",
            f"--screenshot={out_png}",
            html_path.as_uri(),
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=90)
        if proc.returncode != 0 or not out_png.exists():
            raise SystemExit(
                f"Error renderizando {out_png}: {proc.stderr[-500:] or proc.stdout[-500:]}"
            )
    finally:
        html_path.unlink(missing_ok=True)
    return [out_png]


def render_file(spec_path: Path) -> list[Path]:
    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    out_dir = spec_path.parent
    outputs: list[Path] = []
    slides = spec.get("slides")
    if isinstance(slides, list) and slides:
        common = {k: v for k, v in spec.items() if k != "slides"}
        for idx, slide in enumerate(slides, start=1):
            merged = {**common, **slide}
            outputs.extend(render_spec(merged, out_dir, index=idx, source_dir=spec_path.parent))
    else:
        outputs.extend(render_spec(spec, out_dir, source_dir=spec_path.parent))
    return outputs


def main() -> None:
    args = sys.argv[1:]
    if not args:
        raise SystemExit("Uso: render.py <ruta/spec.json> [--all]")
    if args[0] in ("--all", "-a"):
        specs = sorted(ROOT.glob("content/visuals/*/spec.json")) + sorted(
            ROOT.glob("scripts/social/specs/*.json")
        )
        if not specs:
            raise SystemExit("No hay specs en content/visuals/*/spec.json ni scripts/social/specs/*.json")
        outputs: list[Path] = []
        for spec_path in specs:
            if spec_path.parent.name.startswith("_"):
                continue
            outputs.extend(render_file(spec_path))
    else:
        outputs = render_file(Path(args[0]).resolve())
    for path in outputs:
        try:
            from PIL import Image

            with Image.open(path) as im:
                size = im.size
            print(f"OK: {path} ({size[0]}x{size[1]})")
        except Exception:
            print(f"OK: {path}")


if __name__ == "__main__":
    main()
