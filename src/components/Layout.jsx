import { useCallback, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import FloatingContact from './FloatingContact'
import LaunchCountdown, { HomeCelebration, HomeLaunchOffers } from './LaunchCountdown'
import { PRODUCTS, productPath } from '../data/products/catalog'
import FREE_BILLING_PAGES from '../data/freeBillingPages.json'

const OFFER_PAGES = new Set([
  ...PRODUCTS.map(product => productPath(product.slug)),
  ...FREE_BILLING_PAGES.map(page => `/${page.slug}`),
  '/pricing',
])

// Keep Contact Us available while the other pages show the launch countdown.
const LAUNCH_PREVIEW_ENABLED = true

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
  const currentPath = pathname.replace(/\/+$/, '') || '/'
  const skipLaunch = currentPath === '/contact-us'
  const [launchPending, setLaunchActive] = useState(LAUNCH_PREVIEW_ENABLED)
  const launchActive = launchPending && !skipLaunch
  const [launchVisible, setLaunchVisible] = useState(false)
  const launchCompleted = useRef(false)
  useEffect(() => {
    if (LAUNCH_PREVIEW_ENABLED) {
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
      {launchVisible && !skipLaunch && <LaunchCountdown onReveal={finishLaunch} />}
      {launchActive && !launchVisible && <div role="status">Preparing the Angadi launch countdown…</div>}
      {!launchActive && (OFFER_PAGES.has(currentPath) || (launchCompleted.current && currentPath === '/')) &&
        <div key={currentPath}><HomeLaunchOffers /><HomeCelebration /></div>}
      {!launchActive && <div>
      <ScrollOnNavigate />
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <FloatingContact />
      </div>}
    </>
  )
}
