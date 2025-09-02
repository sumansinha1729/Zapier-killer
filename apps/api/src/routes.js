import express from 'express';
import { authMiddleware } from './auth.js';
import { jobs } from './queue.js';

export const appRoutes = express.Router();

appRoutes.get('/me', authMiddleware('MEMBER'), async (req, res) => {
  res.json({ ok: true, user: { id: req.user.id, org_id: req.user.org_id, role: req.user.role } });
});

appRoutes.post('/jobs/echo', authMiddleware('ADMIN'), async (req, res) => {
  const { message = 'hello world' } = req.body || {};
  await jobs.add('echo', { message, org_id: req.user.org_id }, {
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: true,
    removeOnFail: false
  });
  res.status(202).json({ ok: true, queued: true });
});
