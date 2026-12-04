/*
 * Modelos matemáticos SIMPLIFICADOS e EDUCATIVOS.
 * Não representam farmacocinética real de nenhuma pessoa.
 * Todos os números são fictícios e servem só para ilustrar o formato das curvas.
 */

export const STEP_MIN = 5

export interface InsulinPreset {
  id: string
  label: string
  /** Pico de ação, em minutos. */
  peak: number
  /** Duração de ação (DIA), em minutos. */
  duration: number
}

export const INSULIN_PRESETS: InsulinPreset[] = [
  { id: 'rapida', label: 'Rápida (lispro, asparte)', peak: 75, duration: 300 },
  { id: 'ultrarrapida', label: 'Ultrarrápida (Fiasp, Lyumjev)', peak: 55, duration: 240 },
  { id: 'regular', label: 'Regular (humana)', peak: 150, duration: 360 },
]

/**
 * Curva de atividade relativa da insulina no instante t (min) após a aplicação.
 * Forma gamma-like: sobe, pica em `peak`, decai até `duration`.
 * Não normalizada; use `insulinActivitySeries` para frações que somam 1.
 */
export function insulinActivity(t: number, preset: InsulinPreset): number {
  if (t <= 0 || t >= preset.duration) return 0
  const x = t / preset.peak
  return x * Math.exp(1 - x)
}

/**
 * Série discreta da fração de ação da dose em cada passo de 5 min.
 * As frações somam 1 ao longo da duração.
 */
export function insulinActivitySeries(preset: InsulinPreset): number[] {
  const steps = Math.ceil(preset.duration / STEP_MIN)
  const raw: number[] = []
  for (let i = 0; i < steps; i++) {
    raw.push(insulinActivity((i + 0.5) * STEP_MIN, preset))
  }
  const total = raw.reduce((a, b) => a + b, 0)
  return raw.map((v) => v / total)
}

/** IOB (fração da dose ainda ativa) no instante t, a partir da série normalizada. */
export function iobAt(t: number, preset: InsulinPreset): number {
  if (t <= 0) return 1
  if (t >= preset.duration) return 0
  const series = insulinActivitySeries(preset)
  const stepsDone = Math.floor(t / STEP_MIN)
  const used = series.slice(0, stepsDone).reduce((a, b) => a + b, 0)
  return Math.max(0, 1 - used)
}

export interface CarbProfile {
  /** Ondas de absorção: fração do carboidrato e constante de tempo τ (min). */
  waves: { fraction: number; tau: number }[]
}

export const CARB_NORMAL: CarbProfile = { waves: [{ fraction: 1, tau: 40 }] }
/**
 * Refeição gordurosa: parte rápida + onda tardia longa (pico 3–6 h).
 * As frações somam 1,3: a gordura também aumenta a resistência à insulina,
 * então o efeito glicêmico total equivale a ~130% do carboidrato contado
 * (por isso protocolos de bolus estendido usam ~20–30% a mais de insulina).
 */
export const CARB_FATTY: CarbProfile = {
  waves: [
    { fraction: 0.4, tau: 40 },
    { fraction: 0.9, tau: 150 },
  ],
}

/** Taxa relativa de absorção de carboidrato no instante t (Rayleigh). */
export function carbRate(t: number, profile: CarbProfile): number {
  if (t <= 0) return 0
  let rate = 0
  for (const w of profile.waves) {
    // Rayleigh: pico em τ/√2·… — forma simples t·exp(−(t/τ)²); normalizada por onda via série.
    rate += w.fraction * (t / w.tau) * Math.exp(-((t / w.tau) ** 2) / 2)
  }
  return rate
}

/** Série discreta de frações de absorção por passo (soma 1 no horizonte dado). */
export function carbSeries(profile: CarbProfile, horizonMin: number): number[] {
  const steps = Math.ceil(horizonMin / STEP_MIN)
  const perWave = profile.waves.map((w) => {
    const raw: number[] = []
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) * STEP_MIN
      raw.push((t / w.tau) * Math.exp(-((t / w.tau) ** 2) / 2))
    }
    const total = raw.reduce((a, b) => a + b, 0)
    return raw.map((v) => (total > 0 ? (v / total) * w.fraction : 0))
  })
  const out: number[] = new Array(steps).fill(0)
  for (const wave of perWave) {
    for (let i = 0; i < steps; i++) out[i] += wave[i]
  }
  return out
}

/* Constantes FICTÍCIAS do "corpo de exemplo" do simulador. */
export const SIM = {
  /** mg/dL que 1 U reduz (FS fictício). */
  isf: 50,
  /** mg/dL que 1 g de carboidrato eleva (fictício). */
  csf: 3.5,
  startBg: 100,
  horizonMin: 360,
}

export interface SimEvent {
  /** Minuto do evento em relação ao início da simulação. */
  atMin: number
  /** Unidades (bolus) ou gramas (refeição). */
  amount: number
}

export interface SimInput {
  startBg: number
  horizonMin: number
  meals: { event: SimEvent; profile: CarbProfile }[]
  boluses: { event: SimEvent; preset: InsulinPreset }[]
}

export interface SimPoint {
  min: number
  bg: number
  /** Unidades de insulina ainda ativas (soma dos bolus). */
  iob: number
}

/**
 * Simula a glicemia ilustrativa passo a passo:
 * BG(t+Δ) = BG(t) + CSF·carbosAbsorvidos(Δ) − ISF·insulinaQueAgiu(Δ)
 */
export function simulate(input: SimInput): SimPoint[] {
  const steps = Math.ceil(input.horizonMin / STEP_MIN)
  const carbDelta = new Array<number>(steps).fill(0)
  const insulinDelta = new Array<number>(steps).fill(0)
  const iobUnits = new Array<number>(steps).fill(0)

  for (const meal of input.meals) {
    const series = carbSeries(meal.profile, input.horizonMin)
    const offset = Math.round(meal.event.atMin / STEP_MIN)
    for (let i = 0; i < series.length; i++) {
      const idx = offset + i
      if (idx >= 0 && idx < steps) carbDelta[idx] += series[i] * meal.event.amount
    }
  }

  for (const bolus of input.boluses) {
    const series = insulinActivitySeries(bolus.preset)
    const offset = Math.round(bolus.event.atMin / STEP_MIN)
    let remaining = 1
    for (let i = 0; i < series.length; i++) {
      const idx = offset + i
      if (idx >= 0 && idx < steps) {
        insulinDelta[idx] += series[i] * bolus.event.amount
        iobUnits[idx] += remaining * bolus.event.amount
      }
      remaining -= series[i]
    }
  }

  const points: SimPoint[] = []
  let bg = input.startBg
  for (let i = 0; i < steps; i++) {
    bg = bg + SIM.csf * carbDelta[i] - SIM.isf * insulinDelta[i]
    bg = Math.max(30, Math.min(450, bg))
    points.push({ min: (i + 1) * STEP_MIN, bg: Math.round(bg), iob: iobUnits[i] })
  }
  return points
}
