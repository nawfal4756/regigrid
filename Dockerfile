FROM node:18.18.2-slim AS build

COPY . /app
WORKDIR /app
RUN npm install
RUN npm run build

FROM node:18.18.2-slim AS API

COPY --from=build /app/apps/api/dist /app
WORKDIR /app
EXPOSE 3000
ENTRYPOINT ["npm", "run", "start"]

FROM nginx:stable AS WEB

COPY --from=build /app/apps/web/dist /usr/share/nginx/html
EXPOSE 80