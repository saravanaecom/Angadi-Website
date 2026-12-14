import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DOWNLOAD_LINK } from '../data/site'
import { trackEvent } from '../lib/analytics'

export default function DownloadLink({ children, className }) {
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  function download(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    trackEvent('angadi_download_click', { file_name: 'Angadi.exe', page_path: window.location.pathname })
    try {
      // The CDN serves the latest Windows bootstrapper as a browser download.
      const link = document.createElement('a')
      link.href = DOWNLOAD_LINK
      link.download = 'Angadi.exe'
      document.body.appendChild(link)
      link.click()
      link.remove()
      trackEvent('angadi_download_started', { file_name: 'Angadi.exe', file_extension: 'exe' })
      navigate('/thank-you', { state: { downloadStarted: true } })
    } catch {
      setError('Download unavailable. Please try again.')
      trackEvent('angadi_download_error', { file_name: 'Angadi.exe' })
    } finally {
      setBusy(false)
    }
  }

  return <>
    <a href={DOWNLOAD_LINK} download="Angadi.exe" className={className} onClick={download} aria-disabled={busy} aria-busy={busy}>
      {busy ? 'Preparing download…' : children}
    </a>
    {error && <span className="download-error" role="alert">{error}</span>}
  </>
}
