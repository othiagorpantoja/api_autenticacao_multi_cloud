import { Router } from 'express';
import { getClient, createAuthParams, scopes } from './providers';
import { env, callbackUrl } from '../config/env';
import { signAccessToken, signRefreshToken, rotateRefreshToken } from '../security/jwt';
import { logger } from '../logging/logger';
import { z } from 'zod';

const router = Router();

router.get('/:provider/login', async (req, res) => {
  const provider = req.params.provider as any;
  try {
    const client = await getClient(provider);
    const { state, nonce } = createAuthParams();
    const url = client.authorizationUrl({ scope: scopes, redirect_uri: callbackUrl(provider), state, nonce });
    res.cookie('oidc_params', JSON.stringify({ state, nonce, provider }), { httpOnly: true, secure: env.NODE_ENV !== 'development', sameSite: 'lax', signed: true });
    res.redirect(url);
  } catch (e) {
    logger.error({ e }, 'login_error');
    res.status(400).json({ error: 'login_failed' });
  }
});

router.get('/:provider/callback', async (req, res) => {
  const provider = req.params.provider as any;
  try {
    const client = await getClient(provider);
    const params = client.callbackParams(req);
    const cookieRaw = req.signedCookies?.oidc_params as string | undefined;
    if (!cookieRaw) return res.status(400).json({ error: 'missing_state' });
    const cookie = JSON.parse(cookieRaw);
    const expected = { state: cookie.state as string, nonce: cookie.nonce as string | undefined };
    const tokenSet = await client.callback(callbackUrl(provider), params, expected);
    res.clearCookie('oidc_params');
    const id = tokenSet.claims();
    const email = (id.email as string) || undefined;
    const groups = (id['roles'] as string[]) || (id['cognito:groups'] as string[]) || (id['groups'] as string[]) || ['user'];
    const access = signAccessToken({ sub: id.sub as string, email, roles: groups, provider });
    const refresh = await signRefreshToken(id.sub as string);
    res.json({ access, refresh });
  } catch (e) {
    logger.error({ e }, 'callback_error');
    res.status(400).json({ error: 'callback_failed' });
  }
});

router.post('/token/refresh', async (req, res) => {
  try {
    const schema = z.object({ refresh: z.string().min(1), sub: z.string().min(1), email: z.string().email().optional(), roles: z.array(z.string()).default(['user']), provider: z.string().min(1) });
    const { refresh, sub, email, roles, provider } = schema.parse(req.body);
    const rotated = await rotateRefreshToken(refresh, { sub, email, roles, provider });
    res.json(rotated);
  } catch (e) {
    logger.error({ e }, 'refresh_error');
    res.status(400).json({ error: 'refresh_failed' });
  }
});

export default router;
