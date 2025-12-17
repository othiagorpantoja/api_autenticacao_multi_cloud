import request from 'supertest';
import { createApp } from '../src/app';

describe('RBAC', () => {
  const app = createApp();

  it('rejects unauthenticated access', async () => {
    const res = await request(app).get('/secure/me');
    expect(res.status).toBe(401);
  });
});
