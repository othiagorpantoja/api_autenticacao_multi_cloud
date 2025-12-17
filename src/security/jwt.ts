import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { env } from '../config/env';
import * as refresh from '../store/refreshStore';

type AccessPayload = { sub: string; email?: string; roles: string[]; provider: string; jti: string };

export const signAccessToken = (payload: Omit<AccessPayload, 'jti'>) => {
  const jti = uuidv4();
  const token = jwt.sign({ ...payload, jti }, env.JWT_SECRET, { algorithm: 'HS256', expiresIn: '15m' });
  return token;
};

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, env.JWT_SECRET) as AccessPayload & { iat: number; exp: number };
};

export const signRefreshToken = async (sub: string) => {
  const jti = uuidv4();
  const token = jwt.sign({ sub, jti }, env.REFRESH_SECRET, { algorithm: 'HS256', expiresIn: '7d' });
  const { exp } = jwt.decode(token) as any;
  await refresh.add(jti, exp);
  return token;
};

export const verifyRefreshToken = async (token: string) => {
  const payload = jwt.verify(token, env.REFRESH_SECRET) as { sub: string; jti: string; iat: number; exp: number };
  const ok = await refresh.isValid(payload.jti);
  if (!ok) throw new Error('invalid_refresh');
  return payload;
};

export const rotateRefreshToken = async (token: string, base: Omit<AccessPayload, 'jti'>) => {
  const p = await verifyRefreshToken(token);
  await refresh.revoke(p.jti);
  const access = signAccessToken(base);
  const refreshToken = await signRefreshToken(p.sub);
  return { access, refresh: refreshToken };
};
