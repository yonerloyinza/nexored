# NEXORED — Roadmap de Implementación

> **Documento de planificación y seguimiento**
> Versión: 6.0.0 | Fecha: 2026-12-02
> Plan vigente: backend **Go** desde cero. NestJS queda congelado como referencia.

---

## 1. Principios del Roadmap

1. **Fundación antes que features:** sin auth, tenancy, migraciones, idempotencia y observabilidad, todo se reconstruye.
2. **Ledger antes que ventas:** cada venta, comisión y descuento escribe en el libro. Si se deja para después, se migran datos y se pierde la confianza.
3. **Comercio antes que transporte:** el vertical comercial valida auth, tenancy, ledger, orden, PIN, PDF y landing con menor complejidad.
4. **Transporte después:** reutiliza las primitivas y agrega cupos, abordaje, cascada y offline.
5. **Offline después del dominio estable:** sincronizar un dominio que aún cambia genera retrabajo.
6. **Admin y growth al final:** primero operar, luego escalar.
7. **Observabilidad transversal:** VictoriaMetrics se instala en la Etapa 1 y se instrumenta en cada etapa, no al final.

---

## 2. Estado Actual

| Etapa | Alcance | Estado |
|---|---|---|
| 0 | Reset documental, contratos, ADRs | 🟡 En curso |
| 1 | Fundación Go + auth + tenancy + observabilidad | 🔲 Pendiente |
| 2 | Trust layer: ledger informativo | 🔲 Pendiente |
| 3 | Vertical comercio | 🔲 Pendiente |
| 4 | Vertical transporte | 🔲 Pendiente |
| 5 | Campo, offline y caja | 🔲 Pendiente |
| 6 | Admin, reportes y growth | 🔲 Pendiente |
| 7 | Hardening y lanzamiento | 🔲 Pendiente |

**Estado del código:** no existe `go.mod` ni código Go. `apps/backend/` es NestJS legado (23 módulos, ~130 rutas, 11.319 líneas) y **no se porta tal cual**.

---

## 3. Etapas

### Etapa 0 — Reset y Contratos (1 semana)

**Objetivo:** una sola fuente de verdad y contratos aprobados antes de escribir código.

- [x] Declarar Go como backend oficial y congelar NestJS.
- [x] Actualizar `AGENTS.md` con stack, ledger informativo, VictoriaMetrics y reglas Cuba.
- [x] Reescribir `ROADMAP.md`, `PROJECT_STATE.md`, `ARCHITECTURE.md`.
- [x] Crear `docs/ACCOUNTING_MODEL.md`.
- [x] Actualizar `API_SPEC.md`, `DATABASE.md`, `TESTING.md`, `IMPLEMENTATION_PLAN.md`, `README.md`.
- [x] ADRs: `0005-go-backend`, `0006-informational-ledger`, `0007-victoriametrics-observability`, `0008-auth-sessions-devices`, `0009-offline-signed-qr`, `0010-no-payment-gateways`, `0011-contract-first`.
- [ ] Crear `apps/backend/api/openapi.yaml` v1 con todos los recursos del §4.
- [ ] Definir matriz de roles/scopes (`business_id`, `driver_id`, `trip_id`).
- [ ] Aprobar el modelo contable y la matriz de permisos con el humano.
- [ ] Decidir ubicación del legado NestJS antes de crear Go en `apps/backend/` (propuesta: `legacy/nestjs-backend/`).
- [ ] Crear `apps/backend/` con `go.mod`, layout y `Makefile` (sin lógica de negocio).

**Criterio de salida:** documentación consistente, OpenAPI aprobado, sin contradicciones entre docs y plan.

---

### Etapa 1 — Fundación (2 semanas)

**Objetivo:** un binario Go que arranca, autentica, aísla tenants y emite métricas, logs y trazas.

#### 1A. Plataforma
- [ ] Layout `cmd/api`, `cmd/worker`, `internal/platform/*`.
- [ ] Config por entorno (env + validación al arranque).
- [ ] Logger JSON (`slog`) con `trace_id`, `request_id`, `tenant_id`.
- [ ] Middleware: recovery, request ID, CORS allowlist, rate limit, timeout.
- [ ] Errores tipados + envelope de error estable.
- [ ] PostgreSQL + GORM + pool tuning; Redis.
- [ ] Migrador SQL propio (`golang-migrate` o equivalente) y primera migración.
- [ ] Health: `/health/live`, `/health/ready`, `/health/startup`.
- [ ] Graceful shutdown.

