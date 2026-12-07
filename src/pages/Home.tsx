import { Link } from 'react-router'
import {
  IlloAcompanhante,
  IlloAlimentos,
  IlloCaderneta,
  IlloGlossario,
  IlloHero,
  IlloQuiz,
  IlloSim,
  IlloSos,
  IlloTreino,
  ModuleIllo,
} from '../components/illustrations/Illustrations'
import { ProgressRing } from '../components/ProgressRing'
import { useProgress } from '../lib/progress'
import { lessons, lessonsByModule, modules } from '../content/lessons'
import { quizzes } from '../content/quizzes'

export function Home() {
  const { progress } = useProgress()
  const lessonsDone = lessons.filter((l) => progress.lessons[l.id]?.completedAt).length
  const quizzesDone = quizzes.filter((q) => progress.quizzes[q.id]).length
  const nextLesson = lessons.find((l) => !progress.lessons[l.id]?.completedAt)

  return (
    <main className="mx-auto max-w-lg px-4 pb-28 pt-8 lg:max-w-5xl lg:px-8 lg:pb-16 lg:pt-12">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
        <div>
          <div className="flex items-center gap-4 lg:gap-6">
            <IlloHero size={104} />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-ash">Glicoteca</p>
              <h1 className="font-display text-[32px] font-light leading-[1.08] text-ink lg:text-[44px]">
                Entenda o seu diabetes
              </h1>
            </div>
          </div>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-stone">
            Lições curtinhas, curvas para brincar e cenários do dia a dia — para qualquer idade.
          </p>

          {nextLesson && (
            <Link
              to={`/aprender/${nextLesson.id}`}
              className="group mt-5 flex items-center gap-4 rounded-3xl bg-stone p-4 text-on-stone transition-[box-shadow,transform] active:scale-[0.99] lg:p-5 lg:hover:shadow-md"
            >
              <ModuleIllo module={nextLesson.module} size={64} />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-[0.08em] opacity-70">
                  {lessonsDone === 0 ? 'Comece por aqui' : 'Continue de onde parou'}
                </p>
                <p className="mt-0.5 font-display text-lg font-light leading-snug">
                  {nextLesson.title}
                </p>
              </div>
              <span
                aria-hidden
                className="text-2xl transition-transform lg:group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          )}

          <div className="mt-4 flex items-center gap-4 rounded-3xl border border-hairline bg-surface p-4 lg:hidden">
            <ProgressRing fraction={lessons.length ? lessonsDone / lessons.length : 0} size={52} />
            <p className="text-sm leading-snug text-stone">
              <strong className="text-ink">{lessonsDone}</strong> de {lessons.length} lições ·{' '}
              <strong className="text-ink">{quizzesDone}</strong> de {quizzes.length} quizzes
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
            <HomeCard to="/simulador" title="Simular" text="Curvas para mexer" illo={<IlloSim size={72} />} />
            <HomeCard to="/quiz" title="Quiz" text="E se fosse com você?" illo={<IlloQuiz size={72} />} />
            <HomeCard to="/treino" title="Treino" text="Pratique a conta" illo={<IlloTreino size={72} />} />
            <HomeCard to="/alimentos" title="Alimentos" text="Quanto carbo tem?" illo={<IlloAlimentos size={72} />} />
            <HomeCard to="/caderneta" title="Caderneta" text="Meus números" illo={<IlloCaderneta size={72} />} />
            <HomeCard to="/acompanhante" title="Quem convive" text="Para família e amigos" illo={<IlloAcompanhante size={72} />} />
            <Link
              to="/glossario"
              className="flex flex-col items-center rounded-3xl border border-hairline bg-surface p-4 text-center transition-[border-color,background-color,box-shadow] lg:col-span-3 lg:flex-row lg:justify-center lg:gap-4 lg:py-4 lg:text-left lg:hover:border-silver lg:hover:shadow-sm"
            >
              <IlloGlossario size={72} />
              <div>
                <p className="mt-2 font-display text-xl font-light text-ink lg:mt-0">Glossário</p>
                <p className="mt-0.5 text-[13px] leading-snug text-ash">Siglas sem mistério</p>
              </div>
            </Link>
            <Link
              to="/emergencia"
              className="flex flex-col items-center rounded-3xl border-2 border-error/50 bg-error/5 p-4 text-center lg:hidden"
            >
              <IlloSos size={72} />
              <p className="mt-2 font-display text-xl font-light text-error">SOS</p>
              <p className="mt-0.5 text-[13px] leading-snug text-stone">Hipo? Comece aqui</p>
            </Link>
          </div>

          <p className="mt-8 text-[13px] leading-relaxed text-ash">
            Material educativo: regras e metas reais das diretrizes, exemplos com personagens
            fictícios. Não substitui orientação médica — sua dose é definida com sua equipe de
            saúde.
          </p>
        </div>

        {/* Painel lateral — só desktop; o mobile já tem tudo acima. */}
        <aside className="hidden lg:flex lg:flex-col lg:gap-4">
          <section className="rounded-3xl border border-hairline bg-surface p-5">
            <div className="flex items-center gap-4">
              <ProgressRing
                fraction={lessons.length ? lessonsDone / lessons.length : 0}
                size={56}
              />
              <div className="text-sm leading-snug text-stone">
                <p>
                  <strong className="text-ink">{lessonsDone}</strong> de {lessons.length} lições
                </p>
                <p>
                  <strong className="text-ink">{quizzesDone}</strong> de {quizzes.length} quizzes
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-hairline bg-surface p-5">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-ash">Capítulos</p>
            <ul className="mt-3 space-y-1">
              {modules.map((mod) => {
                const items = lessonsByModule(mod.id)
                if (items.length === 0) return null
                const done = items.filter((l) => progress.lessons[l.id]?.completedAt).length
                return (
                  <li key={mod.id}>
                    <Link
                      to={`/aprender#mod-${mod.id}`}
                      className="flex items-center gap-2 rounded-xl px-2 py-1.5 transition-colors hover:bg-canvas"
                    >
                      <span className="min-w-0 flex-1 truncate text-[14px] font-medium text-ink">
                        {mod.title}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          done === items.length
                            ? 'bg-sage-pale/70 text-forest dark:text-ink'
                            : 'bg-canvas text-ash'
                        }`}
                      >
                        {done}/{items.length}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>

          <Link
            to="/emergencia"
            className="flex items-center gap-4 rounded-3xl border-2 border-error/50 bg-error/5 p-4 transition-[background-color,transform] hover:bg-error/10 active:scale-[0.99]"
          >
            <IlloSos size={56} />
            <div>
              <p className="font-display text-xl font-light text-error">SOS</p>
              <p className="text-[13px] leading-snug text-stone">Hipo? Comece aqui</p>
            </div>
          </Link>
        </aside>
      </div>
    </main>
  )
}

function HomeCard({
  to,
  title,
  text,
  illo,
}: {
  to: string
  title: string
  text: string
  illo: React.ReactNode
}) {
  return (
    <Link
      to={to}
      className="flex flex-col items-center rounded-3xl border border-hairline bg-surface p-4 text-center transition-[border-color,background-color,box-shadow,transform] active:scale-[0.98] lg:p-5 lg:hover:border-silver lg:hover:shadow-sm"
    >
      {illo}
      <p className="mt-2 font-display text-xl font-light text-ink">{title}</p>
      <p className="mt-0.5 text-[13px] leading-snug text-ash">{text}</p>
    </Link>
  )
}
