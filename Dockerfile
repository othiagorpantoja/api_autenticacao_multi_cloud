FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* .npmrc* ./
RUN npm ci --prefer-offline --no-audit --progress=false || npm install

FROM node:20-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY package.json ./package.json
RUN npm ci --omit=dev --prefer-offline --no-audit --progress=false || npm install --omit=dev
COPY --from=build /app/dist ./dist
RUN adduser -D appuser
USER appuser
EXPOSE 3000
CMD ["node", "dist/index.js"]
