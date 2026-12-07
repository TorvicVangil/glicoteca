import { Link } from 'react-router'
import { Markdown } from '../../components/Markdown'
import { IlloSos } from '../../components/illustrations/Illustrations'
import { PageShell } from '../../components/layout/PageShell'
import {
  avoidList,
  erSigns,
  rule15Steps,
  severeSteps,
  survivalKit,
} from '../../content/emergency'

export function EmergencyPage() {
  return (
    <PageShell
      eyebrow="SOS · funciona sem internet"
      title="Emergências"
      lead="Hipoglicemia: trate primeiro, leia depois. Pessoa desacordada: role até 'Hipo grave'."
    >
      <div className="mb-5 flex justify-center">
        <IlloSos size={100} />
      </div>
      <div className="space-y-8">
        <section>
          <h2 className="font-display text-2xl font-light text-ink">
            Regra dos 15{' '}
            <span className="text-base text-ash">(consciente e conseguindo engolir)</span>
          </h2>
          <ol className="mt-3 space-y-3">
            {rule15Steps.map((step, i) => (
              <li key={step.title} className="flex gap-3 rounded-2xl border border-hairline bg-surface p-4">
                <span
                  aria-hidden
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-error text-sm font-bold text-on-dark"
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{step.title}</p>
                  <div className="mt-1 text-[14px] text-stone">
                    <Markdown>{step.body}</Markdown>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="font-display text-2xl font-light text-ink">Evite</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-ink">
            {avoidList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id="grave">
          <h2 className="font-display text-2xl font-light text-error">
            Hipo grave (desacordado ou sem engolir)
          </h2>
          <ol className="mt-3 space-y-3">
            {severeSteps.map((step, i) => (
              <li key={step.title} className="flex gap-3 rounded-2xl border border-error/40 bg-error/5 p-4">
                <span
                  aria-hidden
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-error text-sm font-bold text-on-dark"
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{step.title}</p>
                  <div className="mt-1 text-[14px] text-stone">
                    <Markdown>{step.body}</Markdown>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <a
            href="tel:192"
            className="mt-4 block rounded-full bg-error px-6 py-3.5 text-center text-lg font-bold text-on-dark"
          >
            Ligar 192 (SAMU)
          </a>
        </section>

        <section>
          <h2 className="font-display text-2xl font-light text-ink">
            Hiperglicemia: procure emergência se
          </h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-ink">
            {erSigns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-2 text-[14px] text-stone">
            Nunca suspenda a insulina basal por estar doente ou sem fome, salvo orientação
            médica.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-light text-ink">Kit de sobrevivência</h2>
          <p className="mt-1 text-[14px] text-ash">Sempre com você — mesa, mochila, carro:</p>
          <ul className="mt-3 space-y-2">
            {survivalKit.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-hairline bg-surface p-3 text-[14px] leading-snug text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <Link
          to="/cartao"
          className="block rounded-3xl border border-hairline bg-surface p-4 text-center font-semibold text-ink"
        >
          Imprimir meu cartão de emergência →
        </Link>

        <p className="text-[13px] leading-relaxed text-ash">
          Material educativo — siga o plano combinado com a sua equipe de saúde. Em dúvida
          séria, 192 ou a emergência mais próxima.
        </p>
      </div>
    </PageShell>
  )
}
