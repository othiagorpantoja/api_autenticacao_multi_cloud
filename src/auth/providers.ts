import { Issuer, generators } from 'openid-client';
import { env, callbackUrl } from '../config/env';

type ProviderName = 'cognito' | 'azuread' | 'auth0';

type ProviderConfig = { issuer: string; clientId: string; clientSecret: string };

const configs: Record<ProviderName, ProviderConfig> = {
  cognito: { issuer: env.COGNITO_ISSUER, clientId: env.COGNITO_CLIENT_ID, clientSecret: env.COGNITO_CLIENT_SECRET },
  azuread: { issuer: env.AZURE_AD_ISSUER, clientId: env.AZURE_AD_CLIENT_ID, clientSecret: env.AZURE_AD_CLIENT_SECRET },
  auth0: { issuer: env.AUTH0_ISSUER, clientId: env.AUTH0_CLIENT_ID, clientSecret: env.AUTH0_CLIENT_SECRET }
};

const clients: Partial<Record<ProviderName, any>> = {};

export const getClient = async (provider: ProviderName) => {
  if (clients[provider]) return clients[provider];
  const cfg = configs[provider];
  const issuer = await Issuer.discover(cfg.issuer);
  const client = new issuer.Client({ client_id: cfg.clientId, client_secret: cfg.clientSecret, redirect_uris: [callbackUrl(provider)] });
  clients[provider] = client;
  return client;
};

export const createAuthParams = () => {
  const state = generators.state();
  const nonce = generators.nonce();
  return { state, nonce };
};

export const scopes = 'openid profile email';
