FROM node:20-slim AS installer
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:latest AS deployer
# Note: Vite builds to /app/dist by default. Change back to /app/build if customized in vite.config.ts
COPY --from=installer /app/dist /usr/share/nginx/html
