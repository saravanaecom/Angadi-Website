import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DOWNLOAD_LINK } from '../data/site'
import { trackEvent } from '../lib/analytics'

export default function DownloadLink({ children, className }) {
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function download(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    trackEvent('angadi_download_click', { file_name: 'Angadi.exe', page_path: window.location.pathname })
    try {
      const response = await fetch(DOWNLOAD_LINK)
      if (!response.ok) throw new Error('Download unavailable')
      const blob = await response.blob()
      // Reject a hosting fallback HTML page instead of saving it as an installer.
      const signature = new Uint8Array(await blob.slice(0, 2).arrayBuffer())
      if (signature[0] !== 0x4d || signature[1] !== 0x5a) throw new Error('Invalid installer')
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'Angadi.exe'
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 60000)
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
