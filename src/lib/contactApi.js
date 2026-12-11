const MAIL_ENDPOINT = 'https://key.kassapos.in/api/Mail/KassaposMail'

export function enquiryUrl(form, endpoint = MAIL_ENDPOINT) {
  const url = new URL(endpoint)
  url.search = new URLSearchParams({
    Name: form.name.trim(),
    Email: '',
    CompanyName: form.business.trim(),
    MobileNo: form.phone.trim(),
    Subject: [form.demo ? 'Angadi Website Demo Request' : 'Angadi Website Enquiry', form.type.trim()].filter(Boolean).join(' - '),
    Msg: form.message.trim(),
  }).toString()
  return url
}

// Called only after HTTP success. This legacy endpoint can acknowledge mail with
// an empty body or a provider-specific sentence, not a standard success envelope.
export function mailAccepted(body) {
  if (body === false) return false
  if (body === true || body == null) return true
  if (typeof body === 'string') {
    const value = body.trim()
    if (/<\/?[a-z][^>]*>/i.test(value)) return false
    return !/\b(false|fail(?:ed|ure)?|error|exception|invalid|unsuccessful|unable|cannot)\b|\bnot\s+(?:sent|send|success(?:ful)?|delivered)\b/i.test(value)
  }
  if (typeof body !== 'object') return false
  if (body.success === false || body.Success === false || body.status === false || body.Status === false) return false
  if (body.error || body.Error || body.errors || body.Errors) return false
  const fields = ['success', 'Success', 'status', 'Status', 'message', 'Message']
    .filter(key => key in body)
  return fields.length > 0 && fields.every(key => mailAccepted(body[key]))
}

export async function sendEnquiry(form, { endpoint = MAIL_ENDPOINT, timeoutMs = 20000 } = {}) {
  if (!form.name.trim() || !form.business.trim() || !/^\d{10}$/.test(form.phone.trim())) {
    throw new Error('Enter your name, business name and a 10 digit mobile number.')
  }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(enquiryUrl(form, endpoint), {
      method: 'GET', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
      signal: controller.signal,
    })
    if (!response.ok) throw new Error('Mail service rejected the request.')
    if (response.status === 204) return
    const text = await response.text()
    let body = text
    try { body = JSON.parse(text) } catch { /* Provider may return plain text. */ }
    if (!mailAccepted(body)) throw new Error('Mail acknowledgement was not confirmed.')
  } finally {
    clearTimeout(timer)
  }
}
