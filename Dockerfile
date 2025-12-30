# 1️⃣ Base image
FROM node:18-alpine

# 2️⃣ Set working directory
WORKDIR /app

# 3️⃣ Copy dependency files
COPY package*.json ./

# 4️⃣ Install dependencies
RUN npm install

# 5️⃣ Copy source code
COPY . .

# 6️⃣ Build NestJS app
RUN npm run build

# 7️⃣ Expose backend port
EXPOSE 3000

# 8️⃣ Run compiled app
CMD ["node", "dist/main.js"]
