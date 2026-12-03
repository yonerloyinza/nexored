# NEXORED — Plan de Implementación Atómico

> Backlog accionable del backend Go. Sustituye el plan anterior que declaraba "backend 95 %".
>
> Versión: 2.0.0 | Fecha: 2026-12-02
> Etapas: ver [`ROADMAP.md`](ROADMAP.md). Reglas: ver [`AGENTS.md`](../AGENTS.md).

---

## 1. Estado de Partida

| Elemento | Estado |
|---|---|
| Backend Go | No existe (`go.mod` ausente) |
| Backend NestJS | Legado congelado, ~130 rutas, 5 specs + 1 e2e |
| Contratos OpenAPI | No existen como archivo |
| Ledger informativo | No existe |
| Observabilidad | No existe |
| Documentación | Reescrita para Go + VictoriaMetrics |

**Decisión:** reescritura limpia. No se porta código NestJS; se usan sus contratos y su esquema como referencia.

---

## 2. Etapa 0 — Reset y Contratos

> **Estado 2026-12-03:** T0.1 implementado y verificado; **pendiente de validación humana**. No marcar como completado hasta el visto bueno.

### T0.1 — Scaffold del backend

- [ ] Resolver ubicación del legado NestJS (propuesta: mover `apps/backend/` a `legacy/nestjs-backend/`). Requiere aprobación humana.
- [ ] Crear `apps/backend/go.mod` (`module github.com/yonerloyinza/nexored/backend`).
- [ ] Crear layout `cmd/api`, `cmd/worker`, `internal/platform`, `api/`, `migrations/`, `test/`.
- [ ] Crear `Makefile` con `build`, `test`, `lint`, `migrate`, `run`.
- [ ] Crear `.golangci.yml`.
- [ ] Crear `Dockerfile` multi-stage.
- [ ] `go build ./...` pasa con un `main.go` mínimo.

**Archivos:** `apps/backend/go.mod`, `apps/backend/cmd/api/main.go`, `apps/backend/Makefile`, `apps/backend/.golangci.yml`, `apps/backend/Dockerfile`.

### T0.2 — OpenAPI v1

- [ ] Crear `apps/backend/api/openapi.yaml` con los recursos de `API_SPEC.md`.
- [ ] Definir esquemas de error, paginación, auth e idempotencia.
- [ ] Validar con `spectral`.
- [ ] Generar tipos con `oapi-codegen`.
- [ ] Test que compara rutas registradas vs contrato.

**Criterio:** `make openapi-lint` y `make openapi-generate` verdes.

### T0.3 — Matriz de roles y scopes

- [ ] Documentar roles: `owner`, `cashier`, `agent`, `courier`, `dispatcher`, `driver`, `platform`.
- [ ] Documentar scopes: `business:read/write`, `orders:read/write`, `ledger:read/write`, `transport:read/write`, `admin:*`.
- [ ] Crear tabla de permisos por endpoint.
- [ ] Validar con el humano.

**Archivo:** `docs/SECURITY_AND_AUDIT.md` (sección de matriz).

### T0.4 — Aprobación del modelo contable

- [ ] Revisar `docs/ACCOUNTING_MODEL.md` §12 (decisiones pendientes).
- [ ] Confirmar rename wallet → cuenta corriente.
- [ ] Confirmar doble confirmación y evidencia.
- [ ] Confirmar multi-moneda sin conversión.
- [ ] Confirmar prohibición de confirmación offline.

**Criterio:** decisiones marcadas como aprobadas o corregidas.

---

## 3. Etapa 1 — Fundación

### 3.1 Plataforma

#### T1.1 — Config y arranque

- [ ] `internal/platform/config`: carga por env, validación, defaults.
- [ ] `internal/platform/logger`: `slog` JSON con campos de correlación.
- [ ] `internal/platform/httpserver`: Gin, timeouts, graceful shutdown.
- [ ] `internal/platform/errors`: errores tipados + envelope.
- [ ] `internal/platform/clock`: interfaz inyectable.
- [ ] `internal/platform/ids`: UUID v7.

#### T1.2 — Base de datos

- [ ] `internal/platform/db`: pool PostgreSQL, health check, métricas.
- [ ] Migración `0001_init.sql` con extensiones y tablas base.
- [ ] Runner de migraciones (`golang-migrate`).
- [ ] Seed de desarrollo idempotente.

#### T1.3 — Redis y colas

- [ ] `internal/platform/redis`: cliente, health, métricas.
- [ ] `internal/platform/queue`: Asynq server/client.
- [ ] Job de prueba `ping` con métricas.

#### T1.4 — Middleware

