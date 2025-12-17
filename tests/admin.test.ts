import request from 'supertest';
import { createApp } from '../src/app';
import { signAccessToken } from '../src/security/jwt';

describe('Admin route', () => {
  const app = createApp();
  it('allows admin role', async () => {
    const access = signAccessToken({ sub: 'u1', roles: ['admin'], provider: 'auth0' });
    const res = await request(app).get('/secure/admin').set('Authorization', `Bearer ${access}`);
    expect(res.status).toBe(200);
  });
  it('forbids non-admin role', async () => {
    const access = signAccessToken({ sub: 'u2', roles: ['user'], provider: 'auth0' });
    const res = await request(app).get('/secure/admin').set('Authorization', `Bearer ${access}`);
    expect(res.status).toBe(403);
  });
});
