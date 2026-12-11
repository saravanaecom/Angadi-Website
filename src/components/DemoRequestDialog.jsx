import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import EnquiryForm from './EnquiryForm'
import '../styles/demo-dialog.css'

export default function DemoRequestDialog({ onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const opener = document.activeElement
    const overflow = document.body.style.overflow
    dialog.current.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      opener?.focus()
    }
  }, [])
  return createPortal(
    <dialog ref={dialog} className="demo-dialog" aria-labelledby="demo-request-title" onCancel={onClose} onClose={onClose}>
      <header className="demo-dialog__header">
        <h2 id="demo-request-title">Demo Request</h2>
        <button type="button" aria-label="Close demo request" onClick={onClose}><X size={22} /></button>
      </header>
      <EnquiryForm demo />
    </dialog>, document.body,
  )
}
