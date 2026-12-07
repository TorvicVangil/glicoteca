import { Link } from 'react-router'
import { ModuleIllo } from '../../components/illustrations/Illustrations'
import { PageShell } from '../../components/layout/PageShell'
import { lessonsByModule, modules } from '../../content/lessons'
import { useProgress } from '../../lib/progress'

export function LearnIndex() {
  const { progress } = useProgress()

  return (
    <PageShell
      eyebrow="Trilha"
      title="Aprender"
      lead="Oito capítulos, cada lição em passos curtinhos. Comece de onde quiser."
      width="wide"
    >
      <div className="space-y-5 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0">
        {modules.map((mod) => {
          const items = lessonsByModule(mod.id)
          if (items.length === 0) return null
          const done = items.filter((l) => progress.lessons[l.id]?.completedAt).length
          return (
            <section key={mod.id} className="rounded-3xl border border-hairline bg-surface p-4">
              <div className="flex items-center gap-3">
                <ModuleIllo module={mod.id} size={60} />
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-xl font-light leading-tight text-ink">
                    {mod.title}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-ash">{mod.description}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                    done === items.length
                      ? 'bg-sage-pale/70 text-forest dark:text-ink'
                      : 'bg-canvas text-ash'
                  }`}
                >
                  {done}/{items.length}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {items.map((lesson) => {
                  const entry = progress.lessons[lesson.id]
                  const doneSections = entry?.completedSections.length ?? 0
                  const complete = Boolean(entry?.completedAt)
                  return (
                    <li key={lesson.id}>
                      <Link
                        to={`/aprender/${lesson.id}`}
                        className="flex items-center gap-3 rounded-2xl border border-hairline bg-canvas px-4 py-3"
                      >
                        <span
                          aria-hidden
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                            complete
                              ? 'bg-olive text-on-dark'
                              : doneSections > 0
                                ? 'bg-gold-pale text-espresso dark:text-ink'
                                : 'bg-surface text-ash'
                          }`}
                        >
                          {complete ? '✓' : doneSections > 0 ? '…' : ''}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium leading-snug text-ink">{lesson.title}</p>
                          <p className="text-[12px] text-ash">
                            {lesson.sections.length} passos · {lesson.minutes} min
                          </p>
                        </div>
                        <span aria-hidden className="text-ash">›</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
    </PageShell>
  )
}
