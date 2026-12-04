import { Link, Navigate, useParams } from 'react-router'
import { FictitiousBadge } from '../../components/DisclaimerBanner'
import { Markdown } from '../../components/Markdown'
import { PageShell } from '../../components/layout/PageShell'
import { lessonById, lessons, modules } from '../../content/lessons'
import { useProgress } from '../../lib/progress'
import type { LessonCallout, LessonTable } from '../../lib/types'

const CALLOUT_STYLES: Record<LessonCallout['type'], { label: string; cls: string }> = {
  alerta: { label: 'Atenção', cls: 'border-error/40 bg-error/10' },
  dica: { label: 'Dica', cls: 'border-sage bg-sage-pale/40' },
  'exemplo-ficticio': { label: 'Exemplo fictício', cls: 'border-gold-pale bg-gold-pale/30' },
}

export function LessonPage() {
  const { lessonId } = useParams()
  const lesson = lessonId ? lessonById(lessonId) : undefined
  const { progress, toggleSection, completeLesson } = useProgress()

  if (!lesson) return <Navigate to="/aprender" replace />

  const mod = modules.find((m) => m.id === lesson.module)
  const entry = progress.lessons[lesson.id]
  const completed = new Set(entry?.completedSections ?? [])
  const allDone = lesson.sections.every((s) => completed.has(s.id))
  const idx = lessons.findIndex((l) => l.id === lesson.id)
  const next = lessons[idx + 1]

  const hasNumbers = lesson.sections.some((s) => s.callout?.type === 'exemplo-ficticio')

  return (
    <PageShell
      eyebrow={mod?.title}
      title={lesson.title}
      lead={lesson.subtitle}
      backTo={{ to: '/aprender', label: 'Trilha' }}
    >
      {hasNumbers && (
        <div className="mb-5">
          <FictitiousBadge />
        </div>
      )}
      <div className="space-y-8">
        {lesson.sections.map((section) => {
          const done = completed.has(section.id)
          return (
            <section key={section.id}>
              <h2 className="font-display text-[22px] font-light leading-snug text-ink">
                {section.title}
              </h2>
              {section.body && (
                <div className="mt-2">
                  <Markdown>{section.body}</Markdown>
                </div>
              )}
              {section.table && <LessonTableView table={section.table} />}
              {section.callout && <CalloutView callout={section.callout} />}
              <button
                type="button"
                onClick={() => toggleSection(lesson.id, section.id, lesson.sections.length)}
                className={`mt-3 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${
                  done
                    ? 'border-olive bg-sage-pale/50 text-forest dark:text-ink'
                    : 'border-stone text-stone'
                }`}
              >
                {done ? '✓ Lido' : 'Marcar como lido'}
              </button>
            </section>
          )
        })}
      </div>

      <div className="mt-10 space-y-3 border-t border-hairline pt-6">
        {!allDone && (
          <button
            type="button"
            onClick={() => completeLesson(lesson.id, lesson.sections.map((s) => s.id))}
            className="w-full rounded-full border border-stone px-6 py-3 font-semibold text-stone"
          >
            Concluir lição inteira
          </button>
        )}
        {lesson.quizId && (
          <Link
            to={`/quiz/${lesson.quizId}`}
            className="block w-full rounded-full bg-primary px-6 py-3 text-center font-semibold text-on-primary"
          >
            Testar com o quiz
          </Link>
        )}
        {next && (
          <Link
            to={`/aprender/${next.id}`}
            className="block w-full rounded-full border border-stone px-6 py-3 text-center font-semibold text-stone"
          >
            Próxima lição: {next.title}
          </Link>
        )}
      </div>
    </PageShell>
  )
}

function LessonTableView({ table }: { table: LessonTable }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-2xl border border-hairline bg-surface">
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
    <div className={`mt-3 rounded-2xl border p-4 ${style.cls}`}>
      <p className="text-[11px] font-bold uppercase tracking-wide text-stone">
        {callout.title ?? style.label}
      </p>
      <div className="mt-1 text-[15px]">
        <Markdown>{callout.body}</Markdown>
      </div>
    </div>
  )
}