#### 1B. Auth y tenancy
- [ ] Verificación JWT de InsForge (JWKS + caché + rotación).
- [ ] Fallback local argon2id **solo desarrollo**.
- [ ] Refresh token con familia, hash, rotación y detección de reuso.
- [ ] Sesiones y dispositivos (`device_sessions`).
- [ ] OTP y magic link.
- [ ] `users`, `businesses`, `business_members`, RBAC.
- [ ] Tenant context por request + `SET LOCAL` + RLS.
- [ ] Matriz de scopes y guard por recurso.
- [ ] Audit log de seguridad.

#### 1C. Confiabilidad
- [ ] `idempotency_keys` global + middleware en mutaciones.
- [ ] Transactional outbox + worker Asynq.
- [ ] Feature flags básicos.
- [ ] CI: build, test, lint, vulncheck, docker.

#### 1D. Observabilidad (VictoriaMetrics)
- [ ] `docker-compose.observability.yml` con VictoriaMetrics, VictoriaLogs, VictoriaTraces, vmagent, vlagent, vtagent, vmalert, vmauth.
- [ ] OTel SDK en Go: trazas OTLP → vtagent → VictoriaTraces.
- [ ] Logs JSON → vlagent → VictoriaLogs.
- [ ] `/metrics` Prometheus → vmagent → VictoriaMetrics.
- [ ] Dashboard base (vmui o Grafana opcional): latencia, errores, saturación, DB, Redis, colas.
- [ ] Reglas `vmalert` + Alertmanager: 5xx, latencia p95, cola atascada, DB caída.
- [ ] `vmauth` como entrada única y documentación de puertos.

**Criterio de salida:** login + refresh + aislamiento cross-tenant + health + CI verde + traza visible end-to-end en VictoriaTraces.

---

### Etapa 2 — Trust Layer: Ledger Informativo (3 semanas)

**Objetivo:** que proveedor, gestor y mensajero vean el mismo número y puedan auditarlo.

- [ ] `ledger_accounts`, `ledger_transactions`, `ledger_entries` (append-only).
- [ ] Invariantes: débito = crédito, sin saldo negativo no justificado, idempotencia.
- [ ] `statements` con saldo inicial, movimientos, saldo final y aging.
- [ ] `payment_records` con evidencia y doble confirmación.
- [ ] `discounts` con motivo, alcance y autorizador.
- [ ] `ledger_disputes` con evidencia y resolución.
- [ ] `cash_closings` por turno.
- [ ] `period_closes` con reapertura auditada.
- [ ] Límite de crédito y freno por deuda (`paused_debt`, “pausado por deuda”).
- [ ] Fórmula +30 % y cascada de comisiones integradas al ledger.
- [ ] Reporte de transparencia: venta → comisión → liquidación.
- [ ] Exportación CSV/PDF para contador externo.
- [ ] Tests de concurrencia, idempotencia, reversos y cierres.

**Criterio de salida:** venta simulada → asiento → estado de cuenta → pago externo → conciliación, sin descuadres.

---

### Etapa 3 — Vertical Comercio (3 semanas)

- [ ] Businesses, members, invitaciones y RBAC fino.
- [ ] Catálogo polimórfico: `physical_product`, `ticket_passage`, `restaurant_promo`.
- [ ] Stock, variantes, TTL y `stock_events`.
- [ ] Orders + state machine + `order_events`.
- [ ] Scan de recogida/entrega, PIN y QR firmado.
- [ ] Pagos externos informativos y cierre de orden.
- [ ] Tickets públicos + PDF + magic link.
- [ ] Agent landings, ítems promovidos y citas.
- [ ] Notificaciones transaccionales.

**Criterio de salida:** negocio → ítem → orden → PIN → asiento → PDF → landing, punta a punta.

---

### Etapa 4 — Vertical Transporte (4 semanas)

