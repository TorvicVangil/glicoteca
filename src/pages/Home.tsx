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
import { lessons } from '../content/lessons'
import { quizzes } from '../content/quizzes'

export function Home() {
  const { progress } = useProgress()
  const lessonsDone = lessons.filter((l) => progress.lessons[l.id]?.completedAt).length
  const quizzesDone = quizzes.filter((q) => progress.quizzes[q.id]).length
  const nextLesson = lessons.find((l) => !progress.lessons[l.id]?.completedAt)

  return (
    <main className="mx-auto max-w-lg px-4 pb-28 pt-8 lg:max-w-5xl lg:px-8 lg:pb-16 lg:pt-12">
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

      <div className="lg:mt-6 lg:grid lg:grid-cols-[3fr_2fr] lg:gap-4">
      {nextLesson && (
        <Link
          to={`/aprender/${nextLesson.id}`}
          className="mt-5 flex items-center gap-4 rounded-3xl bg-stone p-4 text-on-stone lg:mt-0 lg:p-5"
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
          <span aria-hidden className="text-2xl">→</span>
        </Link>
      )}

      <div className="mt-4 flex items-center gap-4 rounded-3xl border border-hairline bg-surface p-4 lg:mt-0 lg:p-5">
        <ProgressRing fraction={lessons.length ? lessonsDone / lessons.length : 0} size={52} />
        <p className="text-sm leading-snug text-stone">
          <strong className="text-ink">{lessonsDone}</strong> de {lessons.length} lições ·{' '}
          <strong className="text-ink">{quizzesDone}</strong> de {quizzes.length} quizzes
        </p>
      </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:mt-8 lg:grid-cols-4 lg:gap-4">
        <HomeCard to="/simulador" title="Simular" text="Curvas para mexer" illo={<IlloSim size={72} />} />
        <HomeCard to="/quiz" title="Quiz" text="E se fosse com você?" illo={<IlloQuiz size={72} />} />
        <HomeCard to="/treino" title="Treino" text="Pratique a conta" illo={<IlloTreino size={72} />} />
        <HomeCard to="/alimentos" title="Alimentos" text="Quanto carbo tem?" illo={<IlloAlimentos size={72} />} />
        <HomeCard to="/caderneta" title="Caderneta" text="Meus números" illo={<IlloCaderneta size={72} />} />
        <HomeCard to="/acompanhante" title="Quem convive" text="Para família e amigos" illo={<IlloAcompanhante size={72} />} />
        <HomeCard to="/glossario" title="Glossário" text="Siglas sem mistério" illo={<IlloGlossario size={72} />} />
        <Link
          to="/emergencia"
          className="flex flex-col items-center rounded-3xl border-2 border-error/50 bg-error/5 p-4 text-center lg:p-5"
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
      className="flex flex-col items-center rounded-3xl border border-hairline bg-surface p-4 text-center transition-colors lg:p-5 lg:hover:bg-canvas"
    >
      {illo}
      <p className="mt-2 font-display text-xl font-light text-ink">{title}</p>
      <p className="mt-0.5 text-[13px] leading-snug text-ash">{text}</p>
    </Link>
  )
}
