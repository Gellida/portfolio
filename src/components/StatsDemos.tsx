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
    const total = points.reduce((acc, p) => {
      const pred = slope * p.x + intercept;
      return acc + (p.y - pred) ** 2;
    }, 0);
    return total / points.length;
  }, [points, slope, intercept]);

  return (
    <DemoCard
      title={isEs ? 'Ajuste lineal interactivo' : 'Interactive linear fit'}
      subtitle={isEs ? 'Mueve pendiente e intercepto para minimizar el MSE' : 'Adjust slope and intercept to minimise MSE'}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
          {isEs ? 'Pendiente' : 'Slope'}: <span className="font-mono text-teal-700 dark:text-teal-400">{slope.toFixed(1)}</span>
          <input
            type="range"
            min="0.5"
            max="3.0"
            step="0.1"
            value={slope}
            onChange={(e) => setSlope(Number(e.target.value))}
            className="mt-1 w-full accent-teal-600"
          />
        </label>
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
          {isEs ? 'Intercepto' : 'Intercept'}: <span className="font-mono text-teal-700 dark:text-teal-400">{intercept}</span>
          <input
            type="range"
            min="0"
            max="30"
            step="1"
            value={intercept}
            onChange={(e) => setIntercept(Number(e.target.value))}
            className="mt-1 w-full accent-teal-600"
          />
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
      subtitle={isEs ? 'Probabilidad posterior tras un test positivo' : 'Posterior probability after a positive test'}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
          Prior: <span className="font-mono text-teal-700 dark:text-teal-400">{(prior * 100).toFixed(1)}%</span>
          <input
            type="range"
            min="0.005"
            max="0.3"
            step="0.005"
            value={prior}
            onChange={(e) => setPrior(Number(e.target.value))}
            className="mt-1 w-full accent-teal-600"
          />
        </label>
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
          {isEs ? 'Sensibilidad' : 'Sensitivity'}: <span className="font-mono text-teal-700 dark:text-teal-400">{(sensitivity * 100).toFixed(0)}%</span>
          <input
            type="range"
            min="0.5"
            max="0.99"
            step="0.01"
            value={sensitivity}
            onChange={(e) => setSensitivity(Number(e.target.value))}
            className="mt-1 w-full accent-teal-600"
          />
        </label>
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
          {isEs ? 'Falso positivo' : 'False positive'}: <span className="font-mono text-teal-700 dark:text-teal-400">{(falsePositive * 100).toFixed(1)}%</span>
          <input
            type="range"
            min="0.01"
            max="0.2"
            step="0.005"
            value={falsePositive}
            onChange={(e) => setFalsePositive(Number(e.target.value))}
            className="mt-1 w-full accent-teal-600"
          />
        </label>
      </div>
      <div className="mt-4 rounded-xl bg-neutral-50 p-3 text-sm dark:bg-neutral-950/60">
        <span className="text-neutral-600 dark:text-neutral-400">{isEs ? 'Posterior P(H|+) = ' : 'Posterior P(H|+) = '}</span>
        <span className="font-mono font-bold text-teal-700 dark:text-teal-400">{(posterior * 100).toFixed(1)}%</span>
      </div>
    </DemoCard>
  );
}

export function MonteCarloDemo({ lang }: DemoProps) {
  const isEs = lang === 'es';
  const [samples, setSamples] = useState(500);

  const estimatePi = useMemo(() => {
    let inside = 0;
    for (let i = 1; i <= samples; i++) {
      const x = ((i * 9301 + 49297) % 233280) / 233280;
      const y = ((i * 7621 + 19381) % 233280) / 233280;
      if (x * x + y * y <= 1) inside++;
    }
    return (4 * inside) / samples;
  }, [samples]);

  return (
    <DemoCard
      title={isEs ? 'Estimación Monte Carlo de π' : 'Monte Carlo π estimation'}
      subtitle={isEs ? 'Aumenta N para observar la convergencia' : 'Increase N to observe convergence'}
    >
      <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
        {isEs ? 'Muestras (N)' : 'Samples (N)'}: <span className="font-mono text-teal-700 dark:text-teal-400">{samples}</span>
        <input
          type="range"
          min="100"
          max="5000"
          step="100"
          value={samples}
          onChange={(e) => setSamples(Number(e.target.value))}
          className="mt-1 w-full accent-teal-600"
        />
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
  const steadyA = useMemo(() => (1 - stayProb) / (2 - 2 * stayProb || 1), [stayProb]);

  return (
    <DemoCard
      title={isEs ? 'Cadena de Markov (2 estados)' : '2-State Markov Chain'}
      subtitle={isEs ? 'Distribución estacionaria según probabilidad de permanencia' : 'Stationary distribution by retention probability'}
    >
      <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
        P(A → A): <span className="font-mono text-teal-700 dark:text-teal-400">{stayProb.toFixed(2)}</span>
        <input
          type="range"
          min="0.1"
          max="0.95"
          step="0.05"
          value={stayProb}
          onChange={(e) => setStayProb(Number(e.target.value))}
          className="mt-1 w-full accent-teal-600"
        />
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

  return (
    <DemoCard
      title={isEs ? 'Muestreo de Gibbs bivariado' : 'Bivariate Gibbs Sampling'}
      subtitle={isEs ? 'Correlación entre X e Y en cada paso condicional' : 'Correlation between X and Y per conditional step'}
    >
      <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300">
        ρ: <span className="font-mono text-teal-700 dark:text-teal-400">{rho.toFixed(2)}</span>
        <input
          type="range"
          min="-0.9"
          max="0.9"
          step="0.1"
          value={rho}
          onChange={(e) => setRho(Number(e.target.value))}
          className="mt-1 w-full accent-teal-600"
        />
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
        <input
          type="range"
          min="40"
          max="95"
          step="5"
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          className="mt-1 w-full accent-teal-600"
        />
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
        <input
          type="range"
          min="25"
          max="120"
          step="1"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="mt-1 w-full accent-teal-600"
        />
      </label>
      <div className="mt-4 rounded-xl bg-neutral-50 p-3 text-sm dark:bg-neutral-950/60">
        <span className="text-neutral-600 dark:text-neutral-400">{isEs ? 'Unidades de equilibrio: ' : 'Break-even units: '}</span>
        <span className="font-mono font-bold text-teal-700 dark:text-teal-400">{breakEvenUnits}</span>
      </div>
    </DemoCard>
  );
}
