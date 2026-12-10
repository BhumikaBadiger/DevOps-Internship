
# Use official Node.js runtime
FROM node:24-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY server.js ./

# Document the application port
EXPOSE 3000

# Start the application
CMD ["node", "server.js"]
