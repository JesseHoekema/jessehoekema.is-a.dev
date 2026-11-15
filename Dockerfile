FROM node:24-alpine AS builder

WORKDIR /app

# Pinned: pnpm@latest changes major versions and broke the install.
RUN corepack enable && corepack prepare pnpm@10.33.2 --activate

# pnpm-workspace.yaml allows the esbuild build script; .npmrc holds install settings.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./

RUN pnpm install --frozen-lockfile

COPY . .

ENV PROTOCOL_HEADER=x-forwarded-proto
ENV HOST_HEADER=x-forwarded-host

RUN pnpm run build

RUN pnpm prune --production

FROM node:24-alpine

WORKDIR /app

COPY --from=builder /app/build ./build
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 5173

ENV NODE_ENV=production
ENV PROTOCOL_HEADER=x-forwarded-proto
ENV HOST_HEADER=x-forwarded-host
ENV PORT=5173

CMD ["node", "build"]