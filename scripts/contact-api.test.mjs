import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { sendEnquiry } from '../src/lib/contactApi.js'

const form = { name: 'குமார் & Co', business: 'A+B Shop', phone: '9876543210', type: 'Grocery / Kirana', message: 'Demo? a=1 & b=2\nதமிழ்' }

test('contact integration against local HTTP service', async t => {
  let reply = { code: 200, body: '{"success":true}', delay: 0 }
  let received
  let calls = 0
  const server = createServer((req, res) => {
    calls++
    received = { method: req.method, url: new URL(req.url, 'http://localhost') }
    setTimeout(() => { res.writeHead(reply.code); res.end(reply.body) }, reply.delay)
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const endpoint = `http://127.0.0.1:${server.address().port}/api/Mail/KassaposMail`
  try {
    await t.test('GET preserves Tamil and reserved characters; Email explicitly empty', async () => {
      await sendEnquiry(form, { endpoint })
      assert.equal(received.method, 'GET')
      assert.deepEqual(Object.fromEntries(received.url.searchParams), {
        Name: form.name, Email: '', CompanyName: form.business, MobileNo: form.phone,
        Subject: `Angadi Website Enquiry - ${form.type}`, Msg: form.message,
      })
    })
    await t.test('optional fields stay empty and subject has no trailing separator', async () => {
      await sendEnquiry({ ...form, type: '', message: '' }, { endpoint })
      assert.equal(received.url.searchParams.get('Subject'), 'Angadi Website Enquiry')
      assert.equal(received.url.searchParams.get('Msg'), '')
    })
    await t.test('demo enquiry uses demo subject and keeps Email empty', async () => {
      await sendEnquiry({ ...form, demo: true }, { endpoint })
      assert.equal(received.url.searchParams.get('Subject'), 'Angadi Website Demo Request - Grocery / Kirana')
      assert.equal(received.url.searchParams.get('Email'), '')
    })
    await t.test('HTTP and application failures never count as success', async () => {
      for (const value of [{ code: 500, body: 'error' }, { code: 200, body: '{"success":false}' }, { code: 200, body: '<html>Error</html>' }, { code: 200, body: 'Mail send failed' }, { code: 200, body: '{"success":true,"message":"Unable to send"}' }]) {
        reply = { ...value, delay: 0 }
        await assert.rejects(sendEnquiry(form, { endpoint }))
      }
    })
    await t.test('legacy HTTP success accepts empty and nonstandard mail acknowledgements', async () => {
      for (const body of ['', 'Mail Send Successfully', '"Email send successfully"', '{"Message":"Mail sent successfully"}']) {
        reply = { code: 200, body, delay: 0 }
        await sendEnquiry(form, { endpoint })
      }
    })
    await t.test('invalid required values send no request', async () => {
      const before = calls
      for (const patch of [{ name: ' ' }, { business: '' }, { phone: '123' }]) {
        await assert.rejects(sendEnquiry({ ...form, ...patch }, { endpoint }))
      }
      assert.equal(calls, before)
    })
    await t.test('slow response times out without retry', async () => {
      reply = { code: 200, body: 'true', delay: 100 }
      const before = calls
      await assert.rejects(sendEnquiry(form, { endpoint, timeoutMs: 30 }), { name: 'AbortError' })
      assert.equal(calls, before + 1)
    })
  } finally {
    server.closeAllConnections()
    await new Promise(resolve => server.close(resolve))
  }
})
