import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { glossary } from '../content/glossary'

interface GlossarySheetApi {
  open: (id: string) => void
}

const Ctx = createContext<GlossarySheetApi | null>(null)

export function useGlossarySheet(): GlossarySheetApi {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useGlossarySheet fora do GlossarySheetProvider')
  return ctx
}

export function GlossarySheetProvider({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const open = useCallback((id: string) => setOpenId(id), [])
  const api = useMemo(() => ({ open }), [open])
  const entry = openId ? glossary.find((g) => g.id === openId) : undefined

  return (
    <Ctx.Provider value={api}>
      {children}
      {entry && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink-band/50"
          onClick={() => setOpenId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={entry.term}
            className="max-h-[70vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface p-6 pb-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-silver" aria-hidden />
            <p className="text-xs font-bold uppercase tracking-wide text-ash">Glossário</p>
            <h2 className="font-display text-2xl text-ink">
              {entry.term}
              {entry.full && <span className="ml-2 text-base text-ash">({entry.full})</span>}
            </h2>
            <p className="mt-2 text-[17px] leading-relaxed text-ink">{entry.short}</p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <Link
                to="/glossario"
                onClick={() => setOpenId(null)}
                className="text-sm font-medium text-stone underline underline-offset-4"
              >
                Ver glossário completo
              </Link>
              {entry.lessonId && (
                <Link
                  to={`/aprender/${entry.lessonId}`}
                  onClick={() => setOpenId(null)}
                  className="rounded-full bg-stone px-4 py-2 text-sm font-semibold text-on-stone"
                >
                  Saiba mais
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  )
}
