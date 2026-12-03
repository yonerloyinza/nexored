# NEXORED — Ambientes

> Local, staging y producción: servicios, puertos, variables, diferencias y verificación.
>
> **Estado:** documento objetivo para el backend Go. Los comandos de backend aplican a partir de la Etapa 1.

---

## 1. Resumen

| Ambiente | Propósito | Datos | Acceso |
|---|---|---|---|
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
|---|---|---|
| Backend API | `localhost:3010` | `3000` |
| Backend Worker | — | — |
| PWA | `localhost:3011` | `3001` |
| Admin | `localhost:3012` | `3002` |
| PostgreSQL/PostGIS | `localhost:5433` | `5432` |
| Redis | `localhost:6380` | `6379` |
| RustFS S3 | `localhost:9002` | `9000` |
| RustFS Console | `localhost:9003` | `9001` |
| Traefik/Nginx | `localhost:80/443` | `80/443` |

> El backend dentro de la red usa `postgres:5432`, `redis:6379`, `rustfs:9000`. El `.env` local usa los puertos publicados (`5433`, `6380`, `9002`).

### 2.2 Observabilidad local

> El archivo se crea en la Etapa 1. Los puertos de abajo son el contrato.

```bash
docker compose -f docker-compose.observability.yml up -d
```

| Servicio | URL local | Puerto |
|---|---|---|
| VictoriaMetrics | `http://localhost:8428` | 8428 |
| vmagent | `http://localhost:8429` | 8429 |
| VictoriaLogs | `http://localhost:9428` | 9428 |
| vlagent | `http://localhost:9429` | 9429 |
| VictoriaTraces | `http://localhost:10428` | 10428 |
| vtagent | `http://localhost:10429` | 10429 |
| vmalert | `http://localhost:8880` | 8880 |
| vmauth | `http://localhost:8427` | 8427 |
| Alertmanager | `http://localhost:9093` | 9093 |

Consultas rápidas:

```bash
# Métricas
curl 'http://localhost:8428/api/v1/query?query=up'

# Logs (LogsQL)
curl 'http://localhost:9428/select/logsql/query' -d 'query=service.name:"nexored-api"'

# Trazas
curl 'http://localhost:10428/select/traces/query' -d 'query=service.name:"nexored-api"'
```

### 2.3 Sin Docker

| Servicio | Puerto |
|---|---|
| Backend API | `3000` |
| PWA | `3001` |
| Admin | `3002` |
| PostgreSQL | `5432` (o `5433` si usas el contenedor) |
| Redis | `6379` (o `6380`) |

```bash
# Infraestructura
docker compose up -d postgres redis rustfs

# Backend
cd apps/backend
make migrate-up
make run

# Frontends
pnpm --filter @nexored/pwa-client dev
pnpm --filter @nexored/admin-panel dev
```

### 2.4 Verificación

```bash
curl http://localhost:3010/api/v1/health/live
curl http://localhost:3010/api/v1/health/ready
curl http://localhost:3010/api/v1/version
curl http://localhost:3011
```

OpenAPI/Swagger: `http://localhost:3010/api/docs` (solo fuera de producción).

### 2.5 Seed

```bash
cd apps/backend
make seed
```

> El seed debe ser idempotente. No uses datos reales.

---

## 3. Staging

### 3.1 Características

- Misma imagen que producción.
- Base de datos separada; datos anonimizados.
- TLS obligatorio.
- `APP_ENV=staging`; cookies `Secure`.
- Swagger deshabilitado.
- InsForge en proyecto de staging.
- VictoriaStack con retención reducida.

### 3.2 Variables mínimas

```bash
APP_ENV=staging
PORT=3000
DATABASE_URL=postgresql://.../nexored_staging
REDIS_URL=redis://...
JWT_ACCESS_SECRET=<32+ chars>
JWT_REFRESH_SECRET=<32+ chars distinto>
INSFORGE_ENDPOINT=https://...
INSFORGE_API_KEY=...
S3_ENDPOINT=https://...
S3_BUCKET=nexored-staging
FRONTEND_URL=https://staging.nexored.app
OTEL_EXPORTER_OTLP_ENDPOINT=http://vtagent:10429
VICTORIALOGS_URL=http://vlagent:9429
VICTORIAMETRICS_URL=http://victoriametrics:8428
```

