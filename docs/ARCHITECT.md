#Architect

## Objetivo

Unificar autenticação multi-cloud e autorização baseada em funções, padronizando tokens e observabilidade.

## Contexto

- Usuários corporativos com identidades em AWS Cognito, Azure AD e Auth0.
- Aplicações consumindo uma API única para login e autorização.

## Decisões

- Linguagem: Node.js + TypeScript
- Framework: Express
- Protocolo: OAuth 2.0/OpenID Connect com `openid-client`
- Tokens: JWT assinado HS256
- Refresh: token rotativo com armazenamento em memória
- Logs: Pino
- Infra: Terraform para Cognito, Azure AD e Auth0
- CI/CD: GitHub Actions

## Qualidades

- Portabilidade: múltiplos provedores OIDC
- Segurança: verificação de tokens, RBAC, rotação de refresh
- Observabilidade: logs estruturados
- Testabilidade: Jest e Supertest

## Fluxos

1. Login
   - `GET /auth/{provider}/login` redireciona para consentimento
   - Callback valida `state/nonce` e retorna `{access, refresh}`
2. Refresh
   - `POST /auth/token/refresh` rotaciona refresh e entrega novo access
3. Acesso
   - `GET /secure/*` valida JWT e aplica RBAC

## RBAC

- Claim `roles` em JWT
- Middleware `requireRoles([role])`

## Tokens

- Access: 15m, inclui `sub`, `email`, `roles`, `provider`, `jti`
- Refresh: 7d, rotativo com revogação por `jti`

## Deploy

- Dockerfile multi-stage
- Variáveis em `.env`

## Terraform

- Cognito: `user_pool` e `user_pool_client`
- Azure AD: `application` e `service_principal`
- Auth0: `client`

## Riscos

- Armazenamento de refresh em memória não é persistente
- Configuração de provedores depende de credenciais externas

## Evolução

- Persistir refresh tokens em banco
- Adicionar métricas e tracing
- Suporte a rotas de logout
