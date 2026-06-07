import { Queue, Worker, Job } from 'bullmq'
import { getRedisClient } from './client'
import type { EduFlowEvent } from '@eduflow/types'

export const QUEUE_NAMES = {
  EVENTS: 'eduflow:events',
  NOTIFICATIONS: 'eduflow:notifications',
  AI_JOBS: 'eduflow:ai-jobs',
  MEDIA: 'eduflow:media',
} as const

export function createEventQueue() {
  return new Queue<EduFlowEvent>(QUEUE_NAMES.EVENTS, {
    connection: getRedisClient(),
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: 'exponential', delay: 1000 },
      removeOnComplete: 100,
      removeOnFail: 500,
    },
  })
}

export function createEventWorker(
  handler: (job: Job<EduFlowEvent>) => Promise<void>
) {
  return new Worker<EduFlowEvent>(QUEUE_NAMES.EVENTS, handler, {
    connection: getRedisClient(),
    concurrency: 10,
  })
}

export async function publishEvent(event: EduFlowEvent) {
  const queue = createEventQueue()
  await queue.add(event.type, event)
  await queue.close()
}
