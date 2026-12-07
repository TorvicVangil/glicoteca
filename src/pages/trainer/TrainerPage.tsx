import { useState } from 'react'
import { FictitiousBadge } from '../../components/DisclaimerBanner'
import { Markdown } from '../../components/Markdown'
import { IlloTreino } from '../../components/illustrations/Illustrations'
import { PageShell } from '../../components/layout/PageShell'
import { useProgress } from '../../lib/progress'
import { checkAnswer, randomScenario, type Scenario } from '../../lib/trainer'

type Phase = 'pergunta' | 'resposta'

export function TrainerPage() {
  const { progress, recordTrainer } = useProgress()
  const [scenario, setScenario] = useState<Scenario>(() => randomScenario())
  const [phase, setPhase] = useState<Phase>('pergunta')
  const [value, setValue] = useState('')
  const [correct, setCorrect] = useState(false)

  const trainer = progress.trainer
  const parsed = Number.parseFloat(value.replace(',', '.'))

  const submit = () => {
    const ok = checkAnswer(scenario, parsed)
    setCorrect(ok)
    recordTrainer(ok)
    setPhase('resposta')
  }

  const next = () => {
    setScenario(randomScenario())
    setValue('')
    setPhase('pergunta')
  }

  return (
    <PageShell
      eyebrow="Treino"
      title="Pratique a conta"
      lead="As fórmulas são as reais — os personagens são sorteados. Você calcula, o app confere e mostra o caminho."
      width="wide"
    >
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-8">
        <div>
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <IlloTreino size={84} />
            <div className="text-right text-sm text-stone">
              <p>
                Sequência: <strong className="text-ink">{trainer?.streak ?? 0}</strong>
              </p>
              <p>
                Recorde: <strong className="text-ink">{trainer?.bestStreak ?? 0}</strong>
                {trainer && trainer.answered > 0 && (
                  <span className="text-ash"> · {trainer.correct}/{trainer.answered} no total</span>
                )}
              </p>
            </div>
          </div>

          <div className="mb-4 lg:hidden">
            <FictitiousBadge />
          </div>

          <section className="rounded-3xl border border-hairline bg-surface p-5">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-ash">{scenario.title}</p>
            <div className="mt-2 text-[16px] leading-relaxed text-ink">
              <Markdown>{scenario.prompt}</Markdown>
            </div>

            {phase === 'pergunta' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (Number.isFinite(parsed)) submit()
                }}
                className="mt-4"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="sua conta"
                    aria-label={`Resposta em ${scenario.unit}`}
                    className="w-full rounded-2xl border border-hairline bg-canvas px-4 py-3 text-lg text-ink placeholder:text-ash"
                  />
                  <span className="shrink-0 font-semibold text-stone">{scenario.unit}</span>
                </div>
                <button
                  type="submit"
                  disabled={!Number.isFinite(parsed)}
                  className="mt-4 w-full rounded-full bg-primary px-6 py-3.5 font-semibold text-on-primary disabled:opacity-40"
                >
                  Conferir
                </button>
              </form>
            ) : (
              <div className="mt-4">
                <p
                  className={`rounded-2xl px-4 py-3 font-semibold ${
                    correct
                      ? 'bg-sage-pale/70 text-forest dark:text-ink'
                      : 'bg-error/10 text-error'
                  }`}
                >
                  {correct
                    ? `Acertou! A conta dá ${String(Math.round(scenario.answer * 10) / 10).replace('.', ',')} ${scenario.unit}.`
                    : `Quase — a conta dá ${String(Math.round(scenario.answer * 10) / 10).replace('.', ',')} ${scenario.unit}. Veja o caminho:`}
                </p>
                <div className="lg:hidden">
                  <Steps scenario={scenario} />
                </div>
                <button
                  type="button"
                  onClick={next}
                  className="mt-4 w-full rounded-full bg-primary px-6 py-3.5 font-semibold text-on-primary"
                >
                  Próximo cenário
                </button>
              </div>
            )}
          </section>

          <p className="mt-5 text-[13px] leading-relaxed text-ash">
            O treino usa personagens e números sorteados, nunca os seus. Na vida real, a conta
            considera também a insulina ativa e a situação do momento — e os seus parâmetros são
            definidos com a sua equipe.
          </p>
        </div>

        {/* Painel lateral — só desktop. */}
        <aside className="hidden lg:flex lg:flex-col lg:gap-4">
          <section className="rounded-3xl border border-hairline bg-surface p-5">
            <div className="flex items-center gap-4">
              <IlloTreino size={64} />
              <div className="text-sm leading-relaxed text-stone">
                <p>
                  Sequência: <strong className="text-ink">{trainer?.streak ?? 0}</strong>
                </p>
                <p>
                  Recorde: <strong className="text-ink">{trainer?.bestStreak ?? 0}</strong>
                </p>
                {trainer && trainer.answered > 0 && (
                  <p className="text-ash">
                    {trainer.correct}/{trainer.answered} no total
                  </p>
                )}
              </div>
            </div>
          </section>

          <FictitiousBadge />

          {phase === 'resposta' && (
            <section className="rounded-3xl border border-hairline bg-surface p-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-ash">
                O caminho da conta
              </p>
              <Steps scenario={scenario} />
            </section>
          )}
        </aside>
      </div>
    </PageShell>
  )
}

function Steps({ scenario }: { scenario: Scenario }) {
  return (
    <ol className="mt-3 space-y-2">
      {scenario.steps.map((step, i) => (
        <li key={step} className="flex gap-3 rounded-2xl bg-canvas px-4 py-3 text-[15px] text-ink">
          <span
            aria-hidden
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-pale text-xs font-bold text-espresso dark:text-ink"
          >
            {i + 1}
          </span>
          <Markdown>{step}</Markdown>
        </li>
      ))}
    </ol>
  )
}