- [ ] Recovery, request ID, access log.
- [ ] CORS allowlist.
- [ ] Rate limit por IP y por usuario.
- [ ] Timeout por request.
- [ ] Auth middleware.
- [ ] Tenant middleware.
- [ ] Idempotencia middleware.

### 3.2 Auth

#### T1.5 — InsForge JWT

- [ ] Verificador JWKS con caché y rotación.
- [ ] Claims: `sub`, `email`, `phone`, `roles`, `exp`, `iss`, `aud`.
- [ ] Fallback local argon2id (solo `APP_ENV=development`).
- [ ] Tests de token válido/expirado/firma inválida.

#### T1.6 — Sesiones y refresh

- [ ] `device_sessions` con familia y hash.
- [ ] Rotación de refresh.
- [ ] Detección de reuso y revocación de familia.
- [ ] `logout` y `logout-all`.
- [ ] Tests de reuso.

#### T1.7 — OTP y magic link

- [ ] `otp_codes` con hash, TTL, intentos.
- [ ] Rate limit por identificador.
- [ ] `magic_links` de un solo uso.
- [ ] Proveedor SMS/email abstracto + fake en tests.

### 3.3 Tenancy

#### T1.8 — Businesses y members

- [ ] CRUD de `businesses`.
- [ ] `business_members` con roles y estados.
- [ ] Invitaciones.
- [ ] `GET /me/businesses`, `GET /me/scopes`.

#### T1.9 — RLS y tenant context

- [ ] `SET LOCAL app.current_business_id` / `app.current_driver_id`.
- [ ] Policies RLS en tablas de negocio.
- [ ] Rol de app sin `BYPASSRLS`.
- [ ] Tests de aislamiento.

#### T1.10 — RBAC

- [ ] Matriz de permisos.
- [ ] Guard por endpoint.
- [ ] Guard por recurso.
- [ ] Tests de `403` y `404`.

### 3.4 Confiabilidad

#### T1.11 — Idempotencia global

- [ ] `idempotency_keys` con `request_hash`.
- [ ] Middleware en mutaciones.
- [ ] Respuesta cacheada.
- [ ] `409` en body distinto.

#### T1.12 — Outbox

- [ ] `outbox_events`.
- [ ] Worker que publica y marca.
- [ ] Reintentos con backoff.
- [ ] Métricas de backlog.

#### T1.13 — Audit log

- [ ] `security_events`.
- [ ] Registro de login, reuso, scope denegado, acción admin.
- [ ] Sin PII en metadata.

### 3.5 Observabilidad

#### T1.14 — VictoriaMetrics stack

- [ ] `docker-compose.observability.yml` con:
  - VictoriaMetrics `8428`
  - vmagent `8429`
  - VictoriaLogs `9428`
  - vlagent `9429`
  - VictoriaTraces `10428`
  - vtagent `10429`
  - vmalert `8880`
  - vmauth `8427`
  - Alertmanager `9093`
- [ ] Volúmenes persistentes.
- [ ] Health checks.
- [ ] Documentar puertos en `ENVIRONMENTS.md`.

#### T1.15 — Instrumentación Go

- [ ] OTel SDK: resource `service.name`, `deployment.environment`.
- [ ] Trazas OTLP → vtagent.
- [ ] Logs JSON → stdout (vlagent los recoge).
- [ ] `/metrics` en formato Prometheus para vmagent.
- [ ] Spans en HTTP, DB, Redis, S3, jobs.
- [ ] `trace_id` en logs.

#### T1.16 — Dashboards y alertas

- [ ] Dashboard RED: rate, errors, duration.
- [ ] Dashboard USE: CPU, memoria, DB pool, Redis.
- [ ] Reglas `vmalert`:
  - 5xx > 1 %
  - p95 > 300 ms
  - DB/Redis caídos
  - cola atascada
  - ledger descuadrado
- [ ] Alertmanager con receptor de prueba.
- [ ] Test de alerta disparada.

### 3.6 CI/CD

- [ ] Workflow: lint, unit, integration, contract, build, security.
- [ ] `govulncheck`.
- [ ] Trivy en imagen.
- [ ] Cache de módulos Go.
- [ ] Publicación de imagen en tag.

**Criterio de salida Etapa 1:** login + refresh + aislamiento cross-tenant + health + CI verde + traza visible en VictoriaTraces + alerta de prueba.

---

## 4. Etapa 2 — Ledger Informativo

### T2.1 — Esquema

- [ ] Migración `0002_ledger.sql` con las 9 tablas.
- [ ] Triggers de inmutabilidad y balance diferido.
- [ ] Índices y uniques.
- [ ] Tests de constraint.

### T2.2 — Dominio

