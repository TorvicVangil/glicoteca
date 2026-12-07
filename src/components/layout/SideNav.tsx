import { Link, NavLink } from 'react-router'
import { ProgressRing } from '../ProgressRing'
import { lessons } from '../../content/lessons'
import { quizzes } from '../../content/quizzes'
import { useProgress } from '../../lib/progress'
import { navItems, SosIcon } from './navItems'

const moreLinks = [
  { to: '/treino', label: 'Treino' },
  { to: '/alimentos', label: 'Alimentos' },
  { to: '/caderneta', label: 'Caderneta' },
  { to: '/glossario', label: 'Glossário' },
  { to: '/acompanhante', label: 'Quem convive' },
  { to: '/cartao', label: 'Cartão de emergência' },
] as const

/** Barra lateral fixa, só a partir de lg:. A BottomNav cobre o mobile. */
export function SideNav() {
  const { progress } = useProgress()
  const lessonsDone = lessons.filter((l) => progress.lessons[l.id]?.completedAt).length
  const quizzesDone = quizzes.filter((q) => progress.quizzes[q.id]).length

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-hairline bg-canvas lg:flex print:hidden"
    >
      <Link to="/" className="px-7 pb-2 pt-8">
        <span className="font-display text-[26px] font-light leading-none text-ink">
          Glicoteca
        </span>
        <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-ash">
          Entenda o seu diabetes
        </span>
      </Link>

      <div className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto px-4 pb-6">
        {navItems.map(({ to, label, icon: Icon, ...rest }) => (
          <NavLink
            key={to}
            to={to}
            end={'end' in rest}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors ${
                isActive
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-stone hover:bg-surface/60 hover:text-ink'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon active={isActive} />
                {label}
              </>
            )}
          </NavLink>
        ))}
        <NavLink
          to="/emergencia"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-full px-4 py-2.5 text-[15px] font-bold ${
              isActive ? 'bg-error/10 text-error' : 'text-error/80 hover:bg-error/5 hover:text-error'
            }`
          }
        >
          <SosIcon />
          SOS
        </NavLink>

        <p className="mt-6 px-4 text-[11px] font-bold uppercase tracking-[0.08em] text-ash">
          Mais
        </p>
        <div className="mt-1 flex flex-col gap-0.5">
          {moreLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-[14px] ${
                  isActive
                    ? 'bg-surface font-semibold text-ink shadow-sm'
                    : 'text-stone hover:bg-surface/60 hover:text-ink'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-hairline bg-surface px-4 py-3">
          <ProgressRing
            fraction={lessons.length ? lessonsDone / lessons.length : 0}
            size={40}
          />
          <p className="text-[12px] leading-snug text-stone">
            <strong className="text-ink">{lessonsDone}</strong> de {lessons.length} lições
            <br />
            <strong className="text-ink">{quizzesDone}</strong> de {quizzes.length} quizzes
          </p>
        </div>
      </div>

      <p className="border-t border-hairline px-7 py-4 text-[11px] leading-relaxed text-ash">
        Regras reais, personagens fictícios. Material educativo — não substitui orientação
        médica.
      </p>
    </nav>
  )
}
