# Dockerfile for EigenCompute TEE Deployment
# CRITICAL: Must target linux/amd64 and run as root for TEE

FROM --platform=linux/amd64 node:18-alpine

# Run as root (required for TEE)
USER root

# Set working directory
WORKDIR /app

# Install dependencies first (better caching)
COPY package*.json ./
RUN npm ci --only=production

# Copy application code
COPY . .

# Build the application
RUN npm run build

# Expose port 3000 (app must bind to 0.0.0.0, not localhost)
EXPOSE 3000

# Environment variables will be provided by KMS at runtime
# MNEMONIC is auto-generated
# Custom vars from .env will be injected

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => r.statusCode === 200 ? process.exit(0) : process.exit(1))"

# Start the application
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "3000"]
