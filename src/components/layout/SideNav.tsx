import { Link, NavLink } from 'react-router'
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
      </div>

      <p className="border-t border-hairline px-7 py-4 text-[11px] leading-relaxed text-ash">
        Material educativo. Não substitui orientação médica.
      </p>
    </nav>
  )
}
