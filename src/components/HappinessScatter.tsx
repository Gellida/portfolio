import {
  useMemo,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  HAPPINESS_GDP_DATA,
  HAPPINESS_GDP_META,
  countryLabel,
  type CountryHappinessRow,
} from '../data/happinessGdp';

const W = 900;
const H = 520;
const PAD_LEFT = 64;
const PAD_RIGHT = 28;
const PAD_TOP = 28;
const PAD_BOTTOM = 62;
const INNER_W = W - PAD_LEFT - PAD_RIGHT;
const INNER_H = H - PAD_TOP - PAD_BOTTOM;

const X_MIN = 1500;
const X_MAX = 170000;
const LOG_MIN = Math.log10(X_MIN);
const LOG_MAX = Math.log10(X_MAX);
const Y_MIN = 1;
const Y_MAX = 8;

const X_TICKS = [2000, 5000, 10000, 20000, 50000, 100000, 150000];
const Y_TICKS = [1, 2, 3, 4, 5, 6, 7, 8];

const LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
  Finland: { dx: 10, dy: -6, anchor: 'start' },
  'Costa Rica': { dx: 10, dy: -6, anchor: 'start' },
  Mexico: { dx: 10, dy: 14, anchor: 'start' },
  Spain: { dx: -10, dy: 14, anchor: 'end' },
  'United States': { dx: -10, dy: -8, anchor: 'end' },
  Luxembourg: { dx: -10, dy: 4, anchor: 'end' },
  'Hong Kong SAR of China': { dx: 10, dy: 4, anchor: 'start' },
  Afghanistan: { dx: 10, dy: -6, anchor: 'start' },
};

