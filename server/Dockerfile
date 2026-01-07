# syntax=docker/dockerfile:1
FROM node:20-alpine

WORKDIR /app

# Install deps first (uses server/package.json and server/package-lock.json)
COPY package*.json ./
RUN npm ci --omit=dev

# Copy the rest of the server code
COPY . .

ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

# Start the server
CMD ["node", "src/index.js"]