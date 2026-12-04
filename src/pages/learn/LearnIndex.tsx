import { Link } from 'react-router'
import { PageShell } from '../../components/layout/PageShell'
import { ProgressRing } from '../../components/ProgressRing'
import { lessonsByModule, modules } from '../../content/lessons'
import { useProgress } from '../../lib/progress'

export function LearnIndex() {
  const { progress } = useProgress()

  return (
    <PageShell
      eyebrow="Trilha"
      title="Aprender"
      lead="Oito módulos, do que acontece no corpo até seus direitos no SUS. Comece de onde quiser — cada lição se sustenta sozinha."
    >
      <div className="space-y-6">
        {modules.map((mod) => {
          const items = lessonsByModule(mod.id)
          if (items.length === 0) return null
          const done = items.filter((l) => progress.lessons[l.id]?.completedAt).length
          return (
            <section key={mod.id}>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className={`inline-block h-2.5 w-2.5 rounded-full ${mod.accentClass}`}
                />
                <h2 className="font-display text-xl font-light text-ink">{mod.title}</h2>
                <span className="ml-auto text-xs text-ash">
                  {done}/{items.length}
                </span>
              </div>
              <p className="mt-0.5 text-[13px] text-ash">{mod.description}</p>
              <ul className="mt-3 space-y-2">
                {items.map((lesson) => {
                  const entry = progress.lessons[lesson.id]
                  const fraction = entry
                    ? entry.completedSections.length / lesson.sections.length
                    : 0
                  return (
                    <li key={lesson.id}>
                      <Link
                        to={`/aprender/${lesson.id}`}
                        className="flex items-center gap-3 rounded-3xl border border-hairline bg-surface p-4"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-medium leading-snug text-ink">{lesson.title}</p>
                          <p className="mt-0.5 truncate text-[13px] text-ash">
                            {lesson.subtitle} · {lesson.minutes} min
                          </p>
                        </div>
                        <ProgressRing fraction={fraction} size={38} />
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
