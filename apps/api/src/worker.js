import 'dotenv/config';
import { Worker, QueueEvents } from 'bullmq';
import { redis } from './queue.js';

const worker = new Worker('zk-jobs', async job => {
  if (job.name === 'echo') {
    const { message, org_id } = job.data || {};
    console.log(`[worker] echo: org=${org_id} message="${message}" jobId=${job.id}`);
    return { echoed: message };
  }
}, { connection: redis });

const events = new QueueEvents('zk-jobs', { connection: redis });
events.on('completed', ({ jobId }) => console.log(`[worker] completed job ${jobId}`));
events.on('failed', ({ jobId, failedReason }) => console.error(`[worker] failed job ${jobId}: ${failedReason}`));

console.log('[worker] listening on queue "zk-jobs"');
