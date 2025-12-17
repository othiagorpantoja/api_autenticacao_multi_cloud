import { signAccessToken, verifyAccessToken, signRefreshToken, verifyRefreshToken } from '../src/security/jwt';

describe('JWT', () => {
  it('signs and verifies access token', () => {
    const t = signAccessToken({ sub: 'u1', email: 'u@e.com', roles: ['user'], provider: 'auth0' });
    const p = verifyAccessToken(t);
    expect(p.sub).toBe('u1');
    expect(p.roles).toContain('user');
  });

  it('signs and verifies refresh token', async () => {
    const r = await signRefreshToken('u1');
    const p = await verifyRefreshToken(r);
    expect(p.sub).toBe('u1');
  });
});