const STATS = [
  { value: '143', label: 'países con datos comparables' },
  { value: '0,79', label: 'correlación de Pearson (sobre log PIB)' },
  { value: '0,81', label: 'correlación de Spearman (por puestos)' },
  { value: '63 %', label: 'varianza de la felicidad explicada (R²)' },
];

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function xPos(gdpPpp: number): number {
  return round2(PAD_LEFT + ((Math.log10(gdpPpp) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * INNER_W);
}

function yPos(happiness: number): number {
  return round2(
    PAD_TOP +
      INNER_H -
      ((Math.max(Y_MIN, Math.min(Y_MAX, happiness)) - Y_MIN) / (Y_MAX - Y_MIN)) * INNER_H,
  );
}

function formatScore(value: number): string {
  return value.toLocaleString('es-ES', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  });
}

function formatInt(value: number): string {
  return value.toLocaleString('es-ES');
}

function tickLabel(value: number): string {
  if (value >= 1000) {
    const thousands = value / 1000;
    return `${thousands.toLocaleString('es-ES')} mil`;
  }
  return String(value);
}

function regressionY(gdpPpp: number): number {
  return (
    HAPPINESS_GDP_META.regression.intercept +
    HAPPINESS_GDP_META.regression.slope * Math.log(gdpPpp)
  );
}

export function HappinessStats() {
  return (
    <ul className="my-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Cifras clave">
      {STATS.map((stat) => (
        <li
          key={stat.label}
          className="rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900/60"
        >
          <p className="text-3xl font-bold text-teal-700 dark:text-teal-400">{stat.value}</p>
          <p className="mt-1 text-[13px] leading-snug text-neutral-600 dark:text-neutral-400">
            {stat.label}
          </p>
        </li>
      ))}
    </ul>
  );
}

interface HappinessScatterProps {
  rows?: CountryHappinessRow[];
}

export function HappinessScatter({ rows = HAPPINESS_GDP_DATA }: HappinessScatterProps) {
  const [active, setActive] = useState<CountryHappinessRow | null>(null);
  const [showTable, setShowTable] = useState(false);

  const updateActiveFromClient = (
    clientX: number,
    clientY: number,
    svg: SVGSVGElement,
  ) => {
    const rect = svg.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width) * W;
    const py = ((clientY - rect.top) / rect.height) * H;
    let nearest: CountryHappinessRow | null = null;
    let bestDistance = 16;
    for (const row of rows) {
      const dx = xPos(row.gdpPpp) - px;
      const dy = yPos(row.happiness) - py;
      const distance = Math.hypot(dx, dy);
      if (distance < bestDistance) {
        bestDistance = distance;
        nearest = row;
      }
    }
    setActive((current) => {
      if (current?.country === nearest?.country) return current;
      return nearest;
    });
  };

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    updateActiveFromClient(event.clientX, event.clientY, event.currentTarget);
  };

  const handleClick = (event: ReactMouseEvent<SVGSVGElement>) => {
    updateActiveFromClient(event.clientX, event.clientY, event.currentTarget);
  };

  const highlighted = useMemo(
    () => new Set<string>(HAPPINESS_GDP_META.highlightCountries),
    [],
  );

  const sortedForTable = useMemo(
    () => [...rows].sort((a, b) => a.rank - b.rank),
    [rows],
  );

  const lineStartGdp = X_MIN;
  const lineEndGdp = X_MAX;
  const lineStart = {
    x: xPos(lineStartGdp),
    y: yPos(regressionY(lineStartGdp)),
  };
  const lineEnd = {
    x: xPos(lineEndGdp),
    y: yPos(regressionY(lineEndGdp)),
  };

  const labelCountries = rows.filter((row) => highlighted.has(row.country));

  const renderTooltip = (row: CountryHappinessRow) => {
    const px = xPos(row.gdpPpp);
    const py = yPos(row.happiness);
    const cardW = 202;
    const cardH = 78;
    const tx = Math.max(PAD_LEFT, Math.min(px + 12, W - PAD_RIGHT - cardW));
    const ty = Math.max(PAD_TOP, Math.min(py - cardH - 10, H - PAD_BOTTOM - cardH));
    const title = countryLabel(row);
    const shortTitle = title.length > 24 ? `${title.slice(0, 23)}…` : title;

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
        <text
          x={tx + 12}
          y={ty + 21}
          fontSize="12"
          fontWeight="700"
          className="fill-neutral-900 dark:fill-white"
        >
          {shortTitle}
        </text>
        <text
          x={tx + 12}
          y={ty + 40}
          fontSize="11"
          className="fill-neutral-600 dark:fill-neutral-300"
        >
          Felicidad: {formatScore(row.happiness)} · puesto {row.rank}
        </text>
        <text
          x={tx + 12}
          y={ty + 57}
          fontSize="11"
          className="fill-neutral-600 dark:fill-neutral-300"
        >
          PIB per cápita PPA: {formatInt(row.gdpPpp)} $
        </text>
        <text
          x={tx + 12}
          y={ty + 71}
          fontSize="9.5"
          className="fill-neutral-500 dark:fill-neutral-400"
        >
          {HAPPINESS_GDP_META.gdpSource.year} · Banco Mundial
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
              Felicidad frente a PIB per cápita PPA
            </h3>
            <p className="mt-1 text-[13px] text-neutral-500 dark:text-neutral-400">
              {HAPPINESS_GDP_META.sampleSize} países · escala logarítmica en el eje horizontal
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-neutral-500 dark:text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-teal-600 opacity-60 dark:bg-teal-400" />
              País
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              Destacado
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 bg-emerald-500 opacity-70 dark:bg-emerald-400" />
              Regresión (log PIB)
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            role="img"
            aria-label="Diagrama de dispersión de la puntuación de felicidad frente al PIB per cápita PPA de 143 países"
            viewBox={`0 0 ${W} ${H}`}
            style={{ width: '100%', minWidth: 640, height: 'auto' }}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setActive(null)}
            onClick={handleClick}
          >
            <title>Felicidad frente a PIB per cápita PPA</title>
            <desc>
              Cada punto representa un país. El eje horizontal muestra el PIB per cápita PPA
              de 2024 en dólares internacionales (escala logarítmica) y el vertical la
              puntuación de felicidad del World Happiness Report 2025 (media 2022–2024).
              Correlación de Pearson sobre log PIB: 0,79; Spearman: 0,81.
            </desc>

            {Y_TICKS.slice(0, -1).map((tick, index) => (
              <rect
                key={`band-${tick}`}
                x={PAD_LEFT}
                y={yPos(tick + 1)}
                width={INNER_W}
                height={yPos(tick) - yPos(tick + 1)}
                className={index % 2 === 0 ? 'fill-neutral-50 dark:fill-neutral-800/40' : 'fill-transparent'}
              />
            ))}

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
                  {tick}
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
                  {tickLabel(tick)}
                </text>
              </g>
            ))}

            <text
              x={PAD_LEFT + INNER_W / 2}
              y={H - 12}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.03em"
              className="fill-neutral-500 dark:fill-neutral-400"
            >
              PIB PER CÁPITA PPA, 2024 ($ INTERNACIONALES · ESCALA LOG)
            </text>
            <text
              transform="rotate(-90)"
              x={-(PAD_TOP + INNER_H / 2)}
              y={16}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.03em"
              className="fill-neutral-500 dark:fill-neutral-400"
            >
              FELICIDAD (0–8)
            </text>

            <line
              x1={lineStart.x}
              y1={lineStart.y}
              x2={lineEnd.x}
              y2={lineEnd.y}
              className="stroke-emerald-500 dark:stroke-emerald-400"
              strokeWidth="1.6"
              strokeDasharray="7 5"
              opacity="0.65"
            />

            {rows.map((row) => {
              const isHighlighted = highlighted.has(row.country);
              const isActive = active?.country === row.country;
              const cx = xPos(row.gdpPpp);
              const cy = yPos(row.happiness);
              return (
                <circle
                  key={row.country}
                  cx={cx}
                  cy={cy}
                  r={isHighlighted || isActive ? 5.6 : 4}
                  className={`${
                    isHighlighted
                      ? 'fill-emerald-500 dark:fill-emerald-400'
                      : 'fill-teal-600 dark:fill-teal-400'
                  } ${
                    isActive
                      ? 'stroke-neutral-900 dark:stroke-white'
                      : 'stroke-white dark:stroke-neutral-900'
                  }`}
                  fillOpacity={isHighlighted ? 0.95 : isActive ? 0.95 : 0.45}
                  strokeWidth={isActive ? 2 : 1.2}
                  pointerEvents="none"
                />
              );
            })}

            {labelCountries.map((row) => {
              const offset = LABEL_OFFSETS[row.country] ?? { dx: 10, dy: -6, anchor: 'start' as const };
              return (
                <text
                  key={`label-${row.country}`}
                  x={xPos(row.gdpPpp) + offset.dx}
                  y={yPos(row.happiness) + offset.dy}
                  textAnchor={offset.anchor}
                  fontSize="10.5"
                  fontWeight="700"
                  className="fill-neutral-900 stroke-white dark:fill-white dark:stroke-neutral-900"
                  strokeWidth="3"
                  style={{ paintOrder: 'stroke' }}
                  pointerEvents="none"
                >
                  {countryLabel(row)}
                </text>
              );
            })}

            {active && renderTooltip(active)}
          </svg>
        </div>

        <p className="mt-3 text-[12px] leading-relaxed text-neutral-500 dark:text-neutral-400">
          Pasa el cursor o toca un punto para ver el país, su puntuación y su PIB per cápita.
          La recta es una regresión lineal sobre el logaritmo del PIB (r = 0,79).
        </p>
      </div>

      <figcaption className="mt-3 text-[12px] leading-relaxed text-neutral-500 dark:text-neutral-400">
        Elaboración propia con datos del{' '}
        <a
          href={HAPPINESS_GDP_META.happinessSource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-700 underline hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300"
        >
          World Happiness Report 2025
        </a>{' '}
        (media 2022–2024) y del{' '}
        <a
          href={HAPPINESS_GDP_META.gdpSource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-700 underline hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300"
        >
          Banco Mundial
        </a>{' '}
        (PIB per cápita PPA, 2024). Consulta: {HAPPINESS_GDP_META.retrievedAt}.
      </figcaption>

      <div className="mt-5">
        <button
          type="button"
          onClick={() => setShowTable((value) => !value)}
          aria-expanded={showTable}
          className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-[13px] font-medium text-neutral-700 transition-colors hover:border-teal-500 hover:text-teal-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-teal-400 dark:hover:text-teal-400"
        >
          {showTable ? 'Ocultar' : 'Ver'} los {rows.length} países y sus valores
          <svg
            className={`h-3.5 w-3.5 transition-transform ${showTable ? 'rotate-180' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {showTable && (
          <div className="mt-3 max-h-[420px] overflow-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
            <table className="w-full border-collapse text-left text-[13px]">
              <caption className="sr-only">
                País, puesto de felicidad, puntuación y PIB per cápita PPA (2024)
              </caption>
              <thead className="sticky top-0 bg-neutral-100 dark:bg-neutral-900">
                <tr className="text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  <th scope="col" className="px-3 py-2 font-semibold">País</th>
                  <th scope="col" className="px-3 py-2 text-right font-semibold">Felicidad</th>
                  <th scope="col" className="px-3 py-2 text-right font-semibold">Puesto</th>
                  <th scope="col" className="px-3 py-2 text-right font-semibold">PIB PPA</th>
                </tr>
              </thead>
              <tbody>
                {sortedForTable.map((row) => (
                  <tr
                    key={row.country}
                    className="border-t border-neutral-200 text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
                  >
                    <th scope="row" className="px-3 py-1.5 font-medium text-neutral-900 dark:text-white">
                      {countryLabel(row)}
                    </th>
                    <td className="px-3 py-1.5 text-right tabular-nums">
                      {formatScore(row.happiness)}
                    </td>
                    <td className="px-3 py-1.5 text-right tabular-nums">{row.rank}</td>
                    <td className="px-3 py-1.5 text-right tabular-nums">
                      {formatInt(row.gdpPpp)} $
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </figure>
  );
}