### 3.3 Deploy

- Push a `develop` dispara el pipeline.
- Migraciones con `make migrate-up` (idempotente).
- Smoke test: `/health`, login, crear orden, registrar pago, ver estado de cuenta.

---

## 4. Producción

### 4.1 Requisitos

- TLS terminado en Traefik.
- Secretos en Vault/1Password/Doppler, nunca en el repo.
- Backups automáticos y restore probado.
- RLS activa y testeada.
- Rate limit y WAF.
- Observabilidad con alertas (`vmalert` + Alertmanager).
- `vmauth` como entrada única a VictoriaStack.

### 4.2 Variables

| Variable | Obligatoria | Nota |
|---|---|---|
| `DATABASE_URL` | Sí | SSL en producción |
| `REDIS_URL` | Sí | |
| `JWT_ACCESS_SECRET` | Sí | ≥ 32 chars, rotable |
| `JWT_REFRESH_SECRET` | Sí | Distinto del access |
| `INSFORGE_ENDPOINT` | Sí | |
| `INSFORGE_API_KEY` | Sí | |
| `S3_ENDPOINT` / `S3_*` | Sí | R2 o RustFS |
| `FRONTEND_URL` | Sí | Allowlist CORS |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | Sí | `vtagent:10429` |
| `VICTORIALOGS_URL` | Sí | `vlagent:9429` |
| `VICTORIAMETRICS_URL` | Sí | `victoriametrics:8428` |
| `ALERTMANAGER_URL` | Recomendada | `alertmanager:9093` |

### 4.3 Deploy

- Tag `v*` + aprobación manual.
- `make migrate-up` antes de levantar la nueva versión.
- Rolling deploy; health check obligatorio.
- Rollback: imagen anterior + migración reversible o forward-fix.

### 4.4 Observabilidad en producción

| Señal | Endpoint interno | Retención |
|---|---|---|
| Métricas | `victoriametrics:8428` | 90 días |
| Logs | `victorialogs:9428` | 30 días |
| Trazas | `victoriatraces:10428` | 7 días |
| Alertas | `vmalert:8880` → `alertmanager:9093` | — |
| UI | `vmauth:8427` → vmui | — |

**Regla:** `/metrics` no se expone a internet; solo vmagent lo scrapea.

---

## 5. Diferencias entre Ambientes

| Aspecto | Local | Staging | Producción |
|---|---|---|---|
| Datos | Seed | Anonimizados | Reales |
| TLS | No | Sí | Sí |
| Swagger | Sí | No | No |
| RLS | Opcional | Sí | Sí |
| Backups | No | Diario | PITR |
| Observabilidad | Completa local | Retención reducida | Completa |
| Alertas | Consola | Slack/email | Slack/email/SMS |
| Rate limit | Relajado | Producción | Producción |

---

## 6. Secretos

- Nunca en `docker-compose.yml` ni en el repo.
- `.env` solo local, ignorado por git.
- Rotación: JWT, InsForge, S3, claves Ed25519.
- `kid` para rotar QR sin invalidar todos los emitidos.

---

## 7. Checklist de Ambiente

- [ ] Variables obligatorias definidas.
- [ ] Migraciones aplicadas.
- [ ] Health `live` y `ready` verdes.
- [ ] Traza visible en VictoriaTraces.
- [ ] Log con `trace_id` visible en VictoriaLogs.
- [ ] Métrica `up` visible en VictoriaMetrics.
- [ ] Alerta de prueba disparada.
- [ ] Backup reciente y restore probado.
- [ ] RLS activa.
- [ ] CORS allowlist correcta.

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Operaciones — NEXORED
