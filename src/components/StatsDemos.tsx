import { useMemo, useState } from 'react';

type Lang = 'es' | 'en';

interface DemoProps {
  lang: Lang;
}

function DemoCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="mb-4">
        <h4 className="font-display text-base font-bold text-neutral-900 dark:text-white">{title}</h4>
        {subtitle && <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function RegressionDemo({ lang }: DemoProps) {
  const isEs = lang === 'es';
  const [slope, setSlope] = useState(1.8);
  const [intercept, setIntercept] = useState(12);
  const points = useMemo(
    () => [
      { x: 10, y: 31 },
      { x: 20, y: 47 },
      { x: 30, y: 68 },
      { x: 40, y: 82 },
      { x: 50, y: 104 },
      { x: 60, y: 118 },
    ],
    [],
  );

  const mse = useMemo(() => {
    const total = points.reduce((acc, p) => acc + (p.y - (slope * p.x + intercept)) ** 2, 0);
    return total / points.length;
  }, [points, slope, intercept]);

  const toX = (x: number) => 24 + (x / 70) * 252;
  const toY = (y: number) => 136 - (y / 140) * 116;

  return (
    <DemoCard
      title={isEs ? 'Ajuste lineal interactivo' : 'Interactive linear fit'}
      subtitle={isEs ? 'Mueve pendiente e intercepto para minimizar el MSE' : 'Adjust slope and intercept to minimise MSE'}
    >
      <svg viewBox="0 0 300 150" className="mb-4 w-full rounded-xl bg-neutral-50 dark:bg-neutral-950/60">
        <line x1="24" y1="136" x2="280" y2="136" stroke="currentColor" className="text-neutral-300 dark:text-neutral-700" />
        <line x1="24" y1="16" x2="24" y2="136" stroke="currentColor" className="text-neutral-300 dark:text-neutral-700" />
        {points.map((p) => {
          const py = slope * p.x + intercept;
          return (
            <g key={p.x}>
              <line x1={toX(p.x)} y1={toY(p.y)} x2={toX(p.x)} y2={toY(py)} stroke="#f59e0b" strokeDasharray="2 2" strokeWidth="1.2" />
              <circle cx={toX(p.x)} cy={toY(p.y)} r="4" className="fill-sky-600 dark:fill-sky-400" />
            </g>
          );
        })}
        <line
          x1={toX(0)}
          y1={toY(intercept)}
          x2={toX(68)}
          y2={toY(slope * 68 + intercept)}
          stroke="#0d9488"
          strokeWidth="2.5"
        />
      </svg>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
          {isEs ? 'Pendiente' : 'Slope'}: <span className="font-mono text-teal-700 dark:text-teal-400">{slope.toFixed(1)}</span>
          <input type="range" min="0.5" max="3.0" step="0.1" value={slope} onChange={(e) => setSlope(Number(e.target.value))} className="mt-1 w-full accent-teal-600" />
        </label>
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
          {isEs ? 'Intercepto' : 'Intercept'}: <span className="font-mono text-teal-700 dark:text-teal-400">{intercept}</span>
          <input type="range" min="0" max="30" step="1" value={intercept} onChange={(e) => setIntercept(Number(e.target.value))} className="mt-1 w-full accent-teal-600" />
        </label>
      </div>
      <div className="mt-4 rounded-xl bg-neutral-50 p-3 text-sm dark:bg-neutral-950/60">
        <span className="text-neutral-600 dark:text-neutral-400">MSE: </span>
        <span className="font-mono font-bold text-teal-700 dark:text-teal-400">{mse.toFixed(2)}</span>
      </div>
    </DemoCard>
  );
}

export function BayesDemo({ lang }: DemoProps) {
  const isEs = lang === 'es';
  const [prior, setPrior] = useState(0.02);
  const [sensitivity, setSensitivity] = useState(0.95);
  const [falsePositive, setFalsePositive] = useState(0.05);

  const posterior = useMemo(() => {
    const num = sensitivity * prior;
    const den = num + falsePositive * (1 - prior);
    return den > 0 ? num / den : 0;
  }, [prior, sensitivity, falsePositive]);

  return (
    <DemoCard
      title={isEs ? 'Actualización Bayesiana' : 'Bayesian updating'}
      subtitle={isEs ? 'Probabilidad prior vs posterior tras un test positivo' : 'Prior vs posterior probability after a positive test'}
    >
      <div className="mb-4 space-y-2.5 rounded-xl bg-neutral-50 p-3.5 dark:bg-neutral-950/60">
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-neutral-600 dark:text-neutral-400">Prior P(H)</span>
            <span className="font-mono font-semibold text-neutral-700 dark:text-neutral-200">{(prior * 100).toFixed(1)}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
            <div className="h-full rounded-full bg-sky-500 transition-all" style={{ width: `${Math.min(100, prior * 100)}%` }} />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-neutral-600 dark:text-neutral-400">Posterior P(H|+)</span>
            <span className="font-mono font-semibold text-teal-700 dark:text-teal-400">{(posterior * 100).toFixed(1)}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
            <div className="h-full rounded-full bg-teal-600 transition-all" style={{ width: `${Math.min(100, posterior * 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
          Prior: <span className="font-mono text-teal-700 dark:text-teal-400">{(prior * 100).toFixed(1)}%</span>
          <input type="range" min="0.005" max="0.3" step="0.005" value={prior} onChange={(e) => setPrior(Number(e.target.value))} className="mt-1 w-full accent-teal-600" />
        </label>
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
          {isEs ? 'Sensibilidad' : 'Sensitivity'}: <span className="font-mono text-teal-700 dark:text-teal-400">{(sensitivity * 100).toFixed(0)}%</span>
          <input type="range" min="0.5" max="0.99" step="0.01" value={sensitivity} onChange={(e) => setSensitivity(Number(e.target.value))} className="mt-1 w-full accent-teal-600" />
        </label>
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
          {isEs ? 'Falso positivo' : 'False positive'}: <span className="font-mono text-teal-700 dark:text-teal-400">{(falsePositive * 100).toFixed(1)}%</span>
          <input type="range" min="0.01" max="0.2" step="0.005" value={falsePositive} onChange={(e) => setFalsePositive(Number(e.target.value))} className="mt-1 w-full accent-teal-600" />
        </label>
      </div>
    </DemoCard>
  );
}

export function MonteCarloDemo({ lang }: DemoProps) {
  const isEs = lang === 'es';
  const [samples, setSamples] = useState(400);

  const { estimatePi, dots } = useMemo(() => {
    let inside = 0;
    const pts: Array<{ x: number; y: number; inCircle: boolean }> = [];
    for (let i = 1; i <= samples; i++) {
      const x = ((i * 9301 + 49297) % 233280) / 233280;
      const y = ((i * 7621 + 19381) % 233280) / 233280;
      const inCircle = x * x + y * y <= 1;
      if (inCircle) inside++;
      if (i <= 300) pts.push({ x, y, inCircle });
    }
    return { estimatePi: (4 * inside) / samples, dots: pts };
  }, [samples]);

  return (
    <DemoCard
      title={isEs ? 'Estimación Monte Carlo de π' : 'Monte Carlo π estimation'}
      subtitle={isEs ? 'Aumenta N para observar la convergencia' : 'Increase N to observe convergence'}
    >
      <svg viewBox="0 0 160 160" className="mx-auto mb-4 h-40 w-40 rounded-xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950/60">
        <path d="M 0 160 L 0 0 A 160 160 0 0 1 160 160 Z" fill="rgba(13, 148, 136, 0.08)" stroke="#0d9488" strokeWidth="1.5" />
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.x * 160}
            cy={160 - d.y * 160}
            r="1.8"
            className={d.inCircle ? 'fill-teal-600 dark:fill-teal-400' : 'fill-neutral-400 dark:fill-neutral-600'}
          />
        ))}
      </svg>

      <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
        {isEs ? 'Muestras (N)' : 'Samples (N)'}: <span className="font-mono text-teal-700 dark:text-teal-400">{samples}</span>
        <input type="range" min="100" max="5000" step="100" value={samples} onChange={(e) => setSamples(Number(e.target.value))} className="mt-1 w-full accent-teal-600" />
      </label>
      <div className="mt-4 rounded-xl bg-neutral-50 p-3 text-sm dark:bg-neutral-950/60">
        <span className="text-neutral-600 dark:text-neutral-400">π ≈ </span>
        <span className="font-mono font-bold text-teal-700 dark:text-teal-400">{estimatePi.toFixed(4)}</span>
      </div>
    </DemoCard>
  );
}

export function MarkovDemo({ lang }: DemoProps) {
  const isEs = lang === 'es';
  const [stayProb, setStayProb] = useState(0.7);
  const switchProb = 1 - stayProb;
  const steadyA = useMemo(() => switchProb / (2 * switchProb || 1), [switchProb]);

  return (
    <DemoCard
      title={isEs ? 'Cadena de Markov (2 estados)' : '2-State Markov Chain'}
      subtitle={isEs ? 'Distribución estacionaria según probabilidad de permanencia' : 'Stationary distribution by retention probability'}
    >
      <svg viewBox="0 0 280 110" className="mb-4 w-full rounded-xl bg-neutral-50 dark:bg-neutral-950/60">
        <circle cx="75" cy="55" r="24" fill="rgba(13, 148, 136, 0.14)" stroke="#0d9488" strokeWidth="2" />
        <text x="75" y="59" textAnchor="middle" className="fill-neutral-900 dark:fill-white text-xs font-bold">A</text>
        <circle cx="205" cy="55" r="24" fill="rgba(2, 132, 199, 0.14)" stroke="#0284c7" strokeWidth="2" />
        <text x="205" y="59" textAnchor="middle" className="fill-neutral-900 dark:fill-white text-xs font-bold">B</text>
        <line x1="102" y1="45" x2="178" y2="45" stroke="#0d9488" strokeWidth="1.8" />
        <line x1="178" y1="65" x2="102" y2="65" stroke="#0284c7" strokeWidth="1.8" />
        <text x="140" y="38" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[10px] font-mono">{switchProb.toFixed(2)}</text>
        <text x="140" y="80" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 text-[10px] font-mono">{switchProb.toFixed(2)}</text>
      </svg>

      <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
        P(A → A): <span className="font-mono text-teal-700 dark:text-teal-400">{stayProb.toFixed(2)}</span>
        <input type="range" min="0.1" max="0.95" step="0.05" value={stayProb} onChange={(e) => setStayProb(Number(e.target.value))} className="mt-1 w-full accent-teal-600" />
      </label>
      <div className="mt-4 rounded-xl bg-neutral-50 p-3 text-sm dark:bg-neutral-950/60">
        <span className="text-neutral-600 dark:text-neutral-400">{isEs ? 'Estado estacionario A: ' : 'Steady state A: '}</span>
        <span className="font-mono font-bold text-teal-700 dark:text-teal-400">{(steadyA * 100).toFixed(1)}%</span>
      </div>
    </DemoCard>
  );
}

export function GibbsDemo({ lang }: DemoProps) {
  const isEs = lang === 'es';
  const [rho, setRho] = useState(0.6);

  const cloud = useMemo(() => {
    const pts: Array<{ x: number; y: number }> = [];
    for (let i = 1; i <= 80; i++) {
      const z1 = (((i * 9301 + 49297) % 233280) / 233280 - 0.5) * 2;
      const z2 = (((i * 7621 + 19381) % 233280) / 233280 - 0.5) * 2;
      const x = z1;
      const y = rho * z1 + Math.sqrt(Math.max(0.01, 1 - rho * rho)) * z2;
      pts.push({ x, y });
    }
    return pts;
  }, [rho]);

  return (
    <DemoCard
      title={isEs ? 'Muestreo de Gibbs bivariado' : 'Bivariate Gibbs Sampling'}
      subtitle={isEs ? 'Correlación entre X e Y en cada paso condicional' : 'Correlation between X and Y per conditional step'}
    >
      <svg viewBox="0 0 240 130" className="mb-4 w-full rounded-xl bg-neutral-50 dark:bg-neutral-950/60">
        <line x1="120" y1="10" x2="120" y2="120" stroke="currentColor" className="text-neutral-200 dark:text-neutral-800" />
        <line x1="15" y1="65" x2="225" y2="65" stroke="currentColor" className="text-neutral-200 dark:text-neutral-800" />
        {cloud.map((p, i) => (
          <circle key={i} cx={120 + p.x * 85} cy={65 - p.y * 45} r="2.2" className="fill-teal-600/80 dark:fill-teal-400/80" />
        ))}
      </svg>

      <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
        ρ: <span className="font-mono text-teal-700 dark:text-teal-400">{rho.toFixed(2)}</span>
        <input type="range" min="-0.9" max="0.9" step="0.1" value={rho} onChange={(e) => setRho(Number(e.target.value))} className="mt-1 w-full accent-teal-600" />
      </label>
      <div className="mt-4 rounded-xl bg-neutral-50 p-3 text-sm dark:bg-neutral-950/60">
        <span className="text-neutral-600 dark:text-neutral-400">{isEs ? 'Varianza condicional (1 − ρ²): ' : 'Conditional variance (1 − ρ²): '}</span>
        <span className="font-mono font-bold text-teal-700 dark:text-teal-400">{(1 - rho * rho).toFixed(2)}</span>
      </div>
    </DemoCard>
  );
}

export function MaintenanceMonteCarloDemo({ lang }: DemoProps) {
  const isEs = lang === 'es';
  const [threshold, setThreshold] = useState(70);
  const expectedCost = useMemo(() => Math.round(1200 + (100 - threshold) * 18), [threshold]);

  return (
    <DemoCard
      title={isEs ? 'Mantenimiento predictivo' : 'Predictive maintenance'}
      subtitle={isEs ? 'Umbral de desgaste para intervenir antes de fallo' : 'Wear threshold to intervene before failure'}
    >
      <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
        {isEs ? 'Umbral (%)' : 'Threshold (%)'}: <span className="font-mono text-teal-700 dark:text-teal-400">{threshold}%</span>
        <input type="range" min="40" max="95" step="5" value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="mt-1 w-full accent-teal-600" />
      </label>
      <div className="mt-4 rounded-xl bg-neutral-50 p-3 text-sm dark:bg-neutral-950/60">
        <span className="text-neutral-600 dark:text-neutral-400">{isEs ? 'Coste esperado / ciclo: ' : 'Expected cost / cycle: '}</span>
        <span className="font-mono font-bold text-teal-700 dark:text-teal-400">{expectedCost} €</span>
      </div>
    </DemoCard>
  );
}

export function BreakEvenCaseDemo({ lang }: DemoProps) {
  const isEs = lang === 'es';
  const [price, setPrice] = useState(49);
  const fixedCost = 4500;
  const unitCost = 19;
  const breakEvenUnits = Math.ceil(fixedCost / Math.max(1, price - unitCost));

  return (
    <DemoCard
      title={isEs ? 'Punto de equilibrio (Break-even)' : 'Break-even analysis'}
      subtitle={isEs ? 'Unidades necesarias según precio de venta' : 'Units required by selling price'}
    >
      <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
        {isEs ? 'Precio (€)' : 'Price (€)'}: <span className="font-mono text-teal-700 dark:text-teal-400">{price} €</span>
        <input type="range" min="25" max="120" step="1" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="mt-1 w-full accent-teal-600" />
      </label>
      <div className="mt-4 rounded-xl bg-neutral-50 p-3 text-sm dark:bg-neutral-950/60">
        <span className="text-neutral-600 dark:text-neutral-400">{isEs ? 'Unidades de equilibrio: ' : 'Break-even units: '}</span>
        <span className="font-mono font-bold text-teal-700 dark:text-teal-400">{breakEvenUnits}</span>
      </div>
    </DemoCard>
  );
}
