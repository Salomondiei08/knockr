FROM node:20-alpine

WORKDIR /app

# Install build dependencies
RUN apk add --no-cache postgresql-client bash redis

# Copy monorepo files
COPY package.json package-lock.json ./
COPY apps/api apps/api
COPY apps/web/package.json apps/web/
COPY docker-entrypoint.sh /app/

# Make entrypoint executable
RUN chmod +x /app/docker-entrypoint.sh

# Install all dependencies
RUN npm ci

# Build backend
WORKDIR /app/apps/api
RUN npm run build

# Back to root
WORKDIR /app

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3001/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Run entrypoint
ENTRYPOINT ["/app/docker-entrypoint.sh"]
