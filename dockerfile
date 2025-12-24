FROM node:20-alpine

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm install

# Copy project files
COPY . .

# Build Vite app
RUN npm run build

# Install static server
RUN npm install -g serve

EXPOSE 5173

# Serve production build
CMD ["serve", "-s", "dist", "-l", "5173"]
