import { useRef, useState } from 'react'
import { Send, CheckCircle2, Loader2 } from 'lucide-react'
import { sendEnquiry } from '../lib/contactApi'
import { whatsappWith } from '../data/site'
import '../styles/contact.css'

const BUSINESS_TYPES = ['Supermarket', 'Grocery / Kirana', 'Retail shop', 'Garments & textiles', 'Footwear', 'Mobile & computer', 'Vegetables & fruits', 'Spa & salon', 'Wholesale / distribution', 'Other']

const EMPTY = { name: '', phone: '', business: '', type: '', message: '' }

export default function EnquiryForm({ demo = false }) {
  const [f, setF] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const sending = useRef(false)
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }))

  const asText = () => [
    'New enquiry from angadi website',
    `Name: ${f.name}`, `Phone: ${f.phone}`, `Business: ${f.business}`,
    f.type && `Type: ${f.type}`, f.message && `Message: ${f.message}`,
  ].filter(Boolean).join('\n')

  const onSubmit = async (e) => {
    e.preventDefault()
    if (e.currentTarget.botcheck.checked) return // spam bot filled the hidden box

    if (sending.current) return
    sending.current = true
    setStatus('sending')
    try {
      await sendEnquiry({ ...f, demo })
      setStatus('sent')
      setF(EMPTY)
    } catch {
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  if (status === 'sent') {
    return (
      <div className="ct-done" role="status">
        <CheckCircle2 size={48} aria-hidden="true" />
        <h3>Thank you! Your message is on its way.</h3>
        <p>Our team will call you back shortly. For anything urgent, call or WhatsApp us.</p>
        <button type="button" className="ct-link" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    )
  }

  return (
    <form className="ct-form" onSubmit={onSubmit}>
      <div className="ct-form__row">
        <label>
          <span>Your Name *</span>
          <input name="name" required autoComplete="name" value={f.name} onChange={set('name')} placeholder="e.g. Kumar" />
        </label>
        <label>
          <span>Phone Number *</span>
          <input name="phone" type="tel" required inputMode="numeric" autoComplete="tel" pattern="[0-9]{10}" maxLength="10" title="Enter a 10 digit mobile number" value={f.phone} onChange={set('phone')} placeholder="10 digit mobile number" />
        </label>
      </div>
      <div className="ct-form__row">
        <label>
          <span>Business Name *</span>
          <input name="business" required autoComplete="organization" value={f.business} onChange={set('business')} placeholder="Your shop or company name" />
        </label>
        <label>
          <span>Business Type</span>
          <select name="type" value={f.type} onChange={set('type')}>
            <option value="">Select one</option>
            {BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" rows="4" value={f.message} onChange={set('message')} placeholder="Tell us how many counters or branches you have, or anything you want to know" />
      </label>
      <input type="checkbox" name="botcheck" className="ct-hp" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      {status === 'error' && (
        <p className="ct-err" role="alert">
          We could not confirm your message was sent. Please try again, <a href={whatsappWith(asText())} target="_blank" rel="noopener noreferrer">send it on WhatsApp</a> or call us.
        </p>
      )}
      <button type="submit" className="ct-submit" disabled={status === 'sending'}>
        {status === 'sending' ? <><Loader2 size={18} className="ct-spin" aria-hidden="true" /> Sending…</> : <>{demo ? 'Send Enquiry' : 'Send Message'} <Send size={18} aria-hidden="true" /></>}
      </button>
      <p className="ct-note">We only use your details to contact you about Angadi.</p>
    </form>
  )
}

