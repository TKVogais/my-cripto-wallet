FROM node:20-alpine

WORKDIR /app

# Instala bash e curl (para o wait-for-it.sh)
RUN apk add --no-cache bash curl

COPY package*.json ./
RUN npm install

COPY . .

# Dá permissão de execução ao script (se você estiver usando ele)
RUN chmod +x ./wait-for-it.sh

EXPOSE 4000
CMD ["npm", "run", "start:dev"]
