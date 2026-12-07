import { useMemo, useState } from 'react'
import { FictitiousBadge } from '../../components/DisclaimerBanner'
import { CurveChart } from '../../components/charts/CurveChart'
import { Slider } from '../../components/charts/Slider'
import { PageShell } from '../../components/layout/PageShell'
import { CARB_NORMAL, INSULIN_PRESETS, SIM, simulate } from '../../lib/simModels'

const rapida = INSULIN_PRESETS[0]
const CARBS = 60
const BOLUS = 4
/** A refeição acontece no minuto 40 da janela, para caber pré-bolus negativo. */
const MEAL_AT = 40

export function SimPreBolus() {
  const [offset, setOffset] = useState(0) // minutos em relação à refeição; negativo = antes

  const { series, peak } = useMemo(() => {
    const points = simulate({
      startBg: SIM.startBg,
      horizonMin: SIM.horizonMin,
      meals: [{ event: { atMin: MEAL_AT, amount: CARBS }, profile: CARB_NORMAL }],
      boluses: [{ event: { atMin: MEAL_AT + offset, amount: BOLUS }, preset: rapida }],
    })
    const reference = simulate({
      startBg: SIM.startBg,
      horizonMin: SIM.horizonMin,
      meals: [{ event: { atMin: MEAL_AT, amount: CARBS }, profile: CARB_NORMAL }],
      boluses: [{ event: { atMin: MEAL_AT - 15, amount: BOLUS }, preset: rapida }],
    })
    const peakPoint = points.reduce((b, p) => (p.bg > b.bg ? p : b), points[0])
    return {
      peak: peakPoint,
      series: [
        { label: 'Sua escolha', color: 'var(--color-primary)', points },
        { label: 'Referência: 15 min antes', color: 'var(--color-ochre)', points: reference, dashed: true },
      ],
    }
  }, [offset])

  return (
    <PageShell
      eyebrow="Simulador"
      title="O momento de aplicar"
      lead="A insulina injetada é mais lenta que a digestão. Arraste o momento do bolus e veja o pico pós-refeição mudar."
      backTo={{ to: '/simulador', label: 'Simuladores' }}
      width="medium"
    >
      <div className="space-y-4">
        <div className="rounded-2xl border border-hairline bg-surface p-4">
          <Slider
            label="Bolus em relação à refeição"
            value={offset}
            min={-30}
            max={15}
            step={5}
            format={(v) => (v === 0 ? 'na hora' : v < 0 ? `${-v} min antes` : `${v} min depois`)}
            onChange={setOffset}
          />
        </div>

        <CurveChart
          title="Efeito do momento do bolus na curva pós-refeição"
          series={series}
          horizonMin={SIM.horizonMin}
          markers={[
            { atMin: MEAL_AT, label: 'refeição' },
            { atMin: MEAL_AT + offset, label: 'bolus' },
          ]}
        />

        <div className="rounded-2xl border border-hairline bg-surface p-4 text-[15px] leading-relaxed text-ink">
          <p>
            Pico simulado: <strong>{peak.bg} mg/dL</strong>.{' '}
            {offset <= -15 &&
              'Com 15–20 min de antecedência, o pico de ação da insulina encontra a subida da glicose — é o que os estudos associam a melhor pós-refeição e menos hipo tardia.'}
            {offset > -15 &&
              offset <= 0 &&
              'Aplicando perto da hora, a comida larga na frente: a glicose sobe antes de a insulina pegar tração.'}
            {offset > 0 &&
              'Depois de comer, a insulina corre atrás do prejuízo — pico mais alto e correção mais longa.'}
          </p>
          <p className="mt-2 text-[13px] text-ash">
            Lembre: perto de 90 mg/dL, com seta caindo, refeição incerta ou muito gordurosa, o
            pré-bolus longo deixa de ser seguro — nestes casos aplica-se no início da refeição.
          </p>
        </div>

        <FictitiousBadge />
      </div>
    </PageShell>
  )
}
