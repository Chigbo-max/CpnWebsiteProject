# Use Node.js 20
FROM node:20

WORKDIR /app

# Copy package files first for better layer caching
COPY package*.json ./

# Install exact dependency versions from package-lock.json
RUN npm ci

# Copy application source
COPY . .

ENV NODE_ENV=production

EXPOSE 5000

# Container health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5000/health', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) })" || exit 1

CMD ["npm", "start"]
