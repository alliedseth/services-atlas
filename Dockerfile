FROM oven/bun:1 AS build

WORKDIR /app
ARG VITE_ATLAS_SERVICES_URL=https://services-atlas.onrender.com
ENV VITE_ATLAS_SERVICES_URL=${VITE_ATLAS_SERVICES_URL}
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM node:22-bookworm-slim AS runtime

ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app/.output ./.output

EXPOSE 10000
CMD ["node", ".output/server/index.mjs"]
