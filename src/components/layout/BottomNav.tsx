import { NavLink } from 'react-router'
import { navItems, SosIcon } from './navItems'

export function BottomNav() {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-canvas/95 backdrop-blur lg:hidden print:hidden"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-between px-2 pb-[env(safe-area-inset-bottom)]">
        {navItems.map(({ to, label, icon: Icon, ...rest }) => (
          <NavLink
            key={to}
            to={to}
            end={'end' in rest}
            className={({ isActive }) =>
              `flex min-w-14 flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium ${
                isActive ? 'text-ink' : 'text-ash'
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
            `flex min-w-14 flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold ${
              isActive ? 'text-error' : 'text-error/80'
            }`
          }
        >
          <SosIcon />
          SOS
        </NavLink>
      </div>
    </nav>
  )
}
