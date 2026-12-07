import { useMemo, useState } from 'react'
import { FictitiousBadge } from '../../components/DisclaimerBanner'
import { CurveChart } from '../../components/charts/CurveChart'
import { Slider } from '../../components/charts/Slider'
import { PageShell } from '../../components/layout/PageShell'
import { INSULIN_PRESETS, SIM, simulate } from '../../lib/simModels'

const rapida = INSULIN_PRESETS[0]

export function SimIOB() {
  const [gap, setGap] = useState(60)

  const { series, minBg } = useMemo(() => {
    const one = simulate({
      startBg: 220,
      horizonMin: SIM.horizonMin,
      meals: [],
      boluses: [{ event: { atMin: 0, amount: 2.5 }, preset: rapida }],
    })
    const stacked = simulate({
      startBg: 220,
      horizonMin: SIM.horizonMin,
      meals: [],
      boluses: [
        { event: { atMin: 0, amount: 2.5 }, preset: rapida },
        { event: { atMin: gap, amount: 2.5 }, preset: rapida },
      ],
    })
    return {
      minBg: Math.min(...stacked.map((p) => p.bg)),
      series: [
        { label: 'Só a 1ª correção', color: 'var(--color-ochre)', points: one, dashed: true },
        { label: 'Com a 2ª correção', color: 'var(--color-primary)', points: stacked },
      ],
    }
  }, [gap])

  return (
    <PageShell
      eyebrow="Simulador"
      title="Empilhamento de insulina"
      lead="Glicemia 220, correção aplicada. O número ainda não desceu e a tentação de corrigir de novo aparece. A insulina rápida age por 4–5 horas — veja o que a segunda dose faz."
      backTo={{ to: '/simulador', label: 'Simuladores' }}
      width="medium"
    >
      <div className="space-y-4">
        <div className="rounded-2xl border border-hairline bg-surface p-4">
          <Slider
            label="Segunda correção aplicada após"
            value={gap}
            min={30}
            max={240}
            step={15}
            format={(v) => `${v} min`}
            onChange={setGap}
          />
        </div>

        <CurveChart
          title="Efeito de duas correções próximas"
          series={series}
          horizonMin={SIM.horizonMin}
          markers={[
            { atMin: 0, label: '1ª correção' },
            { atMin: gap, label: '2ª' },
          ]}
        />

        <div className="rounded-2xl border border-hairline bg-surface p-4 text-[15px] leading-relaxed text-ink">
          <p>
            Menor glicemia simulada: <strong>{minBg} mg/dL</strong>.{' '}
            {gap <= 90 &&
              'Com a segunda dose tão cedo, quase toda a primeira ainda estava ativa (IOB alto). As duas somam força nas horas seguintes — a curva tracejada mostra que a primeira correção sozinha já teria resolvido.'}
            {gap > 90 &&
              gap <= 180 &&
              'Parte da primeira dose ainda estava ativa. O efeito somado aparece — compare com a curva tracejada antes de confirmar que a segunda dose era mesmo necessária.'}
            {gap > 180 &&
              'Com 3–4 h de intervalo, boa parte da primeira dose já agiu. Se a glicemia continua alta a essa altura, uma nova correção faz mais sentido — idealmente conferindo o IOB no app ou na bomba.'}
          </p>
          <p className="mt-2 text-[13px] text-ash">
            Regra de ouro: antes de corrigir de novo, pergunte quanta insulina ainda está ativa
            e para onde a curva do sensor aponta.
          </p>
        </div>

        <FictitiousBadge />
      </div>
    </PageShell>
  )
}
