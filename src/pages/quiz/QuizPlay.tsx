import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { PageShell } from '../../components/layout/PageShell'
import { lessonById } from '../../content/lessons'
import { quizById } from '../../content/quizzes'
import { useProgress } from '../../lib/progress'

export function QuizPlay() {
  const { quizId } = useParams()
  const quiz = quizId ? quizById(quizId) : undefined
  const { recordQuiz } = useProgress()
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [missedLessons, setMissedLessons] = useState<string[]>([])
  const [finished, setFinished] = useState(false)

  if (!quiz) return <Navigate to="/quiz" replace />

  const question = quiz.questions[idx]

  const advance = () => {
    const wasCorrect = picked !== null && question.options[picked].correct
    const nextScore = wasCorrect ? score + 1 : score
    if (!wasCorrect && question.lessonId && !missedLessons.includes(question.lessonId)) {
      setMissedLessons([...missedLessons, question.lessonId])
    }
    setScore(nextScore)
    setPicked(null)
    if (idx + 1 >= quiz.questions.length) {
      recordQuiz(quiz.id, nextScore, quiz.questions.length)
      setFinished(true)
    } else {
      setIdx(idx + 1)
    }
  }

  if (finished) {
    const perfect = score === quiz.questions.length
    return (
      <PageShell
        eyebrow="Quiz"
        title={perfect ? 'Gabaritou.' : `${score} de ${quiz.questions.length}`}
        lead={
          perfect
            ? 'Esses cenários não te pegam mais.'
            : 'Errar aqui é o lugar certo de errar — cada erro aponta a lição que fecha a lacuna.'
        }
        backTo={{ to: '/quiz', label: 'Quizzes' }}
      >
        <div className="space-y-3">
          {missedLessons.length > 0 && (
            <div className="rounded-2xl border border-hairline bg-surface p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-ash">
                Para revisar
              </p>
              <ul className="mt-2 space-y-2">
                {missedLessons.map((id) => {
                  const lesson = lessonById(id)
                  if (!lesson) return null
                  return (
                    <li key={id}>
                      <Link
                        to={`/aprender/${id}`}
                        className="font-medium text-stone underline underline-offset-4"
                      >
                        {lesson.title}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              setIdx(0)
              setScore(0)
              setPicked(null)
              setMissedLessons([])
              setFinished(false)
            }}
            className="w-full rounded-full bg-primary px-6 py-3 font-semibold text-on-primary"
          >
            Refazer o quiz
          </button>
          <Link
            to="/quiz"
            className="block w-full rounded-full border border-stone px-6 py-3 text-center font-semibold text-stone"
          >
            Outros quizzes
          </Link>
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell
      eyebrow={`${quiz.title} · ${idx + 1} de ${quiz.questions.length}`}
      title={question.prompt}
      backTo={{ to: '/quiz', label: 'Quizzes' }}
    >
      <div className="space-y-4">
        {question.scenario && (
          <div className="rounded-3xl border border-hairline bg-surface p-4 text-[15px] leading-relaxed text-ink">
            {question.scenario}
          </div>
        )}

        <div className="space-y-2">
          {question.options.map((opt, i) => {
            const chosen = picked === i
            const revealed = picked !== null
            return (
              <button
                key={opt.text}
                type="button"
                disabled={revealed}
                onClick={() => setPicked(i)}
                className={`block w-full rounded-2xl border p-4 text-left text-[15px] leading-snug ${
                  revealed && opt.correct
                    ? 'border-olive bg-sage-pale/50 text-ink'
                    : chosen
                      ? 'border-error bg-error/10 text-ink'
                      : 'border-hairline bg-surface text-ink disabled:opacity-60'
                }`}
              >
                {opt.text}
                {revealed && (chosen || opt.correct) && (
                  <span className="mt-2 block text-[14px] text-stone">{opt.explanation}</span>
                )}
              </button>
            )
          })}
        </div>

        {picked !== null && (
          <button
            type="button"
            onClick={advance}
            className="w-full rounded-full bg-primary px-6 py-3 font-semibold text-on-primary"
          >
            {idx + 1 >= quiz.questions.length ? 'Ver resultado' : 'Próxima'}
          </button>
        )}
      </div>
    </PageShell>
  )
}
