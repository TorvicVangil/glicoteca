import { describe, expect, it } from 'vitest'
import { checkAnswer, makeScenario, randomScenario, seededRng, type ScenarioKind } from './trainer'

const KINDS: ScenarioKind[] = ['correcao', 'refeicao', 'combinada', 'subida']

describe('trainer', () => {
  it('gera cenários válidos e reprodutíveis para todos os tipos', () => {
    for (const kind of KINDS) {
      for (let seed = 1; seed <= 50; seed++) {
        const s = makeScenario(kind, seededRng(seed))
        expect(s.answer).toBeGreaterThan(0)
        expect(s.steps.length).toBeGreaterThanOrEqual(2)
        expect(s.prompt).toContain('**')
        const again = makeScenario(kind, seededRng(seed))
        expect(again).toEqual(s)
      }
    }
  })

  it('respostas de dose saem redondas ou com uma casa', () => {
    for (let seed = 1; seed <= 100; seed++) {
      const s = makeScenario('refeicao', seededRng(seed))
      expect(Number.isInteger(s.answer)).toBe(true)
    }
  })

  it('aceita dentro da tolerância e rejeita fora', () => {
    const s = makeScenario('correcao', seededRng(7))
    expect(checkAnswer(s, s.answer)).toBe(true)
    expect(checkAnswer(s, s.answer + 0.5)).toBe(true)
    expect(checkAnswer(s, s.answer + 0.6)).toBe(false)
    expect(checkAnswer(s, Number.NaN)).toBe(false)

    const sub = makeScenario('subida', seededRng(7))
    expect(checkAnswer(sub, sub.answer * 1.09)).toBe(true)
    expect(checkAnswer(sub, sub.answer * 1.2)).toBe(false)
  })

  it('randomScenario cobre os quatro tipos', () => {
    const seen = new Set<string>()
    const rng = seededRng(42)
    for (let i = 0; i < 200; i++) seen.add(randomScenario(rng).kind)
    expect(seen.size).toBe(4)
  })
})
