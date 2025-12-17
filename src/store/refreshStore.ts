import { env } from '../config/env';
import { createRedisStore } from './redisRefreshStore';

type Store = {
  add: (jti: string, exp: number) => Promise<void> | void;
  isValid: (jti: string) => Promise<boolean> | boolean;
  revoke: (jti: string) => Promise<void> | void;
  purgeExpired: () => Promise<void> | void;
};

const memory = () => {
  const map = new Map<string, number>();
  return {
    add: (jti: string, exp: number) => { map.set(jti, exp); },
    isValid: (jti: string) => { const exp = map.get(jti); return !!exp && Date.now() < exp * 1000; },
    revoke: (jti: string) => { map.delete(jti); },
    purgeExpired: () => { const now = Date.now(); for (const [k, e] of map) { if (now >= e * 1000) map.delete(k); } }
  } as Store;
};

const impl: Store = env.REDIS_URL ? createRedisStore(env.REDIS_URL) : memory();

export const add = impl.add;
export const isValid = impl.isValid;
export const revoke = impl.revoke;
export const purgeExpired = impl.purgeExpired;
