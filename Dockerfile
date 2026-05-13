FROM oven/bun:1.2-alpine

WORKDIR /app

COPY package.json ./
COPY server.ts ./
COPY public ./public

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

CMD ["bun", "server.ts"]
