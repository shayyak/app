FROM node:26-alpine
WORKDIR /app

COPY package.json .

COPY package-lock.json .

RUN npm ci

COPY app.js .

CMD ["node", "app.js"]
