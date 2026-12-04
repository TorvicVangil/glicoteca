import { describe, expect, it } from 'vitest'
import {
  CARB_FATTY,
  CARB_NORMAL,
  INSULIN_PRESETS,
  SIM,
  carbSeries,
  insulinActivitySeries,
  iobAt,
  simulate,
} from './simModels'

const rapida = INSULIN_PRESETS[0]

describe('insulinActivitySeries', () => {
  it('frações somam 1', () => {
    for (const preset of INSULIN_PRESETS) {
      const total = insulinActivitySeries(preset).reduce((a, b) => a + b, 0)
      expect(total).toBeCloseTo(1, 6)
    }
  })

  it('pico perto do parâmetro peak', () => {
    const series = insulinActivitySeries(rapida)
    const maxIdx = series.indexOf(Math.max(...series))
    expect(Math.abs((maxIdx + 0.5) * 5 - rapida.peak)).toBeLessThanOrEqual(10)
  })
})

describe('iobAt', () => {
  it('começa em 1 e termina em 0', () => {
    expect(iobAt(0, rapida)).toBe(1)
    expect(iobAt(rapida.duration, rapida)).toBe(0)
  })

  it('decresce monotonicamente', () => {
    let prev = 1
    for (let t = 0; t <= rapida.duration; t += 30) {
      const v = iobAt(t, rapida)
      expect(v).toBeLessThanOrEqual(prev + 1e-9)
      prev = v
    }
  })
})

describe('carbSeries', () => {
  it('refeição normal absorve quase tudo em 3 h', () => {
    const series = carbSeries(CARB_NORMAL, 360)
    const in3h = series.slice(0, 36).reduce((a, b) => a + b, 0)
    expect(in3h).toBeGreaterThan(0.95)
  })

  it('refeição gordurosa ainda absorve bastante depois de 2 h', () => {
    const series = carbSeries(CARB_FATTY, 360)
    const after2h = series.slice(24).reduce((a, b) => a + b, 0)
    expect(after2h).toBeGreaterThan(0.25)
  })
})

describe('simulate', () => {
  it('refeição gordurosa sem bolus estendido pica mais tarde que a normal', () => {
    const base = { startBg: SIM.startBg, horizonMin: 360 }
    const bolus = { event: { atMin: 0, amount: 4 }, preset: rapida }
    const normal = simulate({
      ...base,
      meals: [{ event: { atMin: 0, amount: 60 }, profile: CARB_NORMAL }],
      boluses: [bolus],
    })
    const fatty = simulate({
      ...base,
      meals: [{ event: { atMin: 0, amount: 60 }, profile: CARB_FATTY }],
      boluses: [bolus],
    })
    const peakMin = (pts: typeof normal) =>
      pts.reduce((best, p) => (p.bg > best.bg ? p : best), pts[0]).min
    expect(peakMin(fatty)).toBeGreaterThan(peakMin(normal))
  })

  it('dois bolus empilhados derrubam mais a glicemia que um só', () => {
    const base = { startBg: 200, horizonMin: 360, meals: [] }
    const one = simulate({ ...base, boluses: [{ event: { atMin: 0, amount: 2 }, preset: rapida }] })
    const stacked = simulate({
      ...base,
      boluses: [
        { event: { atMin: 0, amount: 2 }, preset: rapida },
        { event: { atMin: 60, amount: 2 }, preset: rapida },
      ],
    })
    const minBg = (pts: typeof one) => Math.min(...pts.map((p) => p.bg))
    expect(minBg(stacked)).toBeLessThan(minBg(one))
  })

  it('glicemia fica dentro dos limites ilustrativos (30–450)', () => {
    const pts = simulate({
      startBg: 400,
      horizonMin: 360,
      meals: [{ event: { atMin: 0, amount: 150 }, profile: CARB_NORMAL }],
      boluses: [{ event: { atMin: 0, amount: 20 }, preset: rapida }],
    })
    for (const p of pts) {
      expect(p.bg).toBeGreaterThanOrEqual(30)
      expect(p.bg).toBeLessThanOrEqual(450)
    }
  })
})
