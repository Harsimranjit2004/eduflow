import Fastify from 'fastify'
import cors from '@fastify/cors'
import rateLimit from '@fastify/rate-limit'
import { createClerkClient } from '@clerk/backend'
import 'dotenv/config'

const app = Fastify({ logger: true })

async function bootstrap() {
  await app.register(cors, {
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    credentials: true,
  })

  await app.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute',
  })

  app.addHook('onRequest', async (request, reply) => {
    const publicRoutes = ['/health', '/webhooks']
    const isPublic = publicRoutes.some((r) => request.url.startsWith(r))
    if (isPublic) return

    const token = request.headers.authorization?.replace('Bearer ', '')
    if (!token) {
      return reply.status(401).send({ error: 'Unauthorized' })
    }

    try {
      const clerk = createClerkClient({
        secretKey: process.env.CLERK_SECRET_KEY!,
      })
      const payload = await clerk.verifyToken(token)
      request.headers['x-user-id'] = payload.sub
      request.headers['x-user-role'] = payload.metadata?.role ?? 'STUDENT'
    } catch {
      return reply.status(401).send({ error: 'Invalid token' })
    }
  })

  app.get('/health', async () => ({ status: 'ok', service: 'gateway' }))

  const services: Record<string, string> = {
    '/api/courses': process.env.WEB_URL ?? 'http://localhost:3000',
    '/api/ai': process.env.AI_TUTOR_URL ?? 'http://localhost:8000',
    '/api/video': process.env.VIDEO_URL ?? 'http://localhost:3001',
    '/api/assessment': process.env.ASSESSMENT_URL ?? 'http://localhost:4001',
    '/api/notifications': process.env.NOTIFICATIONS_URL ?? 'http://localhost:4002',
    '/api/search': process.env.SEARCH_URL ?? 'http://localhost:4004',
    '/api/analytics': process.env.ANALYTICS_URL ?? 'http://localhost:3004',
  }

  app.all('/api/*', async (request, reply) => {
    const path = request.url
    const upstream = Object.entries(services).find(([prefix]) =>
      path.startsWith(prefix)
    )

    if (!upstream) {
      return reply.status(404).send({ error: 'Service not found' })
    }

    const [, serviceUrl] = upstream
    const targetUrl = `${serviceUrl}${path}`

    const response = await fetch(targetUrl, {
      method: request.method,
      headers: {
        'content-type': 'application/json',
        'x-user-id': request.headers['x-user-id'] as string ?? '',
        'x-user-role': request.headers['x-user-role'] as string ?? '',
      },
      body: ['GET', 'HEAD'].includes(request.method)
        ? undefined
        : JSON.stringify(request.body),
    })

    const data = await response.json()
    return reply.status(response.status).send(data)
  })

  await app.listen({ port: 4000, host: '0.0.0.0' })
  console.log('Gateway running on http://localhost:4000')
}

bootstrap()
