FROM node:24.15.0-bookworm-slim AS builder

WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM caddy:2-alpine
COPY --from=builder /src/dist /usr/share/caddy
COPY Caddyfile /etc/caddy/Caddyfile
