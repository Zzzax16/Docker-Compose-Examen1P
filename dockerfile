FROM node:18-alpine

# Crear carpeta de la app
WORKDIR /usr/src/app

# Copiar package.json y package-lock.json si existe
COPY package.json ./

# Instalar dependencias
RUN npm install --production

# Copiar el resto del código
COPY . .

# Exponer puerto
EXPOSE 8080

# Comando por defecto
CMD ["npm", "start"]
