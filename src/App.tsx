import { Outlet, ScrollRestoration } from 'react-router'
import { DisclaimerModal } from './components/DisclaimerBanner'
import { GlossarySheetProvider } from './components/GlossarySheet'
import { BottomNav } from './components/layout/BottomNav'
import { ProgressProvider } from './lib/progress'

export function App() {
  return (
    <ProgressProvider>
      <GlossarySheetProvider>
        <ScrollRestoration />
        <Outlet />
        <BottomNav />
        <DisclaimerModal />
      </GlossarySheetProvider>
    </ProgressProvider>
  )
}
