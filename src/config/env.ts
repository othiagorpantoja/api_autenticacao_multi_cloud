import 'dotenv/config';

const number = (v: string | undefined, d: number) => (v ? Number(v) : d);

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: number(process.env.PORT, 3000),
  BASE_URL: process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`,
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  JWT_SECRET: process.env.JWT_SECRET || 'dev-secret',
  REFRESH_SECRET: process.env.REFRESH_SECRET || 'dev-refresh-secret',
  COOKIE_SECRET: process.env.COOKIE_SECRET || 'cookie-secret',
  REDIS_URL: process.env.REDIS_URL || '',
  CORS_ORIGINS: (process.env.CORS_ORIGINS || '').split(',').filter(Boolean),
  RATE_LIMIT_WINDOW_MS: number(process.env.RATE_LIMIT_WINDOW_MS, 60000),
  RATE_LIMIT_MAX: number(process.env.RATE_LIMIT_MAX, 100),
  COGNITO_ISSUER: process.env.COGNITO_ISSUER || '',
  COGNITO_CLIENT_ID: process.env.COGNITO_CLIENT_ID || '',
  COGNITO_CLIENT_SECRET: process.env.COGNITO_CLIENT_SECRET || '',
  AZURE_AD_ISSUER: process.env.AZURE_AD_ISSUER || '',
  AZURE_AD_CLIENT_ID: process.env.AZURE_AD_CLIENT_ID || '',
  AZURE_AD_CLIENT_SECRET: process.env.AZURE_AD_CLIENT_SECRET || '',
  AUTH0_ISSUER: process.env.AUTH0_ISSUER || '',
  AUTH0_CLIENT_ID: process.env.AUTH0_CLIENT_ID || '',
  AUTH0_CLIENT_SECRET: process.env.AUTH0_CLIENT_SECRET || ''
};

export const callbackUrl = (provider: string) => `${env.BASE_URL}/auth/${provider}/callback`;
