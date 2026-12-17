import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import FloatingContact from './FloatingContact'
import { HomeLaunchOffers } from './LaunchCountdown'
import { PRODUCTS, productPath } from '../data/products/catalog'
import FREE_BILLING_PAGES from '../data/freeBillingPages.json'

const OFFER_PAGES = new Set([
  ...PRODUCTS.map(product => productPath(product.slug)),
  ...FREE_BILLING_PAGES.map(page => `/${page.slug}`),
  '/pricing',
])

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
  return (
    <div className="site-layout">
      {OFFER_PAGES.has(currentPath) && <HomeLaunchOffers key={currentPath} />}
      <ScrollOnNavigate />
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <FloatingContact />
      <Footer />
    </div>
  )
}
