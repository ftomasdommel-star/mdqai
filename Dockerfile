# MdqAi Full-Stack Application Dockerfile (Combined)
# NOTE: This project has been split into separate Dockerfiles:
#   - backend/Dockerfile  - For backend-only builds
#   - frontend/Dockerfile - For frontend-only builds
#
# This file builds the entire full-stack application.
# Base image required for grok build support
FROM node:22.21.1-bookworm

# Set working directory
WORKDIR /testbed

# Copy the entire project
COPY . .

# Install backend dependencies with locked versions if available
WORKDIR /testbed/backend
RUN if [ -f "package-lock.json" ]; then \
        echo "Backend: Found package-lock.json, running npm ci..." && \
        npm ci; \
    elif [ -f "package.json" ]; then \
        echo "Backend: No package-lock.json found, running npm install..." && \
        npm install; \
    else \
        echo "Backend: No package.json found, skipping dependency installation"; \
    fi

# Install frontend dependencies with locked versions if available
WORKDIR /testbed/frontend
RUN if [ -f "package-lock.json" ]; then \
        echo "Frontend: Found package-lock.json, running npm ci..." && \
        npm ci; \
    elif [ -f "package.json" ]; then \
        echo "Frontend: No package-lock.json found, running npm install..." && \
        npm install; \
    else \
        echo "Frontend: No package.json found, skipping dependency installation"; \
    fi

# Build the frontend (only if package.json exists and has build script)
RUN if [ -f "package.json" ] && grep -q '"build"' package.json; then \
        echo "Building frontend..." && \
        npm run build; \
    else \
        echo "Skipping build step - no build script found"; \
    fi

# Return to testbed root
WORKDIR /testbed

# Set permissions as required
RUN chmod -R 777 /testbed
