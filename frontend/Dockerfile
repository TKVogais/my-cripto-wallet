# Imagem base
FROM node:20-alpine

# Define o diretório de trabalho
WORKDIR /app

# Instala dependências do sistema necessárias para compilar pacotes npm
RUN apk add --no-cache bash python3 make g++

# Copia apenas os arquivos de dependências primeiro (melhora cache)
COPY package*.json ./

# Instala TODAS as dependências (inclusive dev)
RUN npm install --include=dev

# Copia o restante do código
COPY . .

# Expõe a porta usada pelo Next.js
EXPOSE 3000

# Comando padrão: iniciar em modo dev
CMD ["npm", "run", "dev"]
