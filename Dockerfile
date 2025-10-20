# Multi-stage build for AI Grader

# Stage 1: Build frontend
FROM node:14 AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Build backend
FROM node:14 AS backend-build
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install
COPY backend/ ./

# Stage 3: Python AI engine
FROM python:3.9-slim AS ai-engine
WORKDIR /app/ai-engine
COPY ai-engine/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY ai-engine/ ./

# Final stage: Combine all
FROM node:14
WORKDIR /app

# Copy built frontend
COPY --from=frontend-build /app/frontend/build ./frontend/build

# Copy backend
COPY --from=backend-build /app/backend ./

# Copy AI engine
COPY --from=ai-engine /app/ai-engine ./ai-engine

# Copy environment and other files
COPY .env ./
COPY database/ ./database/

# Expose ports
EXPOSE 3000 5000 8000

# Start all services (in production, use a process manager like PM2)
CMD ["sh", "-c", "cd ai-engine && python app.py & cd .. && npm start & serve -s frontend/build -l 3000"]
