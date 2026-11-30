import { loadEnv } from 'vite'
import whatsappHandler from '../api/send-whatsapp.js'

const WHATSAPP_ENV_KEYS = [
  'WHATSAPP_ACCESS_TOKEN',
  'WHATSAPP_PHONE_NUMBER_ID',
  'WHATSAPP_TEMPLATE_NAME',
  'WHATSAPP_API_VERSION',
]

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    let body = ''

    request.setEncoding('utf8')
    request.on('data', (chunk) => {
      body += chunk
    })
    request.on('end', () => resolve(body))
    request.on('error', reject)
  })
}

function addVercelResponseHelpers(response) {
  response.status = (statusCode) => {
    response.statusCode = statusCode
    return response
  }
  response.json = (value) => {
    response.setHeader('Content-Type', 'application/json; charset=utf-8')
    response.end(JSON.stringify(value))
    return response
  }
}

export default function whatsappApiDevPlugin() {
  return {
    name: 'angadi-whatsapp-api-dev',
    apply: 'serve',
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, '')

      for (const key of WHATSAPP_ENV_KEYS) {
        if (!process.env[key] && env[key]) process.env[key] = env[key]
      }
    },
    configureServer(server) {
      server.middlewares.use('/api/send-whatsapp', async (request, response, next) => {
        try {
          if (request.method === 'POST') request.body = await readRequestBody(request)
          addVercelResponseHelpers(response)
          await whatsappHandler(request, response)
        } catch (error) {
          next(error)
        }
      })
    },
  }
}
