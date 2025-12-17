import Redis from 'ioredis';

export const createRedisStore = (url: string) => {
  const redis = new Redis(url);
  return {
    add: async (jti: string, exp: number) => {
      const ttl = Math.max(exp * 1000 - Date.now(), 0);
      await redis.set(`rt:${jti}`, '1', 'PX', ttl);
    },
    isValid: async (jti: string) => {
      const v = await redis.get(`rt:${jti}`);
      return v === '1';
    },
    revoke: async (jti: string) => {
      await redis.del(`rt:${jti}`);
    },
    purgeExpired: async () => {}
  };
};
