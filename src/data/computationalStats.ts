import type { Localized } from './profile';

export type StatsLessonId = 'regression' | 'bayes' | 'monte-carlo' | 'markov' | 'gibbs';

export interface StatsLesson {
  id: StatsLessonId;
  order: string;
  level: Localized;
  title: Localized;
  tagline: Localized;
  idea: Localized;
  points: { es: string[]; en: string[] };
  formulas: string[];
  code: string;
  codeTitle: string;
  takeaway: Localized;
}

export const statsLessons: StatsLesson[] = [
  {
    id: 'regression',
    order: '01',
    level: { es: 'Fundamentos', en: 'Foundations' },
    title: { es: 'Regresión lineal', en: 'Linear regression' },
    tagline: {
      es: 'El modelo supervisado más pequeño que sigue siendo útil.',
      en: 'The smallest supervised model that is still useful.',
    },
    idea: {
      es: 'Ajustar una recta es la forma más directa de resumir cómo cambia una variable cuando cambia otra. Todo lo demás —regularización, modelos lineales generalizados, redes— se entiende mejor partiendo de aquí.',
      en: 'Fitting a line is the most direct way to summarise how one variable changes when another one does. Everything else —regularisation, generalised linear models, neural networks— is easier to understand from here.',
    },
    points: {
      es: [
        'El modelo tiene dos parámetros: β₀ (intercepto) y β₁ (pendiente). Juntos definen la recta ŷ = β₀ + β₁x.',
        'Mínimos cuadrados elige la recta que minimiza la suma de errores al cuadrado (SSE), no la que pasa por más puntos.',
        'R² indica qué proporción de la varianza de y explica el modelo. Un R² alto no demuestra causalidad ni buen ajuste local.',
      ],
      en: [
        'The model has two parameters: β₀ (intercept) and β₁ (slope). Together they define the line ŷ = β₀ + β₁x.',
        'Least squares picks the line that minimises the sum of squared errors (SSE), not the one that passes through the most points.',
        'R² reports how much of the variance of y the model explains. A high R² proves neither causality nor a good local fit.',
      ],
    },
    formulas: ['ŷ = β₀ + β₁x', 'SSE = Σ (yᵢ − ŷᵢ)²', 'R² = 1 − SSE / SST'],
    codeTitle: 'Regresión con NumPy',
    code: `import numpy as np

x = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9])
y = np.array([2.1, 3.4, 3.2, 5.1, 4.6, 6.3, 6.1, 7.8, 8.4])

slope, intercept = np.polyfit(x, y, deg=1)
y_hat = slope * x + intercept

sse = np.sum((y - y_hat) ** 2)
sst = np.sum((y - y.mean()) ** 2)
r2 = 1 - sse / sst`,
    takeaway: {
      es: 'Antes de celebrar el R², dibuja los residuales: un ajuste alto puede esconder un patrón no lineal.',
      en: 'Before celebrating R², plot the residuals: a high score can hide a non-linear pattern.',
    },
  },
  {
    id: 'bayes',
    order: '02',
    level: { es: 'Fundamentos', en: 'Foundations' },
    title: { es: 'Inferencia bayesiana', en: 'Bayesian inference' },
    tagline: {
      es: 'Actualizar una creencia con evidencia, en lugar de fijarla de antemano.',
      en: 'Updating a belief with evidence instead of fixing it beforehand.',
    },
    idea: {
      es: 'Bayes trata la probabilidad como un estado de conocimiento. El prior resume lo que creías antes de ver el dato; el posterior, lo que crees después. La verosimilitud conecta ambos.',
      en: 'Bayes treats probability as a state of knowledge. The prior summarises what you believed before seeing the data; the posterior, what you believe afterwards. The likelihood connects them.',
    },
    points: {
      es: [
        'El teorema de Bayes combina prior y verosimilitud para producir el posterior: P(H|E) = P(E|H)·P(H) / P(E).',
        'La tasa base importa. Un test con 99 % de sensibilidad puede dar más falsos positivos que aciertos si la condición es rara.',
        'En la práctica, el posterior suele aproximarse por muestreo (MCMC) porque la integral del denominador no tiene forma cerrada.',
      ],
      en: [
        'Bayes’ theorem combines prior and likelihood to produce the posterior: P(H|E) = P(E|H)·P(H) / P(E).',
        'The base rate matters. A test with 99% sensitivity can yield more false positives than true positives when the condition is rare.',
        'In practice the posterior is often approximated by sampling (MCMC) because the denominator integral has no closed form.',
      ],
    },
    formulas: ['P(H|E) = P(E|H)·P(H) / P(E)', 'P(E) = P(E|H)P(H) + P(E|¬H)P(¬H)'],
    codeTitle: 'Posterior en una línea',
    code: `def posterior(prior, sensitivity, false_positive):
    p_e = sensitivity * prior + false_positive * (1 - prior)
    return sensitivity * prior / p_e

# Enfermedad rara: 1 % de prevalencia, test 99 % sensible, 5 % falsos positivos
posterior(0.01, 0.99, 0.05)  # ≈ 0.167`,
    takeaway: {
      es: 'Un test del 99 % no significa un 99 % de probabilidad de tener la condición. El prior cambia el resultado.',
      en: 'A 99% test does not mean a 99% chance of having the condition. The prior changes the result.',
    },
  },
  {
    id: 'monte-carlo',
    order: '03',
    level: { es: 'Intermedio', en: 'Intermediate' },
    title: { es: 'Monte Carlo', en: 'Monte Carlo' },
    tagline: {
      es: 'Si no puedes resolver la integral, deja que el azar la aproxime.',
      en: 'If you cannot solve the integral, let randomness approximate it.',
    },
    idea: {
      es: 'Monte Carlo sustituye el cálculo exacto por muestreo. Es útil cuando la integral es de alta dimensión, la función es opaca o el modelo solo existe como simulador.',
      en: 'Monte Carlo replaces exact calculus with sampling. It is useful when the integral is high-dimensional, the function is a black box or the model only exists as a simulator.',
    },
    points: {
      es: [
        'Para estimar π se generan puntos uniformes en un cuadrado y se cuenta qué fracción cae dentro del cuarto de círculo: π ≈ 4 · dentro / total.',
        'El error típico decrece como 1/√N. Para reducir el error a la mitad necesitas cuatro veces más muestras.',
        'Es la base de la simulación de riesgo, la integración numérica y los métodos de muestreo tipo MCMC.',
      ],
      en: [
        'To estimate π, generate uniform points in a square and count the fraction inside the quarter circle: π ≈ 4 · inside / total.',
        'The typical error shrinks as 1/√N. Halving the error requires four times as many samples.',
        'It underpins risk simulation, numerical integration and MCMC-style sampling methods.',
      ],
    },
    formulas: ['π ≈ 4 · N_dentro / N', 'σ ≈ 1 / √N'],
    codeTitle: 'Estimar π con NumPy',
    code: `import numpy as np

rng = np.random.default_rng(42)
n = 10_000
points = rng.random((n, 2))
inside = np.sum(points[:, 0] ** 2 + points[:, 1] ** 2 <= 1)

pi_hat = 4 * inside / n`,
    takeaway: {
      es: 'La convergencia es lenta por diseño: más precisión cuesta muestras de forma cuadrática.',
      en: 'Convergence is slow by design: each extra digit of precision costs quadratically more samples.',
    },
  },
  {
    id: 'markov',
    order: '04',
    level: { es: 'Intermedio', en: 'Intermediate' },
    title: { es: 'Cadenas de Markov', en: 'Markov chains' },
    tagline: {
      es: 'El futuro depende del presente, no de toda la historia.',
      en: 'The future depends on the present, not on the whole history.',
    },
    idea: {
      es: 'Una cadena de Markov modela un sistema que salta entre estados. Su propiedad clave es la ausencia de memoria: la probabilidad del siguiente estado solo depende del actual.',
      en: 'A Markov chain models a system that jumps between states. Its key property is memorylessness: the probability of the next state depends only on the current one.',
    },
    points: {
      es: [
        'La matriz de transición P recoge la probabilidad de pasar de cada estado a cada otro. Sus filas suman 1.',
        'La distribución estacionaria π resuelve πP = π: describe la fracción de tiempo que la cadena pasa en cada estado a largo plazo.',
        'Aparece en PageRank, colas de espera, generación de texto y como motor de los algoritmos MCMC.',
      ],
      en: [
        'The transition matrix P stores the probability of moving from each state to each other. Its rows sum to 1.',
        'The stationary distribution π solves πP = π: it describes the long-run fraction of time spent in each state.',
        'It appears in PageRank, queueing, text generation and as the engine of MCMC algorithms.',
      ],
    },
    formulas: ['πP = π', 'π_S = p_LS / (p_SL + p_LS)', 'π_S + π_L = 1'],
    codeTitle: 'Distribución estacionaria',
    code: `import numpy as np

P = np.array([
    [0.80, 0.20],  # Soleado -> Soleado, Lluvioso
    [0.30, 0.70],  # Lluvioso -> Soleado, Lluvioso
])

# El vector propio izquierdo asociado a λ = 1
values, vectors = np.linalg.eig(P.T)
stationary = np.real(vectors[:, np.isclose(values, 1)]).ravel()
stationary /= stationary.sum()`,
    takeaway: {
      es: 'Si la cadena es irreducible y aperiódica, converge a la misma distribución estacionaria desde cualquier estado inicial.',
      en: 'If the chain is irreducible and aperiodic, it converges to the same stationary distribution from any starting state.',
    },
  },
  {
    id: 'gibbs',
    order: '05',
    level: { es: 'Avanzado', en: 'Advanced' },
    title: { es: 'Muestreo de Gibbs', en: 'Gibbs sampling' },
    tagline: {
      es: 'Muestrear lo difícil una coordenada a la vez.',
      en: 'Sample the hard thing one coordinate at a time.',
    },
    idea: {
      es: 'Gibbs es un MCMC que actualiza una variable cada vez usando su distribución condicional. Si muestrear cada condicional es fácil, puedes explorar una distribución conjunta que sería imposible de muestrear directamente.',
      en: 'Gibbs is an MCMC method that updates one variable at a time using its conditional distribution. If each conditional is easy to sample, you can explore a joint distribution that would be impossible to sample directly.',
    },
    points: {
      es: [
        'Cada iteración alterna x ~ p(x|y) e y ~ p(y|x). El punto se mueve en zigzag, pero la cadena converge a la conjunta.',
        'Es un caso particular de Metropolis-Hastings donde la probabilidad de aceptación es siempre 1.',
        'Requiere un periodo de calentamiento (burn-in) y comprobar la mezcla: muestras correlacionadas no son muestras independientes.',
      ],
      en: [
        'Each iteration alternates x ~ p(x|y) and y ~ p(y|x). The point zig-zags, but the chain converges to the joint distribution.',
        'It is a special case of Metropolis-Hastings where the acceptance probability is always 1.',
        'It needs a burn-in period and a mixing check: correlated samples are not independent samples.',
      ],
    },
    formulas: ['x⁽ᵗ⁺¹⁾ ~ p(x | y⁽ᵗ⁾)', 'y⁽ᵗ⁺¹⁾ ~ p(y | x⁽ᵗ⁺¹⁾)'],
    codeTitle: 'Gibbs para una normal bivariada',
    code: `import numpy as np

rho = 0.8
scale = np.sqrt(1 - rho ** 2)
x, y = -2.0, 2.0
samples = []

for _ in range(2_000):
    x = rho * y + scale * np.random.normal()
    y = rho * x + scale * np.random.normal()
    samples.append((x, y))`,
    takeaway: {
      es: 'Gibbs explota la estructura condicional. Si las condicionales no son tratables, necesitas otro sampler.',
      en: 'Gibbs exploits conditional structure. If the conditionals are intractable, you need another sampler.',
    },
  },
];

