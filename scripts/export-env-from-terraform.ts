import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const cwd = process.cwd();
const out = execSync('terraform output -json', { cwd: join(cwd, 'terraform') }).toString();
const json = JSON.parse(out);

const map: Record<string, string> = {
  cognito_issuer: 'COGNITO_ISSUER',
  cognito_client_id: 'COGNITO_CLIENT_ID',
  cognito_client_secret: 'COGNITO_CLIENT_SECRET',
  azure_ad_client_id: 'AZURE_AD_CLIENT_ID',
  azure_ad_client_secret: 'AZURE_AD_CLIENT_SECRET',
  auth0_issuer: 'AUTH0_ISSUER',
  auth0_client_id: 'AUTH0_CLIENT_ID',
  auth0_client_secret: 'AUTH0_CLIENT_SECRET'
};

const lines: string[] = [];
for (const [k, v] of Object.entries(json)) {
  const envKey = map[k];
  if (!envKey) continue;
  const value = v.value;
  lines.push(`${envKey}=${value}`);
}

const file = join(cwd, '.env.idp');
writeFileSync(file, lines.join('\n'));
console.log(`Written ${file}`);
