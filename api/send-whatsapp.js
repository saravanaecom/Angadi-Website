const WINDOW_MS = 15 * 60 * 1000
const MAX_REQUESTS = 5
const attempts = new Map()

function getClientIp(request) {
  const forwarded = request.headers['x-forwarded-for']
  return (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0])?.trim()
    || request.socket?.remoteAddress
    || 'unknown'
}

function isRateLimited(ip) {
  const now = Date.now()
  const recent = (attempts.get(ip) || []).filter((time) => now - time < WINDOW_MS)

  if (recent.length >= MAX_REQUESTS) {
    attempts.set(ip, recent)
    return true
  }

  recent.push(now)
  attempts.set(ip, recent)
  return false
}

function isSameOrigin(request) {
  const origin = request.headers.origin
  const host = request.headers['x-forwarded-host'] || request.headers.host
  if (!origin || !host) return true

  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

function normaliseIndianMobile(value) {
  const digits = String(value || '').replace(/\D/g, '')
  const localNumber = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits
  return /^[6-9]\d{9}$/.test(localNumber) ? `91${localNumber}` : null
}

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store')

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return response.status(405).json({ error: 'Method not allowed.' })
  }

  if (!isSameOrigin(request)) return response.status(403).json({ error: 'Request origin is not allowed.' })
  if (isRateLimited(getClientIp(request))) {
    return response.status(429).json({ error: 'Too many attempts. Please try again in 15 minutes.' })
  }

  let body = request.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return response.status(400).json({ error: 'Invalid request.' })
    }
  }

  const mobile = normaliseIndianMobile(body?.mobile)
  if (!mobile) return response.status(400).json({ error: 'Enter a valid 10-digit Indian mobile number.' })

  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME || 'angadiwelcome'
  const apiVersion = process.env.WHATSAPP_API_VERSION || 'v25.0'

  if (!accessToken || !phoneNumberId) {
    console.error('WhatsApp server environment variables are missing.')
    return response.status(503).json({ error: 'WhatsApp messaging is not configured yet.' })
  }

  try {
    const metaResponse = await fetch(`https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: mobile,
        type: 'template',
        template: {
          name: templateName,
          language: { code: 'en' },
        },
      }),
      signal: AbortSignal.timeout(10_000),
    })

    const metaResult = await metaResponse.json().catch(() => ({}))
    if (!metaResponse.ok) {
      console.error('WhatsApp API rejected the request.', {
        status: metaResponse.status,
        code: metaResult?.error?.code,
        type: metaResult?.error?.type,
      })
      return response.status(502).json({ error: 'WhatsApp could not send the message. Please try again.' })
    }

    return response.status(200).json({ sent: true })
  } catch (error) {
    console.error('WhatsApp API request failed.', error?.name || 'Unknown error')
    return response.status(502).json({ error: 'WhatsApp is temporarily unavailable. Please try again.' })
  }
}
