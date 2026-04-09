FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
# Esto instalará Node dentro de Docker, sin usar tu PC real
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]