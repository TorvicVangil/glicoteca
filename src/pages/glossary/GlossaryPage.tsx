import { useState } from 'react'
import { Link } from 'react-router'
import { Markdown } from '../../components/Markdown'
import { PageShell } from '../../components/layout/PageShell'
import { glossary } from '../../content/glossary'
import { lessonById } from '../../content/lessons'

export function GlossaryPage() {
  const [openId, setOpenId] = useState<string | null>(null)
  const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term, 'pt-BR'))

  return (
    <PageShell
      eyebrow="Glossário"
      title="As siglas, sem mistério"
      lead="Toque num termo para abrir a explicação completa."
      width="wide"
    >
      <ul className="space-y-2 lg:columns-3 lg:gap-4 lg:space-y-0">
        {sorted.map((entry) => {
          const open = openId === entry.id
          const lesson = entry.lessonId ? lessonById(entry.lessonId) : undefined
          return (
            <li
              key={entry.id}
              className="rounded-3xl border border-hairline bg-surface lg:mb-3 lg:break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setOpenId(open ? null : entry.id)}
                aria-expanded={open}
                className="flex w-full items-baseline gap-2 rounded-3xl p-4 text-left transition-colors lg:hover:bg-canvas/60"
              >
                <span className="font-display text-lg font-light text-ink">{entry.term}</span>
                {entry.full && <span className="text-[13px] text-ash">{entry.full}</span>}
                <span aria-hidden className="ml-auto text-ash">
                  {open ? '−' : '+'}
                </span>
              </button>
              {open && (
                <div className="px-4 pb-4">
                  <p className="text-[15px] leading-relaxed text-ink">{entry.short}</p>
                  <div className="mt-2 text-[14px] text-stone">
                    <Markdown>{entry.long}</Markdown>
                  </div>
                  {lesson && (
                    <Link
                      to={`/aprender/${lesson.id}`}
                      className="mt-3 inline-block rounded-full bg-stone px-4 py-2 text-sm font-semibold text-on-stone"
                    >
                      Lição: {lesson.title}
                    </Link>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </PageShell>
  )
}
