import { useState } from 'react'
import { Link } from 'react-router'
import { IlloCartao } from '../../components/illustrations/Illustrations'
import { PageShell } from '../../components/layout/PageShell'
import { useProgress } from '../../lib/progress'

export function CardPage() {
  const { progress } = useProgress()
  const nb = progress.notebook ?? {}
  const [showNumbers, setShowNumbers] = useState(true)

  return (
    <>
      <div className="print:hidden">
        <PageShell
          eyebrow="Cartão"
          title="Cartão de emergência"
          lead="Para imprimir e levar na carteira, mochila ou colar na mesa da escola."
        >
          <div className="mb-4 flex justify-center">
            <IlloCartao size={96} />
          </div>

          <label className="flex items-center gap-3 rounded-2xl border border-hairline bg-surface px-4 py-3 text-[15px] text-ink">
            <input
              type="checkbox"
              checked={showNumbers}
              onChange={(e) => setShowNumbers(e.target.checked)}
              className="h-5 w-5 accent-[#2a72de]"
            />
            Incluir meus números da caderneta
          </label>

          <p className="mt-3 text-sm text-stone">
            Nome, contato e números vêm da sua{' '}
            <Link to="/caderneta" className="font-semibold text-primary">
              caderneta
            </Link>
            . Preencha lá e volte aqui.
          </p>

          <button
            type="button"
            onClick={() => window.print()}
            className="mt-5 w-full rounded-full bg-primary px-6 py-3.5 font-semibold text-on-primary"
          >
            Imprimir / salvar PDF
          </button>

          <p className="mb-2 mt-8 text-xs font-bold uppercase tracking-[0.08em] text-ash">
            Prévia
          </p>
        </PageShell>
      </div>

      {/* O cartão em si — única coisa visível na impressão. */}
      <div className="mx-auto max-w-lg px-4 pb-28 lg:pb-16 print:max-w-none print:p-0 print:pb-0">
        <div className="rounded-2xl border-2 border-error bg-white p-5 text-[#1c1b1a] print:rounded-none print:border-4">
          <p className="text-lg font-black uppercase tracking-wide text-error">
            Tenho diabetes tipo 1
          </p>
          {nb.nome && <p className="mt-1 text-xl font-bold">{nb.nome}</p>}

          <div className="mt-3 space-y-1.5 text-[14px] leading-snug">
            <p>
              <strong>Se eu estiver estranho(a), confuso(a) ou tremendo:</strong> pode ser
              açúcar baixo. Me dê açúcar, suco comum ou refrigerante comum (não diet) e fique
              comigo 15 minutos.
            </p>
            <p>
              <strong>Se eu estiver desmaiado(a) ou sem conseguir engolir:</strong> NÃO dê
              nada pela boca. Me deite de lado e ligue <strong>192 (SAMU)</strong>.
            </p>
          </div>

          {nb.contato && (
            <p className="mt-3 border-t border-dashed border-[#999] pt-2 text-[14px]">
              <strong>Emergência, avisar:</strong> {nb.contato}
            </p>
          )}

          {showNumbers && (nb.insulinas || nb.fs || nb.ic || nb.alvo) && (
            <div className="mt-2 border-t border-dashed border-[#999] pt-2 text-[12px] leading-snug text-[#444]">
              {nb.insulinas && <p>Insulinas: {nb.insulinas}</p>}
              {nb.fs && <p>FS anotado: {nb.fs}</p>}
              {nb.ic && <p>Relação I:C anotada: {nb.ic}</p>}
              {nb.alvo && <p>Alvo: {nb.alvo}</p>}
              <p className="mt-1 italic">
                Valores anotados pelo próprio paciente — confirmar com a equipe de saúde.
              </p>
            </div>
          )}

          <p className="mt-3 text-[11px] text-[#777]">
            glicoteca.gilvanvictor14.workers.dev — guia rápido de hipoglicemia em "SOS"
          </p>
        </div>
      </div>
    </>
  )
}
