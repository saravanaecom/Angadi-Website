import { useId, useRef, useState } from 'react'
import { Phone, Send, X } from 'lucide-react'
import { PHONE_LINK } from '../data/site'

function WhatsAppIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z" />
    </svg>
  )
}

function mobileError(value) {
  const digits = value.replace(/\D/g, '')
  const localNumber = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits

  if (!localNumber) return 'Enter your mobile number.'
  if (!/^[6-9]\d{9}$/.test(localNumber)) return 'Enter a valid 10-digit Indian mobile number.'
  return ''
}

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false)
  const [mobile, setMobile] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const inputId = useId()
  const inputRef = useRef(null)

  function togglePanel() {
    setIsOpen((open) => {
      const next = !open
      if (next) window.requestAnimationFrame(() => inputRef.current?.focus())
      return next
    })
    setStatus('idle')
    setMessage('')
  }

  function handleChange(event) {
    const value = event.target.value.replace(/[^\d+\s()-]/g, '').slice(0, 18)
    setMobile(value)
    if (status !== 'sending') {
      setStatus('idle')
      setMessage('')
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const validationMessage = mobileError(mobile)

    if (validationMessage) {
      setStatus('error')
      setMessage(validationMessage)
      inputRef.current?.focus()
      return
    }

    setStatus('sending')
    setMessage('Sending your WhatsApp welcome message…')

    try {
      const response = await fetch('/api/send-whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile }),
      })
      const result = await response.json().catch(() => ({}))

      if (!response.ok) throw new Error(result.error || 'The message could not be sent. Please try again.')

      setStatus('sent')
      setMessage('Welcome message sent successfully.')
    } catch (error) {
      setStatus('error')
      setMessage(error.message || 'The message could not be sent. Please try again.')
    }
  }

  return (
    <div className={`float-contact${isOpen ? ' is-open' : ''}`}>
      <div className="float-contact__panel" id="whatsapp-send-panel" aria-hidden={!isOpen}>
        <div className="float-contact__panel-head">
          <div>
            <span className="float-contact__eyebrow">ANGADI WHATSAPP</span>
            <h2>Get our welcome message</h2>
          </div>
          <button className="float-contact__close" type="button" onClick={togglePanel} aria-label="Close WhatsApp form">
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor={inputId}>Mobile number</label>
          <div className="float-contact__field">
            <span aria-hidden="true">+91</span>
            <input
              ref={inputRef}
              id={inputId}
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="98765 43210"
              value={mobile}
              onChange={handleChange}
              aria-invalid={status === 'error'}
              aria-describedby={`${inputId}-hint ${inputId}-status`}
              disabled={status === 'sending'}
            />
          </div>
          <p className="float-contact__hint" id={`${inputId}-hint`}>Enter your own WhatsApp number.</p>
          <button className="float-contact__send" type="submit" disabled={status === 'sending'}>
            <Send size={18} />
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p
            className={`float-contact__status${status === 'error' ? ' is-error' : ''}${status === 'sent' ? ' is-success' : ''}`}
            id={`${inputId}-status`}
            role="status"
            aria-live="polite"
          >
            {message}
          </p>
        </form>
      </div>

      <div className="float-contact__actions">
        <a href={PHONE_LINK} className="float-contact__btn float-contact__btn--call" aria-label="Call Angadi">
          <Phone size={24} />
        </a>
        <button
          type="button"
          className="float-contact__btn float-contact__btn--wa"
          onClick={togglePanel}
          aria-label={isOpen ? 'Close WhatsApp form' : 'Send a WhatsApp welcome message'}
          aria-expanded={isOpen}
          aria-controls="whatsapp-send-panel"
        >
          <WhatsAppIcon />
        </button>
      </div>
    </div>
  )
}
