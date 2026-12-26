FROM ghcr.io/gohugoio/hugo:v0.173.1 AS builder

# The image defaults to an unprivileged user that cannot write to /src
USER root

WORKDIR /src
COPY . .

RUN hugo --gc --minify --baseURL "https://muratov.space/"

FROM caddy:2-alpine
COPY --from=builder /src/public /usr/share/caddy
COPY Caddyfile /etc/caddy/Caddyfile
