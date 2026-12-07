import { useMemo, useState } from 'react'
import { FictitiousBadge } from '../../components/DisclaimerBanner'
import { CurveChart } from '../../components/charts/CurveChart'
import { PageShell } from '../../components/layout/PageShell'
import {
  CARB_FATTY,
  CARB_NORMAL,
  INSULIN_PRESETS,
  SIM,
  simulate,
} from '../../lib/simModels'

const rapida = INSULIN_PRESETS[0]
const CARBS = 60
const BOLUS = 4

export function SimMeal() {
  const [fatty, setFatty] = useState(true)
  const [split, setSplit] = useState(false)

  const series = useMemo(() => {
    const profile = fatty ? CARB_FATTY : CARB_NORMAL
    const meals = [{ event: { atMin: 0, amount: CARBS }, profile }]
    const totalBolus = fatty ? BOLUS * 1.2 : BOLUS
    const boluses = split && fatty
      ? [
          { event: { atMin: 0, amount: totalBolus * 0.6 }, preset: rapida },
          { event: { atMin: 120, amount: totalBolus * 0.4 }, preset: rapida },
        ]
      : [{ event: { atMin: 0, amount: fatty ? BOLUS : BOLUS }, preset: rapida }]
    const main = simulate({ startBg: SIM.startBg, horizonMin: SIM.horizonMin, meals, boluses })
    return [
      {
        label: split && fatty ? 'Bolus dividido 60/40 (+20%)' : 'Bolus único na hora',
        color: 'var(--color-primary)',
        points: main,
      },
    ]
  }, [fatty, split])

  return (
    <PageShell
      eyebrow="Simulador"
      title="A pizza das 21h"
      lead="Mesma contagem de carboidratos, destinos diferentes: a gordura atrasa a absorção, aumenta a resistência e empurra o pico para 3–6 h depois."
      backTo={{ to: '/simulador', label: 'Simuladores' }}
      width="medium"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Toggle active={!fatty} onClick={() => setFatty(false)}>
            🍚 Refeição comum (60 g)
          </Toggle>
          <Toggle active={fatty} onClick={() => setFatty(true)}>
            🍕 Gordurosa (60 g)
          </Toggle>
        </div>
        {fatty && (
          <div className="flex flex-wrap gap-2">
            <Toggle active={!split} onClick={() => setSplit(false)}>
              Bolus único na hora
            </Toggle>
            <Toggle active={split} onClick={() => setSplit(true)}>
              Dividido 60/40 (+20%)
            </Toggle>
          </div>
        )}

        <CurveChart
          title="Curva de glicemia simulada após a refeição"
          series={series}
          horizonMin={SIM.horizonMin}
          markers={
            split && fatty
              ? [
                  { atMin: 0, label: 'refeição + 60%' },
                  { atMin: 120, label: '+40%' },
                ]
              : [{ atMin: 0, label: 'refeição + bolus' }]
          }
        />

        <div className="rounded-2xl border border-hairline bg-surface p-4 text-[15px] leading-relaxed text-ink">
          {!fatty && (
            <p>
              Na refeição comum, carboidrato e insulina correm quase juntos: pico por volta de
              1h–1h30 e volta ao alvo. É o cenário para o qual o bolus único foi feito.
            </p>
          )}
          {fatty && !split && (
            <p>
              Na gordurosa, a primeira hora engana — estável, às vezes até caindo. A subida vem
              quando a insulina já está acabando: é o pico tardio que invade a madrugada. A
              contagem estava certa; o <em>tempo</em> da insulina é que não bateu.
            </p>
          )}
          {fatty && split && (
            <p>
              Dividindo a dose (parte na hora, parte ~2 h depois, com ~20% a mais no total), a
              segunda onda de insulina encontra a onda tardia da gordura. Protocolos reais
              (NHS) partem de 60/40 — e a divisão certa para você é definida com sua equipe.
            </p>
          )}
        </div>

        <FictitiousBadge />
      </div>
    </PageShell>
  )
}

function Toggle({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-sm font-semibold ${
        active ? 'border-stone bg-stone text-on-stone' : 'border-silver text-stone'
      }`}
    >
      {children}
    </button>
  )
}
