# Stage 1: Build
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Stage 2: Production
FROM node:20-alpine

WORKDIR /app

# Copy package files and install ALL dependencies (tsx is needed at runtime)
COPY package.json package-lock.json ./
RUN npm ci

# Copy built application from build stage
COPY --from=build /app/src ./src
COPY --from=build /app/tsconfig.json ./

EXPOSE 5000

CMD ["npx", "tsx", "src/server.ts"]
