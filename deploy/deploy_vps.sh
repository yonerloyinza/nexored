#!/bin/bash
# ============================================
# NEXORED — Deploy to VPS with Traefik
# VPS: xprad.com | DNS: nexored.xprad.com
# Traefik: /opt/services/traefik/docker-compose.yml
# ============================================
set -e

VPS_HOST="xprad.com"
VPS_USER="root"
VPS_PASS="STfewFnS73LQM2"
REMOTE_DIR="/opt/nexored"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

echo "🚀 Deploying NEXORED to VPS ($VPS_HOST)..."
echo "🌐 URL: https://nexored.xprad.com"
echo "Traefik: /opt/services/traefik"
echo "Time: $(date)"
echo ""

# Check if sshpass is available
if ! command -v sshpass &> /dev/null; then
    echo "❌ sshpass is not installed. Install with: apt-get install sshpass"
    exit 1
fi

# Test SSH connection
echo "🔗 Testing SSH connection..."
sshpass -p "$VPS_PASS" ssh -o StrictHostKeyChecking=no -o ConnectTimeout=10 "$VPS_USER@$VPS_HOST" "echo 'SSH OK'" || {
    echo "❌ SSH connection failed"
    exit 1
}

# Check if Traefik is running
echo "🔍 Checking Traefik..."
sshpass -p "$VPS_PASS" ssh -o StrictHostKeyChecking=no "$VPS_USER@$VPS_HOST" "
    docker ps --filter name=traefik --format '{{.Names}}' | grep -q traefik || exit 1 &&
    echo 'Traefik OK'
" || {
    echo "❌ Traefik is not running. Start it first: cd /opt/services/traefik && docker compose up -d"
    exit 1
}

# Create remote directory
echo "📁 Creating remote directory..."
sshpass -p "$VPS_PASS" ssh -o StrictHostKeyChecking=no "$VPS_USER@$VPS_HOST" "mkdir -p $REMOTE_DIR"

# Transfer necessary files
echo "📦 Transferring files..."
rsync -avz --progress \
    --exclude='node_modules' \
    --exclude='.next' \
    --exclude='dist' \
    --exclude='.git' \
    --exclude='.dart_tool' \
    --exclude='build' \
    --exclude='.env' \
    -e "sshpass -p $VPS_PASS ssh -o StrictHostKeyChecking=no" \
    . "$VPS_USER@$VPS_HOST:$REMOTE_DIR/"

# Build and start on remote
echo "🏗️ Building and starting containers on remote..."
sshpass -p "$VPS_PASS" ssh -o StrictHostKeyChecking=no "$VPS_USER@$VPS_HOST" "
    cd $REMOTE_DIR &&
    docker compose -f docker-compose.prod.yml down || true &&
    docker compose -f docker-compose.prod.yml up -d --build
"

# Wait for health checks
echo "⏳ Waiting for services to be healthy..."
sleep 30

# Health check via Traefik
echo "🏥 Checking health via https://nexored.xprad.com..."
sshpass -p "$VPS_PASS" ssh -o StrictHostKeyChecking=no "$VPS_USER@$VPS_HOST" "
    curl -f https://nexored.xprad.com/api/v1/health || exit 1 &&
    curl -f https://nexored.xprad.com || exit 1 &&
    curl -f https://admin.nexored.xprad.com || exit 1 &&
    echo 'Health OK'
" || {
    echo "❌ Health check failed"
    sshpass -p "$VPS_PASS" ssh -o StrictHostKeyChecking=no "$VPS_USER@$VPS_HOST" "docker compose -f $REMOTE_DIR/docker-compose.prod.yml logs --tail=20"
    exit 1
}

echo ""
echo "✅ Deployment complete!"
echo "  🌐 PWA:    https://nexored.xprad.com"
echo "  🌐 Admin:  https://admin.nexored.xprad.com"
echo "  📡 API:    https://nexored.xprad.com/api"
echo "  📚 Docs:   https://nexored.xprad.com/api/docs"
echo ""
echo "To view logs:"
echo "  ssh root@$VPS_HOST"
echo "  docker compose -f /opt/nexored/docker-compose.prod.yml logs -f"
echo ""
echo "To check Traefik:"
echo "  docker logs traefik"