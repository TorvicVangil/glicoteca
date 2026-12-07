export interface LessonCallout {
  type: 'alerta' | 'dica' | 'exemplo-ficticio'
  title?: string
  body: string
}

export interface LessonTable {
  headers: string[]
  rows: string[][]
}

export interface LessonSection {
  id: string
  title: string
  /** Markdown. Links `[termo](gloss:id)` abrem o glossário. */
  body: string
  callout?: LessonCallout
  table?: LessonTable
}

export interface Lesson {
  id: string
  module: number
  title: string
  subtitle: string
  /** Resumo em uma frase, linguagem para todas as idades. */
  oneLiner: string
  minutes: number
  sections: LessonSection[]
  quizId?: string
}

export interface ModuleInfo {
  id: number
  title: string
  description: string
  /** Classe Tailwind de cor de fundo do selo do módulo (rampa terrosa do design). */
  accentClass: string
}

export interface QuizOption {
  text: string
  correct: boolean
  explanation: string
}

export interface QuizQuestion {
  id: string
  scenario?: string
  prompt: string
  options: QuizOption[]
  /** Lição para revisar ao errar. */
  lessonId?: string
}

export interface Quiz {
  id: string
  title: string
  description: string
  relatedLessons: string[]
  questions: QuizQuestion[]
}

export interface GlossaryEntry {
  id: string
  term: string
  /** Nome por extenso, quando o termo é sigla. */
  full?: string
  short: string
  /** Markdown. */
  long: string
  lessonId?: string
}

/**
 * Caderneta "Meus números": anotações pessoais do usuário, guardadas só no
 * aparelho. O app NUNCA faz contas com esses valores (RDC 657/2022) — eles
 * existem para consulta própria e para mostrar à equipe de saúde.
 */
export interface NotebookState {
  /** Fator de sensibilidade anotado (texto livre, ex.: "45 mg/dL"). */
  fs?: string
  /** Relação I:C (texto livre, ex.: "1:10 · manhã 1:8"). */
  ic?: string
  /** Dose diária total típica (texto livre). */
  ddt?: string
  /** Alvo/faixa combinada com a equipe. */
  alvo?: string
  /** Insulinas em uso. */
  insulinas?: string
  /** Nome para o cartão de emergência. */
  nome?: string
  /** Contato de emergência (nome e telefone). */
  contato?: string
  /** Observações livres. */
  notas?: string
  updatedAt?: string
}

export interface TrainerProgress {
  /** Sequência atual de acertos. */
  streak: number
  /** Melhor sequência. */
  bestStreak: number
  answered: number
  correct: number
}

export interface ProgressState {
  version: 1
  lessons: Record<string, { completedSections: string[]; completedAt?: string }>
  quizzes: Record<string, { bestScore: number; totalQuestions: number; attempts: number; lastAt: string }>
  settings: { disclaimerAcceptedAt?: string }
  notebook?: NotebookState
  trainer?: TrainerProgress
}

export const emptyProgress = (): ProgressState => ({
  version: 1,
  lessons: {},
  quizzes: {},
  settings: {},
})