- [ ] `ledger.Account`, `Transaction`, `Entry`.
- [ ] `Poster` con `Post(ctx, tx)`.
- [ ] Validación de moneda y balance.
- [ ] Reverso.
- [ ] Idempotencia.

### T2.3 — Estados de cuenta

- [ ] Generación por período.
- [ ] Opening/closing balance.
- [ ] Aging.
- [ ] PDF.

### T2.4 — Pagos externos

- [ ] Registro con evidencia.
- [ ] Confirmación.
- [ ] Disputa.
- [ ] Anulación.
- [ ] Asiento al confirmar.

### T2.5 — Descuentos y ajustes

- [ ] Tipos y motivos.
- [ ] Autorización.
- [ ] Asiento.
- [ ] Reverso.

### T2.6 — Cierres

- [ ] Corte de caja.
- [ ] Cierre de período.
- [ ] Reapertura auditada.
- [ ] Rechazo de movimientos post-cierre.

### T2.7 — Freno por deuda

- [ ] Cálculo de deuda vencida.
- [ ] `paused_debt`.
- [ ] Override auditado.
- [ ] Notificación previa.

### T2.8 — Comisiones +30 %

- [ ] Cálculo en unidades menores.
- [ ] Redondeo único.
- [ ] Asiento de venta.
- [ ] Reporte de transparencia.

### T2.9 — Tests

- [ ] Invariantes.
- [ ] Concurrencia (`-race`, 100 goroutines).
- [ ] Idempotencia.
- [ ] Reversos.
- [ ] Cierres.
- [ ] Multi-moneda.

**Criterio de salida Etapa 2:** venta → asiento → estado de cuenta → pago externo → conciliación, sin descuadres.

---

## 5. Etapa 3 — Comercio

- [ ] Catálogo polimórfico + validación por tipo.
- [ ] Stock, variantes, TTL, `stock_events`.
- [ ] Orders + state machine + `order_events`.
- [ ] QR firmado + scan + PIN.
- [ ] Pago externo informativo.
- [ ] Tickets públicos + PDF + magic link.
- [ ] Agent landings + promoted items + appointments.
- [ ] Notificaciones transaccionales.
- [ ] Tests E2E de los 2 flujos.

---

## 6. Etapa 4 — Transporte

- [ ] Vehicles, trips, stops, capacity.
- [ ] Bookings, boarding, alighting, no-show, cancel, transfer.
- [ ] Parcels, tracking, custody, COD.
- [ ] Agent network N:M + permissions.
- [ ] Cascada de comisiones real.
- [ ] Trip messages, terminal alerts, broadcast.
- [ ] GPS + PostGIS + ETA.
- [ ] Reviews 360°.
- [ ] Transbordo atómico.
- [ ] Manifiesto y operación de chófer.
- [ ] Tests de capacidad y cascada.

---

## 7. Etapa 5 — Offline y Caja

- [ ] `POST /sync/batch` + `GET /sync/changes`.
- [ ] Dedup y conflictos.
- [ ] QR Ed25519 offline.
- [ ] Cola GPS.
- [ ] `offline-pack`.
- [ ] SMS fallback.
- [ ] Cortes de caja y conciliación COD.
- [ ] Cierre de sesión con sync pendiente.
- [ ] Caos offline.

---

## 8. Etapa 6 — Admin, Reportes y Growth

- [ ] Backoffice de disputas y fraude.
- [ ] Dashboards.
- [ ] Exportaciones.
- [ ] Suscripciones informativas.
- [ ] Analítica de landings.
- [ ] API B2B y webhooks.
- [ ] Cupones y referidos sin saldo retirable.

---

## 9. Etapa 7 — Hardening

- [ ] Carga k6.
- [ ] Auditoría de seguridad.
- [ ] RLS tests.
- [ ] Backups/PITR.
- [ ] DR.
- [ ] Staging → producción.
- [ ] Runbooks.
- [ ] SLOs y alertas finales.
- [ ] Cutover y rollback.

---

## 10. Orden de Ejecución Inmediato

1. **T0.1** Scaffold.
2. **T0.2** OpenAPI v1.
3. **T0.3** Matriz de roles.
4. **T0.4** Aprobación contable.
5. **T1.1–T1.4** Plataforma.
6. **T1.5–T1.7** Auth.
7. **T1.8–T1.10** Tenancy.
8. **T1.11–T1.13** Confiabilidad.
9. **T1.14–T1.16** Observabilidad.
10. **T1.17** CI/CD.

Cada tarea se implementa, testea y valida con el humano antes de la siguiente.

---

**Última actualización**: 2026-12-02
**Versión**: 2.0.0
**Owner**: Principal Engineer — NEXORED
