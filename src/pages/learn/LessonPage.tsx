import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { FictitiousBadge } from '../../components/DisclaimerBanner'
import { Markdown } from '../../components/Markdown'
import { ModuleIllo } from '../../components/illustrations/Illustrations'
import { PageShell } from '../../components/layout/PageShell'
import { lessonById, lessons, lessonsByModule, modules } from '../../content/lessons'
import { useProgress } from '../../lib/progress'
import type { LessonCallout, LessonTable } from '../../lib/types'

const CALLOUT_STYLES: Record<LessonCallout['type'], { label: string; cls: string }> = {
  alerta: { label: 'Atenção', cls: 'border-error/40 bg-error/10' },
  dica: { label: 'Dica', cls: 'border-sage bg-sage-pale/40' },
  'exemplo-ficticio': { label: 'Exemplo fictício', cls: 'border-gold-pale bg-gold-pale/30' },
}

/**
 * Lição em passos: capa com ilustração e resumo, depois uma seção por tela.
 * step = 0 → capa; 1..n → seções; n+1 → conclusão.
 */
export function LessonPage() {
  const { lessonId } = useParams()
  const lesson = lessonId ? lessonById(lessonId) : undefined
  const { progress, toggleSection, completeLesson } = useProgress()
  const [step, setStep] = useState(0)

  useEffect(() => {
    setStep(0)
    window.scrollTo(0, 0)
  }, [lessonId])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step])

  if (!lesson) return <Navigate to="/aprender" replace />

  const mod = modules.find((m) => m.id === lesson.module)
  const entry = progress.lessons[lesson.id]
  const completed = new Set(entry?.completedSections ?? [])
  const total = lesson.sections.length
  const idx = lessons.findIndex((l) => l.id === lesson.id)
  const next = lessons[idx + 1]

  // ─── Capa ───
  if (step === 0) {
    const doneCount = lesson.sections.filter((s) => completed.has(s.id)).length
    const resumeAt = doneCount > 0 && doneCount < total ? doneCount + 1 : 1
    return (
      <PageShell
        eyebrow={mod?.title}
        title={lesson.title}
        backTo={{ to: '/aprender', label: 'Trilha' }}
      >
        <div className="flex flex-col items-center text-center">
          <ModuleIllo module={lesson.module} size={150} />
          <p className="mt-5 max-w-sm font-display text-[22px] font-light leading-snug text-ink">
            {lesson.oneLiner}
          </p>
          <p className="mt-3 text-sm text-ash">
            {total} passos · {lesson.minutes} min de leitura
          </p>
          <button
            type="button"
            onClick={() => setStep(resumeAt)}
            className="mt-6 w-full max-w-sm rounded-full bg-primary px-6 py-3.5 text-lg font-semibold text-on-primary"
          >
            {doneCount === 0 ? 'Começar' : doneCount >= total ? 'Reler' : `Continuar (passo ${resumeAt})`}
          </button>
          {lesson.quizId && doneCount >= total && (
            <Link
              to={`/quiz/${lesson.quizId}`}
              className="mt-3 w-full max-w-sm rounded-full border border-stone px-6 py-3 font-semibold text-stone"
            >
              Ir direto para o quiz
            </Link>
          )}
        </div>
      </PageShell>
    )
  }

  // ─── Conclusão ───
  if (step > total) {
    return (
      <PageShell eyebrow={mod?.title} title="Lição concluída!" backTo={{ to: '/aprender', label: 'Trilha' }}>
        <div className="flex flex-col items-center text-center">
          <ModuleIllo module={lesson.module} size={130} />
          <p className="mt-4 max-w-sm font-display text-[22px] font-light leading-snug text-ink">
            {lesson.oneLiner}
          </p>
          <p className="mt-2 text-sm text-ash">Se essa frase fizer sentido agora, missão cumprida.</p>
          <div className="mt-6 w-full max-w-sm space-y-3">
            {lesson.quizId && (
              <Link
                to={`/quiz/${lesson.quizId}`}
                className="block rounded-full bg-primary px-6 py-3.5 text-center text-lg font-semibold text-on-primary"
              >
                Testar no quiz
              </Link>
            )}
            {next && (
              <Link
                to={`/aprender/${next.id}`}
                className="block rounded-full border border-stone px-6 py-3 text-center font-semibold text-stone"
              >
                Próxima: {next.title}
              </Link>
            )}
            <Link
              to="/aprender"
              className="block rounded-full border border-hairline px-6 py-3 text-center font-semibold text-ash"
            >
              Voltar à trilha
            </Link>
          </div>
        </div>
      </PageShell>
    )
  }

  // ─── Passo (seção) ───
  const section = lesson.sections[step - 1]
  const isLast = step === total

  const advance = () => {
    if (!completed.has(section.id)) toggleSection(lesson.id, section.id, total)
    if (isLast) {
      completeLesson(lesson.id, lesson.sections.map((s) => s.id))
      setStep(total + 1)
    } else {
      setStep(step + 1)
    }
  }

  return (
    <main className="mx-auto flex min-h-[calc(100dvh-64px)] max-w-lg flex-col px-4 pb-28 pt-6 lg:min-h-0 lg:max-w-5xl lg:flex-row lg:items-start lg:gap-10 lg:px-8 lg:pb-16 lg:pt-10">
      {/* `contents` mantém o mobile intacto; em lg vira a coluna de leitura. */}
      <div className="contents lg:flex lg:min-h-[70dvh] lg:min-w-0 lg:max-w-2xl lg:flex-1 lg:flex-col">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setStep(step - 1)}
          className="rounded-full border border-hairline px-3 py-1.5 text-sm font-medium text-stone"
        >
          ← Voltar
        </button>
        <div className="flex flex-1 items-center gap-1.5" aria-label={`Passo ${step} de ${total}`}>
          {lesson.sections.map((s, i) => (
            <span
              key={s.id}
              className={`h-1.5 flex-1 rounded-full ${
                i < step ? 'bg-olive' : 'bg-hairline'
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-semibold text-ash">
          {step}/{total}
        </span>
      </div>

      <div className="mt-6 flex-1">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-ash">{lesson.title}</p>
        <h1 className="mt-1 font-display text-[28px] font-light leading-tight text-ink">
          {section.title}
        </h1>
        {section.callout?.type === 'exemplo-ficticio' && (
          <div className="mt-3">
            <FictitiousBadge />
          </div>
        )}
        {section.body && (
          <div className="mt-4">
            <Markdown>{section.body}</Markdown>
          </div>
        )}
        {section.table && <LessonTableView table={section.table} />}
        {section.callout && <CalloutView callout={section.callout} />}
      </div>

      <button
        type="button"
        onClick={advance}
        className="mt-8 w-full rounded-full bg-primary px-6 py-3.5 text-lg font-semibold text-on-primary lg:w-auto lg:min-w-56 lg:self-start lg:px-12"
      >
        {isLast ? 'Concluir lição' : 'Continuar'}
      </button>
      </div>

      {/* Navegação da lição e do capítulo — só desktop. */}
      <aside className="sticky top-10 hidden w-64 shrink-0 lg:block">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-ash">Nesta lição</p>
        <ol className="mt-2 space-y-1">
          {lesson.sections.map((s, i) => {
            const current = step === i + 1
            const done = completed.has(s.id)
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => setStep(i + 1)}
                  className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-[13px] leading-snug transition-colors ${
                    current
                      ? 'bg-surface font-semibold text-ink shadow-sm'
                      : 'text-stone hover:bg-surface/60'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                      done
                        ? 'bg-olive text-on-dark'
                        : current
                          ? 'bg-ink text-canvas'
                          : 'bg-hairline text-stone'
                    }`}
                  >
                    {done ? '✓' : i + 1}
                  </span>
                  {s.title}
                </button>
              </li>
            )
          })}
        </ol>

        {mod && (
          <>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.08em] text-ash">
              {mod.title}
            </p>
            <ul className="mt-2 space-y-1">
              {lessonsByModule(mod.id).map((l) => {
                const current = l.id === lesson.id
                const done = Boolean(progress.lessons[l.id]?.completedAt)
                return (
                  <li key={l.id}>
                    <Link
                      to={`/aprender/${l.id}`}
                      className={`flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-[13px] leading-snug transition-colors ${
                        current
                          ? 'bg-surface font-semibold text-ink shadow-sm'
                          : 'text-stone hover:bg-surface/60'
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          done ? 'bg-olive' : current ? 'bg-ink' : 'bg-silver'
                        }`}
                      />
                      <span className="min-w-0 flex-1">{l.title}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </>
        )}

        <Link
          to="/aprender"
          className="mt-5 inline-flex items-center gap-1 text-[13px] font-medium text-stone"
        >
          <span aria-hidden>←</span> Trilha completa
        </Link>
      </aside>
    </main>
  )
}

function LessonTableView({ table }: { table: LessonTable }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-hairline bg-surface">
      <table className="w-full min-w-[420px] border-collapse text-left text-[14px]">
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th
                key={h}
                className="border-b border-hairline px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-ash"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="border-b border-hairline px-3 py-2 align-top leading-snug text-ink last:border-b-0"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function CalloutView({ callout }: { callout: LessonCallout }) {
  const style = CALLOUT_STYLES[callout.type]
  return (
    <div className={`mt-4 rounded-2xl border p-4 ${style.cls}`}>
      <p className="text-[11px] font-bold uppercase tracking-wide text-stone">
        {callout.title ?? style.label}
      </p>
      <div className="mt-1 text-[15px]">
        <Markdown>{callout.body}</Markdown>
      </div>
    </div>
  )
}
