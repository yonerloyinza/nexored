# NEXORED — Deployment Guide

## Overview

This directory contains deployment scripts for staging and production environments.

## Files

| File | Description |
|------|-------------|
| `deploy.sh` | Main deployment script (staging or production) |
| `docker-compose.prod.yml` | Production Docker Compose configuration |
| `nginx.conf` | Nginx reverse proxy configuration |

## Quick Start

### Deploy to Staging

```bash
export DOCKER_REGISTRY="ghcr.io/your-org"
export TAG="staging"
./deploy/deploy.sh staging
```

### Deploy to Production

```bash
export DOCKER_REGISTRY="ghcr.io/your-org"
export TAG="latest"
./deploy/deploy.sh production
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DOCKER_REGISTRY` | Docker registry URL | Yes |
| `TAG` | Image tag (staging/latest) | Yes |
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `REDIS_URL` | Redis connection string | Yes |
| `JWT_SECRET` | JWT signing secret | Yes |
| `JWT_REFRESH_SECRET` | JWT refresh secret | Yes |
| `MAGIC_LINK_SECRET` | Magic link signing secret | Yes |
| `S3_ENDPOINT` | RustFS S3 API endpoint | Yes |
| `S3_ACCESS_KEY` | S3 access key | Yes |
| `S3_SECRET_KEY` | S3 secret key | Yes |

## Health Checks

| Service | Endpoint |
|---------|----------|
| Backend | `http://localhost:3010/api/v1/health` |
| PWA | `http://localhost:3001` |
| RustFS | `http://localhost:9002/minio/health/live` |

## Rollback

```bash
# Rollback to previous version
docker compose -f docker-compose.prod.yml down
docker compose -f docker-compose.prod.yml up -d --build

# Or restore from backup
docker compose -f docker-compose.prod.yml exec postgres pg_restore -U nexored -d nexored /backups/nexored.sql
```

## Monitoring

```bash
# View logs
docker compose -f docker-compose.prod.yml logs -f

# Check container status
docker compose -f docker-compose.prod.yml ps

# Resource usage
docker stats