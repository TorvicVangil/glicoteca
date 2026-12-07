import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { loadProgress, saveProgress } from './storage'
import type { NotebookState, ProgressState } from './types'

interface ProgressApi {
  progress: ProgressState
  toggleSection: (lessonId: string, sectionId: string, totalSections: number) => void
  completeLesson: (lessonId: string, sectionIds: string[]) => void
  recordQuiz: (quizId: string, score: number, totalQuestions: number) => void
  acceptDisclaimer: () => void
  saveNotebook: (notebook: NotebookState) => void
  recordTrainer: (correct: boolean) => void
}

const ProgressContext = createContext<ProgressApi | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())

  const update = useCallback((fn: (prev: ProgressState) => ProgressState) => {
    setProgress((prev) => {
      const next = fn(prev)
      saveProgress(next)
      return next
    })
  }, [])

  const toggleSection = useCallback(
    (lessonId: string, sectionId: string, totalSections: number) => {
      update((prev) => {
        const entry = prev.lessons[lessonId] ?? { completedSections: [] }
        const has = entry.completedSections.includes(sectionId)
        const completedSections = has
          ? entry.completedSections.filter((s) => s !== sectionId)
          : [...entry.completedSections, sectionId]
        const completedAt =
          completedSections.length >= totalSections
            ? (entry.completedAt ?? new Date().toISOString())
            : undefined
        return {
          ...prev,
          lessons: { ...prev.lessons, [lessonId]: { completedSections, completedAt } },
        }
      })
    },
    [update],
  )

  const completeLesson = useCallback(
    (lessonId: string, sectionIds: string[]) => {
      update((prev) => ({
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            completedSections: sectionIds,
            completedAt: prev.lessons[lessonId]?.completedAt ?? new Date().toISOString(),
          },
        },
      }))
    },
    [update],
  )

  const recordQuiz = useCallback(
    (quizId: string, score: number, totalQuestions: number) => {
      update((prev) => {
        const entry = prev.quizzes[quizId]
        return {
          ...prev,
          quizzes: {
            ...prev.quizzes,
            [quizId]: {
              bestScore: Math.max(entry?.bestScore ?? 0, score),
              totalQuestions,
              attempts: (entry?.attempts ?? 0) + 1,
              lastAt: new Date().toISOString(),
            },
          },
        }
      })
    },
    [update],
  )

  const acceptDisclaimer = useCallback(() => {
    update((prev) => ({
      ...prev,
      settings: { ...prev.settings, disclaimerAcceptedAt: new Date().toISOString() },
    }))
  }, [update])

  const saveNotebook = useCallback(
    (notebook: NotebookState) => {
      update((prev) => ({
        ...prev,
        notebook: { ...notebook, updatedAt: new Date().toISOString() },
      }))
    },
    [update],
  )

  const recordTrainer = useCallback(
    (correct: boolean) => {
      update((prev) => {
        const t = prev.trainer ?? { streak: 0, bestStreak: 0, answered: 0, correct: 0 }
        const streak = correct ? t.streak + 1 : 0
        return {
          ...prev,
          trainer: {
            streak,
            bestStreak: Math.max(t.bestStreak, streak),
            answered: t.answered + 1,
            correct: t.correct + (correct ? 1 : 0),
          },
        }
      })
    },
    [update],
  )

  const api = useMemo(
    () => ({
      progress,
      toggleSection,
      completeLesson,
      recordQuiz,
      acceptDisclaimer,
      saveNotebook,
      recordTrainer,
    }),
    [progress, toggleSection, completeLesson, recordQuiz, acceptDisclaimer, saveNotebook, recordTrainer],
  )

  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressApi {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress fora do ProgressProvider')
  return ctx
}
