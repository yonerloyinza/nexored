#!/bin/bash
# ============================================
# NEXORED — Deploy Script (Production)
# ============================================
set -e

echo "🚀 Deploying NEXORED to Production..."
echo "Time: $(date)"
echo ""

# Check prerequisites
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed"
    exit 1
fi

# Build images
echo "📦 Building Docker images..."
docker build -t nexored/backend:latest -f legacy/nestjs-backend/Dockerfile legacy/nestjs-backend
docker build -t nexored/pwa:latest -f apps/pwa-client/Dockerfile apps/pwa-client
docker build -t nexored/admin:latest -f apps/admin-panel/Dockerfile apps/admin-panel

# Push to registry (if configured)
if [ -n "$DOCKER_REGISTRY" ]; then
    echo "📤 Pushing images to $DOCKER_REGISTRY..."
    docker tag nexored/backend:latest $DOCKER_REGISTRY/nexored/backend:latest
    docker tag nexored/pwa:latest $DOCKER_REGISTRY/nexored/pwa:latest
    docker tag nexored/admin:latest $DOCKER_REGISTRY/nexored/admin:latest
    docker push $DOCKER_REGISTRY/nexored/backend:latest
    docker push $DOCKER_REGISTRY/nexored/pwa:latest
    docker push $DOCKER_REGISTRY/nexored/admin:latest
fi

# Deploy with docker compose
echo "🚀 Deploying to production..."
export NODE_ENV=production
export TAG=latest
docker compose -f docker-compose.prod.yml up -d

# Wait for health checks
echo "⏳ Waiting for services to be healthy..."
sleep 10

# Run migrations
echo "🗄️ Running migrations..."
docker compose -f docker-compose.prod.yml exec -T backend npx prisma migrate deploy

# Health check
echo "🏥 Checking health..."
curl -f http://localhost:3000/api/v1/health || exit 1
curl -f http://localhost:3001 || exit 1

echo ""
echo "✅ Production deployment complete!"
echo "  Backend: https://api.nexored.app"
echo "  PWA:     https://nexored.app"
echo "  Admin:   https://admin.nexored.app"
SCHEMA_EOF
chmod +x deploy/deploy.sh