- [ ] Vehicles, trips, stops, capacity.
- [ ] Bookings, boarding, alighting, no-show, cancel, transfer.
- [ ] Parcels, tracking, custody y COD informativo.
- [ ] Agent network N:M + `trip_agent_permissions`.
- [ ] Cascada de comisiones real (fixed/percentage/tiered/hybrid) + ledger.
- [ ] Trip messages, terminal alerts, broadcast.
- [ ] GPS + PostGIS + ETA.
- [ ] Reviews 360°.
- [ ] Transbordo atómico.
- [ ] Manifiesto y operación de chófer.

**Criterio de salida:** publicar viaje → vender cupo → abordar → cascada → estado de cuenta, sin descuadres.

---

### Etapa 5 — Campo, Offline y Caja (3 semanas)

- [ ] `POST /sync/batch` + `GET /sync/changes` + dedup + resolución de conflictos.
- [ ] QR firmado Ed25519 validable sin red.
- [ ] Cola GPS offline y `offline-pack`.
- [ ] SMS fallback y deep links WhatsApp.
- [ ] Cortes de caja por turno y conciliación COD.
- [ ] Cierre de sesión con sync pendiente.
- [ ] Pruebas de caos offline.

**Criterio de salida:** venta offline → sync → sin duplicados; QR validado sin red; caja cuadrada.

---

### Etapa 6 — Admin, Reportes y Growth (3 semanas)

- [ ] Backoffice: disputas, fraude, flags, auditoría visual.
- [ ] Dashboards operativos y financieros.
- [ ] Exportaciones CSV/PDF.
- [ ] Suscripciones informativas y cobranza manual.
- [ ] Analítica de landings y kit de marketing.
- [ ] API B2B y webhooks salientes (solo eventos, sin pagos).
- [ ] Cupones y referidos **sin saldo retirable**.

**Criterio de salida:** operador ve ocupación, comisiones y estado de cuenta; admin resuelve una disputa con evidencia.

---

### Etapa 7 — Hardening y Lanzamiento (3 semanas)

- [ ] Unit + integración + e2e + carga (k6) + caos offline.
- [ ] Auditoría de seguridad, RLS tests, revisión de dependencias.
- [ ] Backups/PITR, DR, staging → producción.
- [ ] Runbooks y on-call.
- [ ] SLOs y alertas definitivas en VictoriaMetrics.
- [ ] Cutover y plan de rollback.

**Criterio de salida:** SLOs medidos, RTO/RPO documentados, sin hallazgos P0/P1 abiertos.

---

## 4. Mapa de Recursos del Backend

| Dominio | Módulo | Prioridad | Etapa |
|---|---|---|---|
| Plataforma | health, metrics, version | P0 | 1 |
| Auth | login, refresh, logout, OTP, magic link, sessions, devices | P0 | 1 |
| Tenancy | businesses, members, RBAC, RLS | P0 | 1 |
| Ledger | accounts, transactions, entries, statements | P0 | 2 |
| Payments | payment_records, evidence, confirmation | P0 | 2 |
| Discounts | discounts, adjustments, credit notes | P0 | 2 |
| Disputes | ledger_disputes | P1 | 2 |
| Cash | cash_closings, reconciliation | P1 | 2/5 |
| Catalog | items, stock, pricing | P1 | 3 |
| Orders | orders, state machine, scan, PDF | P1 | 3 |
| Landings | agent_landings, promoted items, appointments | P1 | 3 |
| Transport | vehicles, trips, stops, capacity | P1 | 4 |
| Bookings | bookings, boarding, transfer | P1 | 4 |
| Parcels | parcels, tracking, custody, COD | P1 | 4 |
| Agents | links, permissions, hierarchy | P1 | 4 |
| Commissions | cascade, settlement | P1 | 4 |
| Messaging | chat, trip messages, alerts | P2 | 4 |
| Realtime | WebSocket hub, rooms | P2 | 4 |
| GPS | pings, PostGIS, ETA | P2 | 4 |
| Sync | batch, changes, conflicts | P2 | 5 |
| Notifications | push, SMS, WhatsApp, email | P2 | 3/5 |
| Reviews | ratings 360 | P2 | 4 |
| Storage | uploads, signed URLs | P1 | 1 |
| PDF | tickets, statements | P1 | 3 |
| Reports | dashboards, exports | P2 | 6 |
| Admin | backoffice, disputes, flags | P2 | 6 |
| Audit | security events, change log | P1 | 1 |
| Feature flags | flags, overrides | P3 | 6 |

