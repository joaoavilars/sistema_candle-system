FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install --prefer-offline --no-audit --progress=false && \
    npm cache clean --force

COPY . .

CMD ["npm", "run", "dev"]
