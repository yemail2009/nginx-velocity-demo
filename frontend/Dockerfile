FROM node:18-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

FROM alpine:latest
WORKDIR /app
COPY --from=build /app/build ./build
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh
# Keep container running so volume is accessible
ENTRYPOINT ["/entrypoint.sh"]