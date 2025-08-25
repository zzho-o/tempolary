# 멀티스테이지 빌드를 위한 베이스 이미지
FROM node:20-alpine AS base

# 의존성 설치를 위한 작업 디렉토리 설정
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app

# package.json과 yarn.lock 복사
COPY package.json yarn.lock* ./
RUN yarn install --frozen-lockfile

# 빌드 스테이지
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# 빌드 아규먼트 정의
ARG NEXT_PUBLIC_BASE_URL
ARG NEXT_PUBLIC_FRONT_URL
ARG NEXT_PUBLIC_CANVAS_URL
ARG NEXT_PUBLIC_HY_CLIENT_ID
ARG NEXT_PUBLIC_BASE_DOMAIN
ARG NODE_ENV=production

# 환경 변수 설정
ENV NODE_ENV=$NODE_ENV
ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_PUBLIC_BASE_URL=$NEXT_PUBLIC_BASE_URL
ENV NEXT_PUBLIC_FRONT_URL=$NEXT_PUBLIC_FRONT_URL
ENV NEXT_PUBLIC_CANVAS_URL=$NEXT_PUBLIC_CANVAS_URL
ENV NEXT_PUBLIC_HY_CLIENT_ID=$NEXT_PUBLIC_HY_CLIENT_ID
ENV NEXT_PUBLIC_BASE_DOMAIN=$NEXT_PUBLIC_BASE_DOMAIN


# Next.js 빌드
RUN yarn build

# 프로덕션 스테이지
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV production
# https://nextjs.org/docs/advanced-features/output-file-tracing
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# 정적 파일 복사
COPY --from=builder /app/public ./public

# Next.js standalone 출력 복사 (모든 필요한 파일이 포함됨)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# server.js는 Next.js standalone 출력에서 생성됩니다
CMD ["node", "server.js"] 