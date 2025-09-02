cat > apps/api/src/app.js <<'JS'
import express from 'express';
import cors from 'cors';
import { pool } from './db.js';
import { redis } from './queue.js';
import { authRouter } from './auth.js';
import { appRoutes } from './routes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/healthz', async (_req, res) => {
  try {
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    const pong = await redis.ping();
    res.status(200).json({
      ok: true,
      db: 'mysql:ok',
      redis: pong === 'PONG' ? 'ok' : 'down',
      time: new Date().toISOString()
    });
  } catch {
    res.status(500).json({ ok: false, error: 'healthcheck_failed' });
  }
});

app.use('/auth', authRouter);
app.use('/', appRoutes);

export { app };
JS
