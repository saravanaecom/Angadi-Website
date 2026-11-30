import { useCallback, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import FloatingContact from './FloatingContact'
import LaunchCountdown, { HomeCelebration, HomeLaunchOffers } from './LaunchCountdown'

// Set to true when the launch preview should be shown again.
const LAUNCH_PREVIEW_ENABLED = false

// On every page change: jump to the #section if the link has one, otherwise to the top
function ScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function Layout() {
  const { pathname } = useLocation()
  const [launchActive, setLaunchActive] = useState(false)
  const [launchVisible, setLaunchVisible] = useState(false)
  const initialPath = useRef(pathname)
  const launchCompleted = useRef(false)
  useEffect(() => {
    if (LAUNCH_PREVIEW_ENABLED && initialPath.current === '/') {
      setLaunchActive(true)
      setLaunchVisible(true)
    }
  }, [])
  const finishLaunch = useCallback(() => {
    launchCompleted.current = true
    setLaunchActive(false)
    setLaunchVisible(false)
  }, [])
  useEffect(() => {
    if (!launchActive) {
      if (launchCompleted.current) document.getElementById('main')?.focus({ preventScroll: true })
      return
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [launchActive])
  return (
    <>
      {launchVisible && <LaunchCountdown onReveal={finishLaunch} />}
      {launchCompleted.current && !launchActive && pathname === '/' && <><HomeLaunchOffers /><HomeCelebration /></>}
      <div inert={launchActive} aria-hidden={launchActive || undefined}>
      <ScrollOnNavigate />
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <FloatingContact />
      </div>
    </>
  )
}
