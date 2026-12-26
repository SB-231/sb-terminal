import { useCallback, useState } from 'react'

import DashboardLayout from './layouts/DashboardLayout'
import Overview from './pages/Overview'
import TerminalIntro from './components/intro/TerminalIntro'

function App() {

  const [showIntro, setShowIntro] = useState(true)

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false)
  }, [])

  return (
    <>

      {/* Terminal Introduction */}

      {showIntro && (

        <TerminalIntro
          onComplete={handleIntroComplete}
        />

      )}

      {/* Main Dashboard */}

      <div
        inert={showIntro}
        className={showIntro ? 'h-screen overflow-hidden' : ''}
      >

        <DashboardLayout>

          {(onNavigate) => (
            <Overview onNavigate={onNavigate} />
          )}

        </DashboardLayout>

      </div>

    </>
  )
}

export default App