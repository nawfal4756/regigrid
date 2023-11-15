FROM node:18.18.2

COPY . /app
WORKDIR /app
RUN npm install
RUN npm run build

ENTRYPOINT ["npm", "run", "start"]
