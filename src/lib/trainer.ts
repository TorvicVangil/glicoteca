/*
 * Modo treino: gera cenários de cálculo com NÚMEROS FICTÍCIOS sorteados.
 * O usuário faz a conta e o app corrige, mostrando o passo a passo.
 * Nenhum valor vem da caderneta do usuário — isso é proposital (RDC 657/2022):
 * o app ensina o raciocínio, nunca calcula dose real.
 */

export type ScenarioKind = 'correcao' | 'refeicao' | 'combinada' | 'subida'

export interface Scenario {
  kind: ScenarioKind
  /** Título curto da situação. */
  title: string
  /** Enunciado com os números fictícios. */
  prompt: string
  /** Unidade da resposta ("U" ou "mg/dL"). */
  unit: 'U' | 'mg/dL'
  /** Resposta exata. */
  answer: number
  /** Passo a passo da conta, uma linha por passo (markdown leve). */
  steps: string[]
}

/** Sorteio inteiro inclusivo. */
const int = (rng: () => number, min: number, max: number) =>
  min + Math.floor(rng() * (max - min + 1))

/** Escolha de um item. */
const pick = <T,>(rng: () => number, items: T[]): T => items[Math.floor(rng() * items.length)]

const round1 = (n: number) => Math.round(n * 10) / 10

/** Gerador determinístico simples (mulberry32) para testes reprodutíveis. */
export function seededRng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const NAMES = ['Ana', 'Bruno', 'Carla', 'Davi', 'Elisa', 'Felipe', 'Gabi', 'Heitor']
const MEALS: Array<[string, number]> = [
  ['um prato de arroz com feijão', 60],
  ['um lanche de pão com queijo', 45],
  ['uma tapioca recheada', 40],
  ['um açaí pequeno', 50],
  ['duas fatias de pizza', 70],
  ['um prato de macarrão', 75],
]

export function makeScenario(kind: ScenarioKind, rng: () => number = Math.random): Scenario {
  const name = pick(rng, NAMES)
  switch (kind) {
    case 'correcao': {
      const fs = pick(rng, [30, 40, 45, 50, 60])
      const target = pick(rng, [100, 110, 120])
      const bg = target + fs * int(rng, 2, 4)
      const answer = (bg - target) / fs
      return {
        kind,
        title: 'Correção de uma alta',
        prompt: `${name} (personagem fictício) está com glicemia de **${bg} mg/dL**. O alvo combinado é **${target}** e o FS é **${fs}**. Quantas unidades a conta de correção indica?`,
        unit: 'U',
        answer,
        steps: [
          `Distância até o alvo: ${bg} − ${target} = ${bg - target} mg/dL`,
          `Dividir pelo FS: ${bg - target} ÷ ${fs} = **${round1(answer)} U**`,
        ],
      }
    }
    case 'refeicao': {
      const ic = pick(rng, [8, 10, 12, 15])
      const [meal, baseCarbs] = pick(rng, MEALS)
      const carbs = Math.round(baseCarbs / ic) * ic || ic
      const answer = carbs / ic
      return {
        kind,
        title: 'Bolus da refeição',
        prompt: `${name} vai comer ${meal}: **${carbs} g** de carboidrato. A relação I:C é **1:${ic}** e a glicemia está no alvo. Quantas unidades cobrem a refeição?`,
        unit: 'U',
        answer,
        steps: [
          `Glicemia no alvo → correção zero, só a comida conta.`,
          `Carboidrato ÷ relação: ${carbs} ÷ ${ic} = **${round1(answer)} U**`,
        ],
      }
    }
    case 'combinada': {
      const fs = pick(rng, [40, 50, 60])
      const ic = pick(rng, [10, 12, 15])
      const target = 100
      const bg = target + fs * int(rng, 1, 3)
      const carbs = int(rng, 3, 6) * ic
      const correction = (bg - target) / fs
      const meal = carbs / ic
      const answer = correction + meal
      return {
        kind,
        title: 'Refeição com glicemia alta',
        prompt: `${name} vai almoçar **${carbs} g** de carboidrato com glicemia de **${bg} mg/dL** (alvo ${target}). FS **${fs}**, relação I:C **1:${ic}**, sem insulina ativa. Qual a dose total da conta?`,
        unit: 'U',
        answer,
        steps: [
          `Correção: (${bg} − ${target}) ÷ ${fs} = ${round1(correction)} U`,
          `Refeição: ${carbs} ÷ ${ic} = ${round1(meal)} U`,
          `Total: ${round1(correction)} + ${round1(meal)} = **${round1(answer)} U**`,
        ],
      }
    }
    case 'subida': {
      const fs = pick(rng, [40, 50, 60])
      const ic = pick(rng, [10, 12])
      const perGram = fs / ic
      const carbs = int(rng, 2, 5) * 10
      const answer = perGram * carbs
      return {
        kind,
        title: 'Quanto a comida sobe',
        prompt: `${name} tem FS **${fs}** e relação I:C **1:${ic}**. Se tomar um suco com **${carbs} g** de carboidrato **sem cobrir**, quanto a glicose deve subir, aproximadamente?`,
        unit: 'mg/dL',
        answer,
        steps: [
          `Subida por grama ≈ FS ÷ I:C = ${fs} ÷ ${ic} = ${round1(perGram)} mg/dL por grama`,
          `${carbs} g × ${round1(perGram)} = **${Math.round(answer)} mg/dL**`,
        ],
      }
    }
  }
}

export function randomScenario(rng: () => number = Math.random): Scenario {
  return makeScenario(pick(rng, ['correcao', 'refeicao', 'combinada', 'subida']), rng)
}

/** Tolerância: ±0,5 U para doses, ±10% para subida em mg/dL. */
export function checkAnswer(scenario: Scenario, value: number): boolean {
  if (!Number.isFinite(value)) return false
  const tolerance = scenario.unit === 'U' ? 0.5 : scenario.answer * 0.1
  return Math.abs(value - scenario.answer) <= tolerance + 1e-9
}
