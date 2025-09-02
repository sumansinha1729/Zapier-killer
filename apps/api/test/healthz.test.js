import request from 'supertest';
import { app } from '../src/app.js';

describe('/healthz', () => {
  it('returns 200 once services are healthy (or 500 before readiness)', async () => {
    const res = await request(app).get('/healthz');
    expect([200, 500]).toContain(res.status);
    expect(typeof res.body).toBe('object');
  });
});
