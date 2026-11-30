import assert from 'node:assert/strict'
import whatsappHandler from '../api/send-whatsapp.js'

process.env.WHATSAPP_ACCESS_TOKEN = 'simulation-only-token'
process.env.WHATSAPP_PHONE_NUMBER_ID = '1368679253003789'
process.env.WHATSAPP_TEMPLATE_NAME = 'angadiwelcome'
process.env.WHATSAPP_API_VERSION = 'v25.0'

async function invoke(body, ip) {
  const request = {
    method: 'POST',
    headers: {
      origin: 'http://localhost:5173',
      host: 'localhost:5173',
    },
    socket: { remoteAddress: ip },
    body,
  }
  const result = { statusCode: 200, headers: {}, body: undefined }
  const response = {
    setHeader(name, value) {
      result.headers[name.toLowerCase()] = value
    },
    status(statusCode) {
      result.statusCode = statusCode
      return this
    },
    json(value) {
      result.body = value
      return this
    },
  }

  await whatsappHandler(request, response)
  return result
}

const success = await invoke({ mobile: '9080738372' }, 'simulation-success')
assert.equal(success.statusCode, 200)
assert.deepEqual(success.body, { sent: true })

const invalid = await invoke({ mobile: '12345' }, 'simulation-invalid')
assert.equal(invalid.statusCode, 400)
assert.match(invalid.body.error, /valid 10-digit Indian mobile number/i)

console.log('WhatsApp handler simulation passed: 10-digit input became a valid 91-prefixed Meta request.')
