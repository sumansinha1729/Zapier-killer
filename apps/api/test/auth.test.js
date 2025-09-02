import request from 'supertest';
import { app } from '../src/app.js';

describe('auth flow', () => {
  it('signup and me', async () => {
    const res = await request(app)
      .post('/auth/signup')
      .send({ name: 'Alice', email: 'alice@example.com', password: 'secret123' });

    expect([200, 201]).toContain(res.status);
    expect(res.body.ok).toBe(true);
    expect(res.body.token).toBeTruthy();

    const token = res.body.token;
    const me = await request(app)
      .get('/me')
      .set('Authorization', `Bearer ${token}`);

    expect(me.status).toBe(200);
    expect(me.body.ok).toBe(true);
    expect(me.body.user?.id).toBeDefined();
  });
});
