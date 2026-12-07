import { Link } from 'react-router'
import { IlloQuiz } from '../../components/illustrations/Illustrations'
import { PageShell } from '../../components/layout/PageShell'
import { quizzes } from '../../content/quizzes'
import { useProgress } from '../../lib/progress'

export function QuizIndex() {
  const { progress } = useProgress()
  return (
    <PageShell
      eyebrow="Quiz"
      title="Cenários reais"
      lead="Situações do dia a dia com resposta explicada — inclusive por que as alternativas erradas parecem certas."
      width="wide"
    >
      <div className="mb-4 flex justify-center">
        <IlloQuiz size={110} />
      </div>
      <ul className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
        {quizzes.map((quiz) => {
          const entry = progress.quizzes[quiz.id]
          return (
            <li key={quiz.id}>
              <Link
                to={`/quiz/${quiz.id}`}
                className="flex h-full items-center gap-3 rounded-3xl border border-hairline bg-surface p-5 transition-[border-color,box-shadow,transform] active:scale-[0.99] lg:hover:border-silver lg:hover:shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-display text-xl font-light text-ink">{quiz.title}</p>
                  <p className="mt-1 text-[13px] leading-snug text-ash">{quiz.description}</p>
                </div>
                {entry && (
                  <span className="shrink-0 rounded-full bg-sage-pale/60 px-3 py-1 text-xs font-bold text-forest dark:text-ink">
                    {entry.bestScore}/{entry.totalQuestions}
                  </span>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </PageShell>
  )
}
