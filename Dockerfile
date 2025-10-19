FROM node:22.20-alpine AS builder
RUN apk update
RUN apk add --no-cache libc6-compat
WORKDIR /server
COPY . .
RUN npm install
RUN npm run build

FROM node:22.20-alpine AS installer
RUN apk update
RUN apk add --no-cache libc6-compat
RUN apk add --no-cache openssl
WORKDIR /server
COPY --from=builder /server/build ./build
COPY --from=builder /server/prisma ./prisma
COPY --from=builder /server/package.json .
COPY --from=builder /server/package-lock.json .
COPY --from=builder /server/ecosystem.json .
RUN npm ci --omit=dev
RUN npm run prisma:generate

FROM node:22.20-alpine AS runner
RUN apk update
RUN apk add --no-cache libc6-compat
RUN apk add --no-cache openssl
WORKDIR /server
# Don't run production as root
RUN addgroup --system --gid 1001 expressjs
RUN adduser --system --uid 1001 expressjs
USER expressjs
COPY --from=installer /server .

CMD ["npm", "run", "start:docker"]