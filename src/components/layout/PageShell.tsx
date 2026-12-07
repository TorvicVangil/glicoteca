import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface Props {
  eyebrow?: string
  title: string
  lead?: string
  backTo?: { to: string; label: string }
  /** 'wide' libera o contêiner em desktop para layouts em colunas; 'medium' é meio-termo. */
  width?: 'narrow' | 'medium' | 'wide'
  children: ReactNode
}

const WIDTHS = {
  narrow: 'lg:max-w-2xl',
  medium: 'lg:max-w-4xl',
  wide: 'lg:max-w-5xl',
} as const

export function PageShell({ eyebrow, title, lead, backTo, width = 'narrow', children }: Props) {
  return (
    <main
      className={`mx-auto max-w-lg px-4 pb-28 pt-6 lg:px-8 lg:pb-16 lg:pt-10 ${WIDTHS[width]}`}
    >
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
      <h1 className="font-display text-[34px] font-light leading-[1.1] text-ink lg:text-[40px] lg:text-balance">
        {title}
      </h1>
      {lead && (
        <p className="mt-2 max-w-2xl text-[17px] leading-relaxed text-stone">{lead}</p>
      )}
      <div className="mt-6 lg:mt-8">{children}</div>
    </main>
  )
}
