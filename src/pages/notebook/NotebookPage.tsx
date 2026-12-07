import { useState } from 'react'
import { Link } from 'react-router'
import { IlloCaderneta } from '../../components/illustrations/Illustrations'
import { PageShell } from '../../components/layout/PageShell'
import { useProgress } from '../../lib/progress'
import type { NotebookState } from '../../lib/types'

interface FieldDef {
  key: keyof Omit<NotebookState, 'updatedAt'>
  label: string
  placeholder: string
  lesson?: string
  multiline?: boolean
}

const FIELDS: FieldDef[] = [
  { key: 'fs', label: 'Meu fator de sensibilidade (FS)', placeholder: 'ex.: 45 mg/dL por unidade', lesson: 'fator-de-sensibilidade' },
  { key: 'ic', label: 'Minha relação I:C', placeholder: 'ex.: 1:10 · manhã 1:8', lesson: 'relacao-ic' },
  { key: 'ddt', label: 'Minha dose diária total', placeholder: 'ex.: 42 U (média da semana)', lesson: 'matematica-da-correcao' },
  { key: 'alvo', label: 'Meu alvo', placeholder: 'ex.: 100 mg/dL (faixa 70–180)', lesson: 'tempo-no-alvo' },
  { key: 'insulinas', label: 'Minhas insulinas', placeholder: 'ex.: glargina à noite + asparte nas refeições', lesson: 'basal-bolus' },
  { key: 'nome', label: 'Meu nome (para o cartão de emergência)', placeholder: 'opcional' },
  { key: 'contato', label: 'Contato de emergência', placeholder: 'ex.: Maria (mãe) — (11) 9xxxx-xxxx' },
  { key: 'notas', label: 'Observações', placeholder: 'ex.: exercício à tarde derruba mais', multiline: true },
]

export function NotebookPage() {
  const { progress, saveNotebook } = useProgress()
  const [draft, setDraft] = useState<NotebookState>(() => ({ ...progress.notebook }))
  const [saved, setSaved] = useState(false)

  const set = (key: FieldDef['key'], value: string) => {
    setSaved(false)
    setDraft((d) => ({ ...d, [key]: value }))
  }

  return (
    <PageShell
      eyebrow="Caderneta"
      title="Meus números"
      lead="Anote aqui o que você combinou com a sua equipe, para consultar quando precisar."
    >
      <div className="mb-4 flex justify-center">
        <IlloCaderneta size={100} />
      </div>

      <p className="mb-5 rounded-xl border border-gold-pale bg-gold-pale/30 px-3 py-2 text-[13px] leading-snug text-espresso dark:text-ink">
        <strong>Anotação pessoal.</strong> Esses números são definidos com a sua equipe de
        saúde. O app <strong>não calcula nada</strong> com eles — fica tudo só neste
        aparelho, para você consultar e mostrar nas consultas.
      </p>

      <div className="space-y-4">
        {FIELDS.map((field) => (
          <div key={field.key}>
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor={`nb-${field.key}`} className="text-sm font-semibold text-ink">
                {field.label}
              </label>
              {field.lesson && (
                <Link to={`/aprender/${field.lesson}`} className="shrink-0 text-xs font-medium text-primary">
                  o que é isso?
                </Link>
              )}
            </div>
            {field.multiline ? (
              <textarea
                id={`nb-${field.key}`}
                rows={3}
                value={draft[field.key] ?? ''}
                onChange={(e) => set(field.key, e.target.value)}
                placeholder={field.placeholder}
                className="mt-1 w-full rounded-2xl border border-hairline bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-ash"
              />
            ) : (
              <input
                id={`nb-${field.key}`}
                type="text"
                value={draft[field.key] ?? ''}
                onChange={(e) => set(field.key, e.target.value)}
                placeholder={field.placeholder}
                className="mt-1 w-full rounded-2xl border border-hairline bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-ash"
              />
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          saveNotebook(draft)
          setSaved(true)
        }}
        className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 font-semibold text-on-primary"
      >
        {saved ? 'Salvo ✓' : 'Salvar no aparelho'}
      </button>

      <Link
        to="/cartao"
        className="mt-3 block rounded-full border border-hairline bg-surface px-6 py-3 text-center font-semibold text-ink"
      >
        Montar cartão de emergência →
      </Link>

      {progress.notebook?.updatedAt && (
        <p className="mt-3 text-center text-xs text-ash">
          Última atualização: {new Date(progress.notebook.updatedAt).toLocaleDateString('pt-BR')}
        </p>
      )}
    </PageShell>
  )
}
