import { useEffect, useRef, useState } from 'react'

import './TerminalIntro.css'

interface TerminalIntroProps {
  onComplete: () => void
}

const loadingMessages = [
  'Establishing session',
  'Loading professional experience',
  'Loading academic records',
  'Mapping technical expertise',
  'Loading certifications',
  'Preparing interactive visualizations',
]

const welcomeMessage =
  'Welcome to my interactive analytics dashboard. Explore my professional journey, academic background, technical expertise and interests in financial markets.'

function TerminalIntro({
  onComplete,
}: TerminalIntroProps) {

  const [visibleLines, setVisibleLines] = useState(0)

  const [progress, setProgress] = useState(0)

  const [showProfile, setShowProfile] = useState(false)

  const [typedText, setTypedText] = useState('')

  const [countdown, setCountdown] = useState(5)

  const [showCountdown, setShowCountdown] = useState(false)

  const [isExiting, setIsExiting] = useState(false)

  const [currentTime, setCurrentTime] = useState(
    new Date()
  )

  const contentRef = useRef<HTMLDivElement>(null)

  // ====================================================
  // CHICAGO CLOCK
  // ====================================================

  useEffect(() => {

    const clock = window.setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => window.clearInterval(clock)

  }, [])

  const chicagoTime = currentTime.toLocaleTimeString(
    'en-US',
    {
      timeZone: 'America/Chicago',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }
  )

  const chicagoDate = currentTime.toLocaleDateString(
    'en-US',
    {
      timeZone: 'America/Chicago',
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    }
  )

  // ====================================================
  // INITIALIZATION SEQUENCE
  // ====================================================

  useEffect(() => {

    const timers: number[] = []

    const schedule = (
      callback: () => void,
      delay: number
    ) => {
      timers.push(window.setTimeout(callback, delay))
    }

    // Loading Messages

    loadingMessages.forEach((_, index) => {

      schedule(() => {

        setVisibleLines(index + 1)

      }, 400 + index * 450)

    })

    // Progress Bar

    const progressTimer = window.setInterval(() => {

      setProgress((previous) =>
        Math.min(previous + 1, 100)
      )

    }, 30)

    schedule(() => {
      window.clearInterval(progressTimer)
      setProgress(100)
    }, 3000)

    // Profile Reveal

    schedule(() => {
      setShowProfile(true)
    }, 3200)

    // Welcome Message

    const typingDuration = 2000

    welcomeMessage.split('').forEach((_, index) => {

      schedule(() => {

        setTypedText(
          welcomeMessage.slice(0, index + 1)
        )

      }, 4000 + index * (typingDuration / welcomeMessage.length))

    })

    // Countdown

    schedule(() => {
      setShowCountdown(true)
    }, 6000)

    for (let i = 1; i <= 5; i++) {

      schedule(() => {
        setCountdown(5 - i)
      }, 6000 + i * 1000)

    }

    // Launch Dashboard

    schedule(() => {
      setIsExiting(true)
    }, 11000)

    return () => {

      timers.forEach((timer) =>
        window.clearTimeout(timer)
      )

      window.clearInterval(progressTimer)

    }

  }, [])

  // ====================================================
  // DASHBOARD TRANSITION
  // ====================================================

  useEffect(() => {

    if (!isExiting) return

    const timer = window.setTimeout(() => {
      onComplete()
    }, 600)

    return () => window.clearTimeout(timer)

  }, [isExiting, onComplete])

  // ====================================================
  // KEYBOARD NAVIGATION
  // ====================================================

  useEffect(() => {

    function handleKeyDown(event: KeyboardEvent) {

      if (
        event.key === 'Enter' ||
        event.key === 'Escape'
      ) {
        setIsExiting(true)
      }

    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }

  }, [])

  // ====================================================
  // KEEP LATEST TERMINAL OUTPUT VISIBLE
  // ====================================================

  useEffect(() => {

    const container = contentRef.current

    if (container) {
      container.scrollTop = container.scrollHeight
    }

  }, [visibleLines, showProfile, typedText, showCountdown])

  return (
    <div
      className={`terminal-screen ${
        isExiting ? 'terminal-exit' : ''
      }`}
      onClick={() => setIsExiting(true)}
    >

      {/* ========================================== */}
      {/* TERMINAL HEADER                           */}
      {/* ========================================== */}

      <header className="terminal-topbar">

        <div className="terminal-brand">
          SB TERMINAL
        </div>

        <div className="terminal-header-title">
          PERSONAL ANALYTICS WORKSTATION
        </div>

        <div className="terminal-clock">

          <span>{chicagoDate}</span>

          <span>{chicagoTime} CT</span>

        </div>

      </header>

      {/* ========================================== */}
      {/* TERMINAL CONTENT                          */}
      {/* ========================================== */}

      <div
        ref={contentRef}
        className="terminal-content"
      >

        <div className="terminal-window">

          {/* System Information */}

          <div className="terminal-system-title">
            SHUBHAM BHATIA
          </div>

          <div className="terminal-system-subtitle">
            ANALYTICS TERMINAL v1.0
          </div>

          <div className="terminal-divider" />

          {/* Initialization */}

          <div className="terminal-command">

            <span className="terminal-prompt">
              SB &gt;
            </span>

            initialize portfolio

          </div>

          {/* Loading Messages */}

          <div className="terminal-loading">

            {loadingMessages
              .slice(0, visibleLines)
              .map((message) => (

                <div
                  key={message}
                  className="terminal-loading-line"
                >

                  <span>
                    &gt; {message}...
                  </span>

                  <span className="terminal-success">
                    [ OK ]
                  </span>

                </div>

              ))}

          </div>

          {/* Progress Bar */}

          <div className="terminal-progress-container">

            <div
              className="terminal-progress-track"
              role="progressbar"
              aria-label="Portfolio initialization"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >

              <div
                className="terminal-progress-fill"
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

            <span className="terminal-percentage">
              {progress}%
            </span>

          </div>

          {progress === 100 && (

            <div className="terminal-complete">
              &gt; Initialization complete.
            </div>

          )}

          {/* ====================================== */}
          {/* PROFILE REVEAL                        */}
          {/* ====================================== */}

          {showProfile && (

            <div className="terminal-profile-section">

              <div className="terminal-divider" />

              <div className="terminal-command">

                <span className="terminal-prompt">
                  SB &gt;
                </span>

                whoami

              </div>

              <div className="terminal-profile">

                {/* Photograph */}

                <div className="terminal-photo-frame">

                  <img
                    src={`${import.meta.env.BASE_URL}images/profile.png`}
                    alt="Shubham Bhatia"
                    className="terminal-photo"
                  />

                </div>

                {/* Profile Information */}

                <div className="terminal-profile-info">

                  <h1>SHUBHAM BHATIA</h1>

                  <p className="terminal-role">
                    Data Analyst | Software Engineer
                  </p>

                  <p className="terminal-degree">
                    MS Computer Science @ DePaul University
                  </p>

                  <div className="terminal-profile-grid">

                    <span className="terminal-label">
                      LOCATION
                    </span>

                    <span>
                      Chicago, Illinois
                    </span>

                    <span className="terminal-label">
                      EXPERIENCE
                    </span>

                    <span>
                      2+ Years
                    </span>

                    <span className="terminal-label">
                      GRADUATION
                    </span>

                    <span>
                      June 2027
                    </span>

                    <span className="terminal-label">
                      STATUS
                    </span>

                    <span className="terminal-success">
                      Open to Full-Time Opportunities
                    </span>

                  </div>

                </div>

              </div>

              {/* Welcome Message */}

              {typedText && (

                <div className="terminal-welcome">

                  <span>{typedText}</span>

                  <span
                    className="terminal-cursor"
                    aria-hidden="true"
                  />

                </div>

              )}

              {/* Countdown */}

              {showCountdown && (

                <div className="terminal-countdown-section">

                  <div className="terminal-divider" />

                  <div className="terminal-command">

                    <span className="terminal-prompt">
                      SB &gt;
                    </span>

                    launch dashboard

                  </div>

                  <div className="terminal-countdown">

                    {countdown > 0 ? (

                      <>
                        Redirecting to dashboard in{' '}

                        <span className="terminal-countdown-value">
                          {countdown}
                        </span>

                        {' '}

                        {countdown === 1
                          ? 'second'
                          : 'seconds'}...
                      </>

                    ) : (

                      'Launching dashboard...'

                    )}

                  </div>

                </div>

              )}

            </div>

          )}

        </div>

      </div>

      {/* ========================================== */}
      {/* TERMINAL FOOTER                           */}
      {/* ========================================== */}

      <footer className="terminal-footer">

        <div className="terminal-footer-status">

          <span className="terminal-status-dot" />

          SESSION ACTIVE

        </div>

        <div className="terminal-skip-hint">
          PRESS ENTER OR CLICK ANYWHERE TO SKIP
        </div>

        <div className="terminal-version">
          SB ANALYTICS // V1.0
        </div>

      </footer>

    </div>
  )
}

export default TerminalIntro