**Estimación:** ~150–180 endpoints.

---

## 5. Observabilidad Transversal (VictoriaMetrics)

| Tarea | Etapa | Criterio |
|---|---|---|
| Stack VictoriaMetrics en compose | 1 | 8 servicios sanos |
| OTel trazas → VictoriaTraces | 1 | traza end-to-end visible |
| Logs JSON → VictoriaLogs | 1 | búsqueda por `trace_id` |
| Métricas → VictoriaMetrics | 1 | dashboard RED/USE |
| Alertas `vmalert` + Alertmanager | 1 | alerta de prueba disparada |
| Métricas de ledger y colas | 2 | descuadres y backlog visibles |
| SLOs y error budget | 7 | reporte mensual |

**Puertos:** VictoriaMetrics `8428`, vmagent `8429`, VictoriaLogs `9428`, vlagent `9429`, VictoriaTraces `10428`, vtagent `10429`, vmalert `8880`, vmauth `8427`, Alertmanager `9093`.

---

## 6. Dependencias entre Etapas

```
Etapa 0 (contratos)
   │
   ▼
Etapa 1 (fundación + observabilidad)
   │
   ▼
Etapa 2 (ledger)
   │
   ├──▶ Etapa 3 (comercio) ──▶ Etapa 5 (offline/caja)
   │                                │
   └──▶ Etapa 4 (transporte) ───────┘
                                    │
                                    ▼
                            Etapa 6 (admin/growth)
                                    │
                                    ▼
                            Etapa 7 (hardening)
```

---

## 7. Paralelización

| Semanas | Dev A (Go core) | Dev B (dominio) | Dev C (front/mobile) |
|---|---|---|---|
| 1 | Etapa 0 | OpenAPI | Revisión contratos |
| 2–3 | Etapa 1 | Auth/tenancy | Auth UI |
| 4–6 | Ledger | Ledger API | Estados de cuenta UI |
| 7–9 | Comercio | Catálogo/orders | PWA tickets |
| 10–13 | Transporte | Bookings/parcels | Flutter conductor |
| 14–16 | Offline/sync | Caja | Sync Flutter |
| 17–19 | Admin/reportes | Reports | Admin UI |
| 20–22 | Hardening | Carga/seguridad | QA |

**Duración:** ~22 semanas secuencial; **12–14 semanas** con 2–3 devs.

---

## 8. Riesgos del Plan

| # | Riesgo | Mitigación |
|---|---|---|
| 1 | Intentar portar NestJS | Prohibido: reescritura limpia guiada por contratos |
| 2 | Ledger llega tarde | Etapa 2 antes de cualquier venta |
| 3 | Offline confirma finanzas | El servidor es autoritativo; offline solo encola |
| 4 | Multi-moneda mal modelada | Cuentas separadas por moneda desde el día uno |
| 5 | Deuda técnica de auth | Refresh rotation + device binding en Etapa 1 |
| 6 | Observabilidad al final | Stack instalado en Etapa 1 |
| 7 | Alcance creep | Cada etapa tiene criterio de salida cerrado |

---

## 9. Hitos Demostrables

| Hito | Etapa | Demo |
|---|---|---|
| H1 | 1 | Login, refresh, aislamiento cross-tenant, traza en VictoriaTraces |
| H2 | 2 | Venta → asiento → estado de cuenta → pago externo |
| H3 | 3 | Negocio → ítem → orden → PIN → PDF → landing |
| H4 | 4 | Viaje → cupo → abordaje → cascada → estado de cuenta |
| H5 | 5 | Venta offline → sync sin duplicados; QR sin red |
| H6 | 6 | Dashboard operativo + disputa resuelta |
| H7 | 7 | SLOs, backups y cutover |

---

**Documento preparado por**: Arquitecto Principal — NEXORED
**Fecha**: 2026-12-02
**Versión**: 6.0.0
