# Autenticação Multi-Cloud

## Visão Geral

API em Node.js/TypeScript com autenticação via AWS Cognito, Azure AD e Auth0, emissão de JWT e Refresh Token, RBAC, logs estruturados, testes, Docker, Terraform e CI/CD.

## Execução

- Copie `.env.example` para `.env` e configure variáveis.
- `npm ci`
- `npm run dev`

## Rotas

- `GET /health`
- `GET /auth/:provider/login`
- `GET /auth/:provider/callback`
- `POST /auth/token/refresh`
- `GET /secure/me`
- `GET /secure/admin`

## Providers

Configure `COGNITO_ISSUER`, `AZURE_AD_ISSUER`, `AUTH0_ISSUER` e respectivos `CLIENT_ID` e `CLIENT_SECRET`.

## Testes

- `npm test`

## Docker

- `docker build -t api-autenticacao-multi-cloud .`
- `docker run -p 3000:3000 api-autenticacao-multi-cloud`

## Terraform

- `cd terraform`
- `terraform init -backend=false`
- `terraform validate`

## CI/CD

GitHub Actions executa lint, typecheck, testes, build e valida Terraform.
