import { useMemo, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  CUBA_LONG_RUN_SERIES,
  type CubaLongRunPoint,
} from '../data/cubaProyectoAlternativoData';

const W = 900;
const H = 500;
const PAD_LEFT = 62;
const PAD_RIGHT = 24;
const PAD_TOP = 26;
const PAD_BOTTOM = 58;
const INNER_W = W - PAD_LEFT - PAD_RIGHT;
const INNER_H = H - PAD_TOP - PAD_BOTTOM;

const YEAR_MIN = 1950;
const YEAR_MAX = 2022;
const Y_MIN = 0;
const Y_MAX = 14000;
const X_TICKS = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];
const Y_TICKS = [0, 2000, 4000, 6000, 8000, 10000, 12000, 14000];

function xPos(year: number): number {
  return PAD_LEFT + ((year - YEAR_MIN) / (YEAR_MAX - YEAR_MIN)) * INNER_W;
}

function yPos(value: number): number {
  const clamped = Math.max(Y_MIN, Math.min(Y_MAX, value));
  return PAD_TOP + INNER_H - ((clamped - Y_MIN) / (Y_MAX - Y_MIN)) * INNER_H;
}

function linePath(points: CubaLongRunPoint[], key: 'cuba' | 'synthetic' | 'lacMedian'): string {
  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${xPos(point.year).toFixed(1)} ${yPos(point[key]).toFixed(1)}`)
    .join(' ');
}

function formatInt(value: number): string {
  return Math.round(value).toLocaleString('es-ES');
}

function formatPct(value: number): string {
  return `${value.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;
}

export function CubaLongRunChart() {
  const [activeYear, setActiveYear] = useState<number | null>(null);

  const points = CUBA_LONG_RUN_SERIES;
  const active = useMemo(
    () => (activeYear === null ? null : points.find((point) => point.year === activeYear) ?? null),
    [activeYear, points],
  );

  const paths = useMemo(
    () => ({
      cuba: linePath(points, 'cuba'),
      synthetic: linePath(points, 'synthetic'),
      lacMedian: linePath(points, 'lacMedian'),
    }),
    [points],
  );

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * W;
    if (px < PAD_LEFT - 10 || px > W - PAD_RIGHT + 10) {
      setActiveYear(null);
      return;
    }
    const ratio = (px - PAD_LEFT) / INNER_W;
    const rawYear = YEAR_MIN + ratio * (YEAR_MAX - YEAR_MIN);
    const nearest = Math.max(YEAR_MIN, Math.min(YEAR_MAX, Math.round(rawYear)));
    setActiveYear(nearest);
  };

  const renderTooltip = (point: CubaLongRunPoint) => {
    const px = xPos(point.year);
    const cardW = 208;
    const cardH = 100;
    const tx = Math.max(PAD_LEFT, Math.min(px + 12, W - PAD_RIGHT - cardW));
    const ty = PAD_TOP + 8;

    return (
      <g pointerEvents="none">
        <rect
          x={tx}
          y={ty}
          width={cardW}
          height={cardH}
          rx={10}
          className="fill-white stroke-neutral-200 dark:fill-neutral-800 dark:stroke-neutral-700"
          strokeWidth="1"
          filter="drop-shadow(0 6px 16px rgba(0,0,0,0.18))"
        />
        <text x={tx + 12} y={ty + 22} fontSize="12" fontWeight="700" className="fill-neutral-900 dark:fill-white">
          {point.year}
        </text>
        <text x={tx + 12} y={ty + 41} fontSize="11" className="fill-teal-700 dark:fill-teal-400">
          Cuba: {formatInt(point.cuba)} $
        </text>
        <text x={tx + 12} y={ty + 57} fontSize="11" className="fill-neutral-600 dark:fill-neutral-300">
          Sintético: {formatInt(point.synthetic)} $
        </text>
        <text x={tx + 12} y={ty + 73} fontSize="11" className="fill-neutral-600 dark:fill-neutral-300">
          Mediana LAC: {formatInt(point.lacMedian)} $
        </text>
        <text x={tx + 12} y={ty + 90} fontSize="10" className="fill-neutral-500 dark:fill-neutral-400">
          Brecha vs. sintético: {formatPct(point.gapPct)} · {formatPct(point.cubaRelativeToLacMedian * 100)} de la mediana
        </text>
      </g>
    );
  };

  return (
    <figure className="my-8">
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white sm:text-xl">
              Cuba frente a la mediana regional y a su control sintético
            </h3>
            <p className="mt-1 text-[13px] text-neutral-500 dark:text-neutral-400">
              PIB per cápita en dólares internacionales de 2011 · 1950–2022
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-neutral-500 dark:text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 bg-teal-600 dark:bg-teal-400" />
              Cuba
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 border-t-2 border-dashed border-orange-500 dark:border-orange-400" />
              Sintético
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 bg-slate-500" />
              Mediana LAC
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            role="img"
            aria-label="Evolución del PIB per cápita de Cuba, de la mediana de América Latina y el Caribe y de un control sintético entre 1950 y 2022"
            viewBox={`0 0 ${W} ${H}`}
            style={{ width: '100%', minWidth: 640, height: 'auto' }}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setActiveYear(null)}
          >
            <title>PIB per cápita de Cuba, mediana LAC y control sintético (1950–2022)</title>
            <desc>
              Serie de PIB per cápita en dólares internacionales de 2011. Cuba pasa de 2.638
              dólares en 1950 a 7.649 en 2022; la mediana regional de 24 países pasa de 2.991
              a 10.999. La brecha máxima frente al control sintético se alcanza en 1993.
            </desc>

            <rect
              x={xPos(1990)}
              y={PAD_TOP}
              width={xPos(1993) - xPos(1990)}
              height={INNER_H}
              className="fill-red-100 dark:fill-red-900/30"
            />
            <text
              x={(xPos(1990) + xPos(1993)) / 2}
              y={PAD_TOP + 16}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              className="fill-red-700 dark:fill-red-300"
            >
              1990–1993
            </text>

            {Y_TICKS.map((tick) => (
              <g key={`y-${tick}`}>
                <line
                  x1={PAD_LEFT}
                  x2={W - PAD_RIGHT}
                  y1={yPos(tick)}
                  y2={yPos(tick)}
                  className="stroke-neutral-300 dark:stroke-neutral-700"
                  strokeWidth="1"
                  strokeDasharray={tick === Y_MIN ? undefined : '2 5'}
                />
                <text
                  x={PAD_LEFT - 10}
                  y={yPos(tick) + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  className="fill-neutral-500 dark:fill-neutral-400"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {formatInt(tick)}
                </text>
              </g>
            ))}

            {X_TICKS.map((tick) => (
              <g key={`x-${tick}`}>
                <line
                  x1={xPos(tick)}
                  x2={xPos(tick)}
                  y1={PAD_TOP}
                  y2={H - PAD_BOTTOM}
                  className="stroke-neutral-300 dark:stroke-neutral-700"
                  strokeWidth="1"
                  strokeDasharray="2 5"
                />
                <text
                  x={xPos(tick)}
                  y={H - PAD_BOTTOM + 18}
                  textAnchor="middle"
                  fontSize="10"
                  className="fill-neutral-500 dark:fill-neutral-400"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {tick}
                </text>
              </g>
            ))}

            <path d={paths.lacMedian} fill="none" strokeWidth="2" className="stroke-slate-500" />
            <path
              d={paths.synthetic}
              fill="none"
              strokeWidth="2"
              strokeDasharray="6 4"
              className="stroke-orange-500 dark:stroke-orange-400"
            />
            <path d={paths.cuba} fill="none" strokeWidth="3" className="stroke-teal-600 dark:stroke-teal-400" />

            {active && (
              <>
                <line
                  x1={xPos(active.year)}
                  x2={xPos(active.year)}
                  y1={PAD_TOP}
                  y2={H - PAD_BOTTOM}
                  className="stroke-neutral-400 dark:stroke-neutral-500"
                  strokeWidth="1"
                />
                <circle cx={xPos(active.year)} cy={yPos(active.lacMedian)} r="4" className="fill-slate-500" />
                <circle
                  cx={xPos(active.year)}
                  cy={yPos(active.synthetic)}
                  r="4"
                  className="fill-orange-500 dark:fill-orange-400"
                />
                <circle
                  cx={xPos(active.year)}
                  cy={yPos(active.cuba)}
                  r="4.5"
                  className="fill-teal-600 dark:fill-teal-400"
                />
                {renderTooltip(active)}
              </>
            )}

            <text
              x={PAD_LEFT + INNER_W / 2}
              y={H - 10}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.03em"
              className="fill-neutral-500 dark:fill-neutral-400"
            >
              AÑO
            </text>
          </svg>
        </div>

        <figcaption className="mt-3 text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
          Pasa el cursor para ver los valores de cada año. El control sintético se ajusta a Cuba
          con 24 países de América Latina y el Caribe en 1950–1959 y la brecha mide el efecto
          conjunto del paquete de políticas, no solo el bloqueo. Fuente: OWID · Maddison Project
          Database 2023 y Banco Mundial WDI.
        </figcaption>
      </div>
    </figure>
  );
}
