import { useProgress } from '../lib/progress'

/** Modal da primeira visita: material educativo, não substitui orientação médica. */
export function DisclaimerModal() {
  const { progress, acceptDisclaimer } = useProgress()
  if (progress.settings.disclaimerAcceptedAt) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-band/60 p-5">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="disclaimer-title"
        className="w-full max-w-md rounded-3xl bg-surface p-6 shadow-2xl"
      >
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-ash">Antes de começar</p>
        <h2 id="disclaimer-title" className="mt-1 font-display text-2xl font-light text-ink">
          Isto é material educativo
        </h2>
        <div className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink">
          <p>
            As regras, metas e fórmulas da Glicoteca são <strong>reais</strong>, tiradas das
            diretrizes (SBD, ADA, AACE). Já os exemplos resolvidos usam{' '}
            <strong>personagens fictícios</strong> — como num livro.
          </p>
          <p>
            A sua dose é outra história: fator de sensibilidade, relação I:C e alvo são seus,
            e quem os define com você é seu endocrinologista e nutricionista.
          </p>
          <p>Nada aqui substitui orientação médica.</p>
        </div>
        <button
          type="button"
          onClick={acceptDisclaimer}
          className="mt-5 w-full rounded-full bg-primary px-6 py-3 font-semibold text-on-primary"
        >
          Entendi
        </button>
      </div>
    </div>
  )
}

/** Selo fixo usado em telas com números (lições de dose e simuladores). */
export function FictitiousBadge() {
  return (
    <p className="rounded-xl border border-gold-pale bg-gold-pale/30 px-3 py-2 text-[13px] leading-snug text-espresso dark:text-ink">
      <strong>Regras reais, personagens fictícios.</strong> As fórmulas vêm das diretrizes;
      os números dos exemplos são inventados para ensinar a conta. A sua dose é definida com
      sua equipe de saúde.
    </p>
  )
}
