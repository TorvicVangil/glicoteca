import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface Props {
  eyebrow?: string
  title: string
  lead?: string
  backTo?: { to: string; label: string }
  children: ReactNode
}

export function PageShell({ eyebrow, title, lead, backTo, children }: Props) {
  return (
    <main className="mx-auto max-w-lg px-4 pb-28 pt-6">
      {backTo && (
        <Link
          to={backTo.to}
          className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-stone"
        >
          <span aria-hidden>←</span> {backTo.label}
        </Link>
      )}
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-ash">{eyebrow}</p>
      )}
      <h1 className="font-display text-[34px] font-light leading-[1.1] text-ink">{title}</h1>
      {lead && <p className="mt-2 text-[17px] leading-relaxed text-stone">{lead}</p>}
      <div className="mt-6">{children}</div>
    </main>
  )
}
