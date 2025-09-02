import 'dotenv/config';
import IORedis from 'ioredis';
import { Queue } from 'bullmq';

export const redis = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379');
export const jobs = new Queue('zk-jobs', { connection: redis });
