import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { CheckCircle2, Download, ExternalLink } from 'lucide-react'
import Seo from '../components/Seo'
import DownloadLink from '../components/DownloadLink'
import { ANDROID_APP_LINK, LOGIN_LINK } from '../data/site'
import { trackEvent } from '../lib/analytics'
import '../styles/thank-you.css'

export default function ThankYou() {
  const { state } = useLocation()
  const tracked = useRef(false)
  useEffect(() => {
    if (tracked.current) return
    tracked.current = true
    trackEvent('angadi_thank_you_view', { page_path: '/thank-you', download_started: Boolean(state?.downloadStarted) })
  }, [state])
  return <>
    <Seo title="Thank You" description="Thank you for choosing Angadi. Download the Windows app or log in online." path="/thank-you" />
    <Head><meta name="robots" content="noindex, follow" /></Head>
    <section className="thank-you" aria-labelledby="thank-you-title">
      <CheckCircle2 size={42} className="thank-you__icon" aria-hidden="true" />
      <h1 id="thank-you-title">Thank you for choosing Angadi!</h1>
      <p>{state?.downloadStarted ? 'Your Windows download has started. Once it finishes, open Angadi.exe to get started.' : 'Get Angadi for Windows and start billing smarter.'}</p>
      <div className="thank-you__actions">
        <a href={LOGIN_LINK} target="_blank" rel="noopener noreferrer" className="navbar__login">Login online <ExternalLink size={16} aria-hidden="true" /></a>
        <DownloadLink className="btn btn--outline"><Download size={16} aria-hidden="true" />{state?.downloadStarted ? 'Download again' : 'Download for Windows'}</DownloadLink>
      </div>
      <p className="thank-you__links"><a href={ANDROID_APP_LINK} target="_blank" rel="noopener noreferrer">Get the Android app ↗</a><Link to="/contact-us">Need help?</Link></p>
    </section>
  </>
}
