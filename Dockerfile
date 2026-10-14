FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
COPY services ./services
COPY apps/web ./apps/web
COPY tsconfig.base.json ./
RUN npm ci --ignore-scripts
ARG WORKSPACE=hms-web
RUN npm run build --workspace "$WORKSPACE"
RUN npm prune --omit=dev --ignore-scripts

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
ARG WORKSPACE=hms-web
ENV HMS_WORKSPACE=$WORKSPACE
COPY --from=builder /app ./
EXPOSE 3000
CMD ["sh", "-c", "npm run start --workspace "$HMS_WORKSPACE""]
