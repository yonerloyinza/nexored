# NEXORED — Ambientes

> Local, staging y producción: puertos, variables, diferencias y verificación.

---

## 1. Resumen

| Ambiente | Propósito | Datos | Acceso |
|----------|-----------|-------|--------|
| **Local** | Desarrollo | Sintéticos/seed | Desarrollador |
| **Staging** | Validación pre-producción | Anonimizados | Equipo |
| **Producción** | Operación real | Reales | Restringido |

---

## 2. Local

### 2.1 Con Docker Compose

```bash
cp .env.example .env
docker compose up -d --build
docker compose ps
```

| Servicio | Host | Contenedor |
|----------|------|------------|
| Backend | `localhost:3010` | `3000` |
| PWA | `localhost:3011` | `3001` |
| PostgreSQL/PostGIS | `localhost:5433` | `5432` |
| Redis | `localhost:6380` | `6379` |
| RustFS S3 | `localhost:9002` | `9000` |
| RustFS Console | `localhost:9003` | `9001` |
| Nginx | `localhost:80/443` | `80/443` |

> El backend dentro de la red usa `postgres:5432`, `redis:6379`, `rustfs:9000`. El `.env` local usa los puertos publicados (`5433`, `6380`, `9002`).

### 2.2 Sin Docker

| Servicio | Puerto |
|----------|--------|
| Backend | `3000` |
| PWA | `3001` |
| PostgreSQL | `5432` (o `5433` si usas el contenedor) |
| Redis | `6379` (o `6380`) |

```bash
pnpm install
pnpm --filter @nexored/backend db:generate
docker compose up -d postgres redis rustfs
pnpm --filter @nexored/backend start:dev
pnpm --filter @nexored/pwa-client dev
```

### 2.3 Verificación

```bash
curl http://localhost:3010/api/v1/health
curl http://localhost:3010/api/v1/health/ready
curl http://localhost:3011
```

Swagger: `http://localhost:3010/api/docs` (solo fuera de producción).

### 2.4 Seed

```bash
pnpm --filter @nexored/backend db:seed
```

> El seed debe ser idempotente. No uses datos reales.

---

## 3. Staging

### 3.1 Características

- Misma imagen que producción.
- Base de datos separada; datos anonimizados.
- TLS obligatorio.
- `NODE_ENV=production` para validar CSP y cookies `Secure`.
- Swagger deshabilitado.
- InsForge en proyecto de staging.

### 3.2 Variables mínimas

```bash
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://.../nexored_staging
REDIS_URL=redis://...
JWT_SECRET=<32+ chars>
JWT_REFRESH_SECRET=<32+ chars distinto>
INSFORGE_ENDPOINT=https://...
INSFORGE_API_KEY=...
S3_ENDPOINT=https://...
S3_BUCKET=nexored-staging
FRONTEND_URL=https://staging.nexored.app
```

### 3.3 Deploy

- Push a `develop` dispara el pipeline.
- Migraciones con `prisma migrate deploy`.
- Smoke test: `/health`, login, crear orden, ver ticket.

---

## 4. Producción

### 4.1 Requisitos

- TLS terminado en Nginx/balanceador.
- Secretos en Doppler/1Password/Vault, nunca en el repo.
- Backups automáticos y restore probado.
- RLS activa (cuando esté implementada).
- Rate limit y WAF.
- Observabilidad con alertas.

### 4.2 Variables

| Variable | Obligatoria | Nota |
|----------|-------------|------|
| `DATABASE_URL` | Sí | SSL en producción |
| `REDIS_URL` | Sí | |
| `JWT_SECRET` | Sí | ≥ 32 chars, rotable |
| `JWT_REFRESH_SECRET` | Sí | Distinto de `JWT_SECRET`; hoy no se usa (deuda) |
| `INSFORGE_ENDPOINT` | Sí | |
| `INSFORGE_API_KEY` | Sí | |
| `S3_ENDPOINT` / `S3_*` | Sí | R2 o RustFS |
| `FRONTEND_URL` | Sí | Allowlist CORS |
| `SENTRY_DSN` | Recomendada | No implementado |

### 4.3 Deploy

- Tag `v*` + aprobación manual.
- `prisma migrate deploy` antes de levantar la nueva versión.
- Rolling deploy; health check obligatorio.
- Rollback: imagen anterior + migración compatible hacia atrás.

---

## 5. Diferencias Clave

| Aspecto | Local | Staging | Producción |
|---------|-------|---------|------------|
| `NODE_ENV` | `development` | `production` | `production` |
| Swagger | Sí | No | No |
| CSP | Deshabilitada | Por defecto | Por defecto |
| Cookies `Secure` | No | Sí | Sí |
| Datos | Seed | Anonimizados | Reales |
| Backups | No | Diarios | Diarios + PITR |
| RLS | No | No | Pendiente |
| Logs | Consola | JSON | JSON + retención |

---

## 6. Matriz de Riesgo por Ambiente

| Riesgo | Local | Staging | Producción |
|--------|-------|---------|------------|
| Pérdida de datos | Bajo | Medio | Alto |
| Exposición de PII | Bajo | Medio | Alto |
| Deploy roto | Bajo | Medio | Alto |
| Costo | Bajo | Medio | Alto |

---

## 7. Checklist de Promoción

- [ ] Migraciones probadas en staging.
- [ ] `pnpm build` y `pnpm typecheck` verdes.
- [ ] Tests E2E verdes.
- [ ] Variables de entorno configuradas.
- [ ] Secretos rotados si aplica.
- [ ] Backup reciente.
- [ ] Plan de rollback.
- [ ] Smoke test post-deploy.

---

## 8. Problemas Conocidos

| # | Problema | Impacto |
|---|----------|---------|
| 1 | `.env.example` usa `PORT=3010` y `API_URL=3000` | Confusión local |
| 2 | Comentario “BullMQ” en `.env.example` sin BullMQ | Expectativa incorrecta |
| 3 | Sin ambiente de staging provisionado | No se puede validar pre-producción |
| 4 | Sin backups automatizados documentados | Riesgo operativo |
| 5 | Sin RLS en producción | Aislamiento solo por aplicación |

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: DevOps — NEXORED
