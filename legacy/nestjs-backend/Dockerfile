FROM node:20-alpine AS base

WORKDIR /app

COPY legacy/nestjs-backend/package.json ./legacy/nestjs-backend/
COPY packages/shared-types/package.json ./packages/shared-types/

RUN cd legacy/nestjs-backend && npm install --legacy-peer-deps

COPY . .

RUN cd legacy/nestjs-backend && npx prisma generate

FROM base AS development
WORKDIR /app/legacy/nestjs-backend
CMD ["npm", "run", "start:dev"]

FROM base AS build
RUN cd legacy/nestjs-backend && npm run build

FROM node:20-alpine AS production
WORKDIR /app/legacy/nestjs-backend
COPY --from=build /app/legacy/nestjs-backend/dist ./dist
COPY --from=build /app/legacy/nestjs-backend/node_modules ./node_modules
COPY --from=build /app/legacy/nestjs-backend/package.json ./package.json
COPY --from=build /app/legacy/nestjs-backend/prisma ./prisma
EXPOSE 3000
CMD ["node", "dist/src/main.js"]
