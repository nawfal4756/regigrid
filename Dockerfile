FROM node:18.18.2-slim AS build

RUN apt-get update && apt-get -y install openssl
COPY . /app
WORKDIR /app
RUN npm install
RUN npm run build

FROM node:18.18.2-slim AS API

RUN apt-get update && apt-get -y install openssl
COPY --from=build /app /app
WORKDIR /app
EXPOSE 3000
ENTRYPOINT ["node", "/app/apps/api/dist/main"]

FROM nginx:stable AS WEB

COPY --from=build /app/apps/web/dist/web /usr/share/nginx/html
COPY /nginx.conf  /etc/nginx/conf.d/default.conf
EXPOSE 80