export type AppliedCaseDemo = 'maintenance' | 'break-even';

export interface AppliedStatsCase {
  id: string;
  order: string;
  demo: AppliedCaseDemo;
  title: Localized;
  tagline: Localized;
  idea: Localized;
  points: { es: string[]; en: string[] };
  formulas?: string[];
  assumptions?: { label: Localized; current: string; predictive: string }[];
  demoNote: Localized;
  codeTitle: string;
  code: string;
  takeaway: Localized;
}

export const appliedCases: AppliedStatsCase[] = [
  {
    id: 'predictive-maintenance',
    order: '06',
    demo: 'maintenance',
  title: {
    es: 'Monte Carlo aplicado: ¿compensa el mantenimiento predictivo?',
    en: 'Applied Monte Carlo: is predictive maintenance worth it?',
  },
  tagline: {
    es: '20.000 turnos simulados para decidir con una distribución, no con un promedio.',
    en: '20,000 simulated shifts to decide with a distribution, not an average.',
  },
  idea: {
    es: 'Una fábrica con PLC, sensores IoT y SCADA pierde producción por averías aleatorias. La dirección duda entre seguir como está o instalar mantenimiento predictivo con IA. En vez de comparar valores medios, simulamos 20.000 turnos y miramos cómo se reparte el ahorro.',
    en: 'A factory with PLCs, IoT sensors and SCADA loses production to random failures. Management is deciding whether to install AI-driven predictive maintenance. Instead of comparing averages, we simulate 20,000 shifts and look at how the savings are distributed.',
  },
  points: {
    es: [
      'El objetivo no es predecir la fecha exacta de una avería, sino calcular la distribución de piezas producidas y de beneficio por turno.',
      'Cada escenario muestrea averías (Poisson), suma tiempos de reparación (exponencial) y aplica un 98 % de piezas buenas.',
      'La media no basta para decidir: importan la probabilidad de perder dinero y el peor 5 % de los escenarios.',
    ],
    en: [
      'The goal is not to predict the exact date of a failure, but to compute the distribution of pieces produced and profit per shift.',
      'Each scenario samples failures (Poisson), sums repair times (exponential) and applies a 98% good-piece rate.',
      'The average is not enough to decide: the probability of losing money and the worst 5% of scenarios matter.',
    ],
  },
  formulas: ['Beneficio = Ingresos − Penalización − Coste', 'Ahorro = Predictivo − Actual'],
  assumptions: [    {
      label: { es: 'Duración del turno', en: 'Shift length' },
      current: '480 min',
      predictive: '480 min',
    },
    {
      label: { es: 'Tiempo de fabricación', en: 'Manufacturing time' },
      current: '1 min/pieza',
      predictive: '1 min/pieza',
    },
    {
      label: { es: 'Averías medias por turno', en: 'Mean failures per shift' },
      current: '1.40',
      predictive: '0.65',
    },
    {
      label: { es: 'Tiempo medio de reparación', en: 'Mean repair time' },
      current: '35 min',
      predictive: '22 min',
    },
    {
      label: { es: 'Mantenimiento programado', en: 'Scheduled maintenance' },
      current: '0 min',
      predictive: '15 min',
    },
    {
      label: { es: 'Piezas buenas', en: 'Good pieces' },
      current: '98 %',
      predictive: '98 %',
    },
    {
      label: { es: 'Coste del sistema predictivo', en: 'Predictive system cost' },
      current: '0 €',
      predictive: '180 €/turno',
    },
    {
      label: { es: 'Margen por pieza vendida', en: 'Margin per piece sold' },
      current: '35 €',
      predictive: '35 €',
    },
    {
      label: { es: 'Penalización por pieza no entregada', en: 'Penalty per undelivered piece' },
      current: '20 €',
      predictive: '20 €',
    },
  ],
  demoNote: {
    es: 'Mueve la demanda y el coste: el signo del ahorro puede cambiar.',
    en: 'Move demand and cost: the sign of the savings can flip.',
  },
  codeTitle: 'Simulación de 20.000 turnos',
  code: `import numpy as np

rng = np.random.default_rng(42)
N, SHIFT, MARGIN, PENALTY = 20_000, 480, 35, 20
DEMAND, COST = 400, 180

def profit(failures_mean, repair_mean, maintenance, cost):
    failures = rng.poisson(failures_mean, N)
    repair = np.array([
        rng.exponential(repair_mean, f).sum() for f in failures
    ])
    available = np.clip(SHIFT - repair - maintenance, 0, SHIFT)
    good = np.floor(available) * 0.98
    revenue = np.minimum(good, DEMAND) * MARGIN
    penalty = np.maximum(DEMAND - good, 0) * PENALTY
    return revenue - penalty - cost

current = profit(1.40, 35, 0, 0)
predictive = profit(0.65, 22, 15, COST)
savings = predictive - current

print(savings.mean(), (savings > 0).mean())`,
  takeaway: {
    es: 'Con 400 piezas de demanda el ahorro medio es positivo, pero la mayoría de turnos solo cubre el coste: el valor está en evitar las penalizaciones de los peores días. Si la demanda baja, el sistema deja de compensar.',
    en: 'At 400 pieces of demand the mean saving is positive, but most shifts only cover the cost: the value lies in avoiding penalties on the worst days. If demand drops, the system stops paying off.',
  },
  },
  {
    id: 'break-even',
    order: '07',
    demo: 'break-even',
    title: {
      es: 'Precio/beneficio: ¿cuánto vender para no perder dinero?',
      en: 'Price/benefit: how much must you sell to break even?',
    },
    tagline: {
      es: 'Punto de equilibrio, análisis de sensibilidad y riesgo de incumplimiento con demanda incierta.',
      en: 'Break-even, sensitivity analysis and shortfall risk under uncertain demand.',
    },
    idea: {
      es: 'Un producto tiene precio, coste variable y costes fijos. La pregunta no es solo “¿es rentable?”, sino “¿cuántas unidades cubren los costes, qué variable mueve más el beneficio y qué probabilidad hay de quedarme corto?”. Las tres preguntas se responden con un modelo de decisión pequeño y transparente.',
      en: 'A product has a price, a variable cost and fixed costs. The question is not just "is it profitable?", but "how many units cover the costs, which input moves profit the most, and what is the chance I fall short?". A small, transparent decision model answers all three.',
    },
    points: {
      es: [
        'Punto de equilibrio: unidades = costes fijos / (precio − coste variable). Vender menos supone pérdidas.',
        'Análisis de sensibilidad: se mueve cada variable ±20 % y se observa cuánto desplaza el beneficio (diagrama de tornado).',
        'Riesgo de incumplimiento: si la demanda es incierta, la probabilidad de no alcanzar el equilibrio se lee en la distribución simulada del beneficio.',
      ],
      en: [
        'Break-even: units = fixed costs / (price − variable cost). Selling less means a loss.',
        'Sensitivity analysis: move each input ±20% and watch how much it shifts profit (tornado chart).',
        'Shortfall risk: with uncertain demand, the probability of missing break-even shows up in the simulated profit distribution.',
      ],
    },
    formulas: ['BE = CF / (P − CV)', 'Beneficio = (P − CV) · Q − CF', 'P(pérdida) = P(Q < BE)'],
    demoNote: {
      es: 'Mueve precio, costes y demanda: el punto de equilibrio y el riesgo cambian al instante.',
      en: 'Move price, costs and demand: break-even and risk change instantly.',
    },
    codeTitle: 'Break-even, sensibilidad y riesgo',
    code: `import numpy as np

price, variable, fixed = 50, 25, 30_000
margin = price - variable
break_even = fixed / margin

def profit(demand):
    return margin * demand - fixed

# Sensibilidad: ±20 % en cada variable
def profit_variant(p, v, f, q):
    return (p - v) * q - f

print("BE:", break_even, "unidades")

# Riesgo: demanda normal (media 1200, desviación 25 %)
rng = np.random.default_rng(42)
demand = rng.normal(1200, 300, 20_000).clip(min=0)
loss_probability = (profit(demand) < 0).mean()
print("P(pérdida):", loss_probability)`,
    takeaway: {
      es: 'El precio suele mover el beneficio más que los costes: el tornado muestra qué variable vigilar antes de optimizar la que menos importa.',
      en: 'Price usually moves profit more than costs: the tornado shows which variable to watch before over-optimising the one that matters least.',
    },
  },
];

export const statsDemoNotes = {
  es: {
    regression: 'Mueve la recta y observa cómo cambian el error y el R². Después pruébalo con mínimos cuadrados.',
    bayes: 'Ajusta prevalencia, sensibilidad y falsos positivos. La barra inferior es el posterior.',
    'monte-carlo': 'Cada clic añade 400 puntos. La estimación de π converge lentamente, como debe.',
    markov: 'Ajusta las transiciones y simula días. Compara la frecuencia empírica con la estacionaria.',
    gibbs: 'Cada paso actualiza x y luego y. El zigzag es la cadena, no ruido.',
  },
  en: {
    regression: 'Move the line and watch the error and R² change. Then try least squares.',
    bayes: 'Adjust prevalence, sensitivity and false positives. The lower bar is the posterior.',
    'monte-carlo': 'Each click adds 400 points. The π estimate converges slowly, as it should.',
    markov: 'Adjust the transitions and simulate days. Compare empirical frequency with the stationary one.',
    gibbs: 'Each step updates x then y. The zig-zag is the chain, not noise.',
  },
} as const;
