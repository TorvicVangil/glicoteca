import { Outlet, ScrollRestoration } from 'react-router'
import { DisclaimerModal } from './components/DisclaimerBanner'
import { GlossarySheetProvider } from './components/GlossarySheet'
import { BottomNav } from './components/layout/BottomNav'
import { SideNav } from './components/layout/SideNav'
import { ProgressProvider } from './lib/progress'

export function App() {
  return (
    <ProgressProvider>
      <GlossarySheetProvider>
        <ScrollRestoration />
        <SideNav />
        <div className="lg:pl-64 print:pl-0">
          <Outlet />
        </div>
        <BottomNav />
        <DisclaimerModal />
      </GlossarySheetProvider>
    </ProgressProvider>
  )
}
