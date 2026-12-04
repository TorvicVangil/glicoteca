import { emptyProgress, type ProgressState } from './types'

const KEY = 'glicoteca:v1'

/** Fallback em memória para navegação anônima / storage bloqueado. */
let memory: ProgressState | null = null

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as ProgressState
      if (parsed && parsed.version === 1) return parsed
    }
  } catch {
    if (memory) return memory
  }
  return memory ?? emptyProgress()
}

export function saveProgress(state: ProgressState): void {
  memory = state
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // sem storage: segue só em memória
  }
}
