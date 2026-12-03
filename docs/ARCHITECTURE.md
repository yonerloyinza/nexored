# NEXORED — Arquitectura

> Arquitectura objetivo del backend Go, dominios, tenancy, contabilidad informativa, offline y observabilidad con VictoriaMetrics.
>
> **Estado:** documento de diseño vigente. El backend Go **no está implementado todavía**. `apps/backend/` en NestJS es legado de referencia y no se porta tal cual.
>
> **Fuentes de verdad:** `apps/backend/api/openapi.yaml` (contratos), `apps/backend/migrations/` (esquema), `docs/ACCOUNTING_MODEL.md` (ledger).

---

## 1. Visión General

NEXORED es un ecosistema SaaS multi-tenant con dos dominios que comparten infraestructura pero tienen **scopes de tenancy distintos**:

| Dominio | Propósito | Scope |
|---|---|---|
| **Comercial** | Comercios, catálogo, órdenes, landings, comisiones | `business_id` |
| **Transporte** | Viajes, cupos, abordaje, encomiendas, red de agentes | `driver_id` (operador) |

Ambos escriben en un **ledger informativo común** de doble entrada, separado por moneda y por actor.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              NEXORED ECOSYSTEM                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐  │
│  │ MOBILE       │  │ MOBILE       │  │ MOBILE       │  │ PWA / ADMIN    │  │
│  │ owner/cashier│  │ agent/courier│  │ driver       │  │ Next.js        │  │
│  │ Flutter      │  │ Flutter      │  │ Flutter      │  │                │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └───────┬────────┘  │
│         │                 │                 │                  │            │
│         └─────────────────┼─────────────────┼──────────────────┘            │
│                           ▼                 ▼                               │
│                 ┌──────────────────────────────────────┐                    │
│                 │        EDGE (Traefik / Nginx)         │                    │
│                 │   TLS | rate limit | CORS | routing   │                    │
│                 └──────────────────┬───────────────────┘                    │
│                                    ▼                                        │
│                 ┌──────────────────────────────────────┐                    │
│                 │        API GO (Gin, modular)          │                    │
│                 │  Auth | Tenancy | Ledger | Catalog    │                    │
│                 │  Orders | Transport | Sync | Reports  │                    │
│                 └───┬──────────┬──────────┬────────────┘                    │
│                     │          │          │                                 │
│         ┌───────────┼──────────┼──────────┼───────────┐                     │
│         ▼           ▼          ▼          ▼           ▼                     │
│  ┌────────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌─────────────┐          │
│  │ PostgreSQL │ │ Redis  │ │ RustFS │ │InsForge│ │VictoriaStack│          │
│  │ 16+PostGIS │ │+Asynq  │ │ S3 API │ │ Auth   │ │ metrics/logs│          │
│  └────────────┘ └────────┘ └────────┘ └────────┘ │ traces      │          │
│                                                   └─────────────┘          │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Principios Arquitectónicos

1. **Monolito modular:** un binario API y un binario worker; módulos con límites explícitos. No microservicios prematuros.
2. **Contratos primero:** OpenAPI 3.1 define la API; el código se valida contra el contrato.
3. **Servidor autoritativo:** tenancy, precios, comisiones, saldos y confirmaciones se derivan del servidor, nunca del cliente.
4. **Dinero entero:** `BIGINT` en unidad menor; sin floats; una moneda por cuenta.
5. **Ledger append-only:** sin `UPDATE`/`DELETE`; corrección por reverso.
6. **Idempotencia ubicua:** mutaciones con `Idempotency-Key` persistida.
7. **Eventos confiables:** transactional outbox + Asynq + WebSocket.
8. **Offline como intención:** el cliente encola operaciones; el servidor decide y reconcilia.
9. **Observabilidad por defecto:** métricas, logs y trazas instrumentadas desde la Etapa 1.
10. **Seguridad en capas:** JWT → RBAC → tenant guard → RLS → auditoría.

---

## 3. Topología de Despliegue

### 3.1 Docker Compose local

```
nexored-network (bridge)
├── postgres              postgis/postgis:16-3.4-alpine   host 5433 → 5432
├── redis                 redis:7-alpine                  host 6380 → 6379
├── rustfs                rustfs/rustfs:latest            host 9002 → 9000
├── backend-api           ./apps/backend                  host 3010 → 3000
├── backend-worker        ./apps/backend                  (sin puerto)
├── pwa-client            ./apps/pwa-client               host 3011 → 3001
├── admin-panel           ./apps/admin-panel              host 3012 → 3002
├── traefik / nginx       edge                            host 80/443
└── observability
    ├── victoriametrics   8428
    ├── vmagent           8429
    ├── victorialogs      9428
    ├── vlagent           9429
    ├── victoriatraces    10428
    ├── vtagent           10429
    ├── vmalert           8880
    ├── vmauth            8427
    └── alertmanager      9093
```

### 3.2 Producción

- **Traefik** termina TLS y enruta `api.nexored.*`, `app.*`, `admin.*`.
- **Backend API** escala horizontalmente; **worker** escala por separado.
- **PostgreSQL** con PITR y réplica de lectura para reportes.
- **Redis** con persistencia AOF para colas Asynq.
- **RustFS** con bucket privado y signed URLs.
- **VictoriaStack** detrás de `vmauth`; UI opcional (Grafana/Perses) solo como consumidor.

---

## 4. Estructura del Backend Go

```
apps/backend/
  cmd/
    api/main.go
    worker/main.go
  api/
    openapi.yaml
  internal/
    platform/        config, db, redis, httpserver, logger, telemetry,
                     errors, validator, clock, ids, pagination
    auth/            login, refresh, logout, OTP, magic link, sessions, devices
    tenancy/         businesses, members, RBAC, tenant context, RLS
    identity/        users, profiles, preferences
    ledger/          accounts, transactions, entries, statements, periods
    payments/        payment_records, evidence, confirmation
    discounts/       discounts, credit notes, adjustments
    disputes/        ledger disputes
    cash/            cash closings, reconciliation
    catalog/         items, stock, pricing
    orders/          orders, state machine, scan, PDF
    landings/        agent landings, promoted items, appointments
    transport/       vehicles, trips, stops, capacity
    bookings/        bookings, boarding, alighting, transfer
    parcels/         parcels, tracking, custody, COD
    agents/          network links, permissions, hierarchy
    commissions/     cascade + ledger integration
    messaging/       chat, trip messages, terminal alerts
    realtime/        WebSocket hub, rooms, presence
    notifications/   push, SMS, WhatsApp, email, preferences
    gps/             pings, PostGIS, Redis GEO, ETA
    sync/            batch, changes, dedup, conflicts
    reviews/         ratings 360
    copilot/         assistant permissions
    storage/         uploads, signed URLs
    pdf/             tickets, statements
    reports/         dashboards, exports
    admin/           backoffice, flags, audit
    jobs/            Asynq tasks
    outbox/          event outbox
    idempotency/     global keys
    audit/           security events, change log
  migrations/
  test/
```

### Reglas de módulo

- Cada módulo expone `Service` + `Handler` + `Repository`.
- Un módulo no importa el `internal` de otro; usa interfaces públicas.
- El ledger se consume por interfaz (`ledger.Poster`), no por SQL cruzado.
- Los jobs reciben IDs, no entidades completas.

---

## 5. Tenancy y Seguridad

### 5.1 Capas

```
Request
  │
  ├─ 1. JWT (InsForge JWKS o fallback local)
  ├─ 2. RBAC (rol + scope)
  ├─ 3. Tenant guard (business_id / driver_id / trip_id)
  ├─ 4. RLS PostgreSQL (SET LOCAL)
  ├─ 5. Reglas de dominio (state machine, ledger)
  └─ 6. Auditoría (security_events + change_log)
```

### 5.2 Scopes

| Scope | Resolución |
|---|---|
| `business_id` | Membresía activa en `business_members` |
| `driver_id` | `trips.driver_id` o `vehicles.driver_id` |
| `trip_id` | `trip_agent_permissions` o pertenencia al viaje |
| `platform` | Rol de staff con MFA |

**Regla:** un `business_id` o `driver_id` enviado en body/query **nunca autoriza**; solo el token y la relación persistida.

### 5.3 RLS

```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON orders
  USING (business_id = current_setting('app.current_business_id')::uuid);
```

- `SET LOCAL app.current_business_id` dentro de la transacción.
- Nunca un singleton en memoria.
- Tests dedicados de aislamiento cross-tenant.

### 5.4 Auth y sesiones

- Access token 15 min; refresh 30 días con rotación.
- Refresh con familia, hash y detección de reuso.
- `device_sessions` con fingerprint, IP, user-agent y revocación.
- OTP de 6 dígitos con TTL y rate limit.
- Magic link de un solo uso para clientes finales.

---

## 6. Dominio Comercial

### 6.1 Modelo

```
User 1──◀──● BusinessMember ●──▶● Business
                                      │
                    ┌─────────────────┼─────────────────┐
                    ▼                 ▼                 ▼
                  Item             Order          LedgerAccount
                    │                 │                 │
                    ▼                 ▼                 ▼
                StockEvent        OrderItem      LedgerTransaction
                                      │                 │
                                      ▼                 ▼
                                  OrderEvent        LedgerEntry
```

- `Business` es el tenant.
- `Item` es polimórfico: `type` + `details` JSON validado por tipo.
- `Order` congela precios, comisión, delivery fee y moneda.
- `OrderEvent` es el audit trail inmutable.
- `Subscription` registra la suscripción informativa del negocio (Etapa 6).
- El ledger reemplaza wallets: cuentas por actor y moneda.

### 6.2 Ciclo de vida de una orden

```
                    ┌─────────────────┐
                    │    reserved     │
                    │  (stock lock)   │
                    └────────┬────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
          ▼                  ▼                  ▼
   ┌─────────────┐    ┌───────────┐      ┌───────────┐
   │ at_counter  │    │  expired  │      │ cancelled │
   │  (pickup)   │    │  (TTL)    │      │           │
   └──────┬──────┘    └───────────┘      └───────────┘
          │
          ▼
   ┌─────────────┐        ┌───────────┐
   │    paid     │───────▶│ completed │  (pickup)
   └──────┬──────┘        └───────────┘
          │
          ▼
   ┌─────────────┐
   │ in_transit  │  (delivery, scan #1)
   └──────┬──────┘
          │
          ▼
   ┌─────────────┐
   │  completed  │  (delivery, scan #2)
   └─────────────┘
```

### 6.3 Doble QR logístico

| Scan | Actor | Transición | Validación |
|---|---|---|---|
| #1 pickup | `cashier` (pickup) o `courier` (delivery) | `reserved → at_counter` o `paid → in_transit` | QR firmado, estado, `delivery_type` |
| #2 delivery | `courier` | `in_transit → completed` | QR firmado, estado, `delivery_type` |

Cada scan crea un `OrderEvent` con `scan_type`, actor y coordenadas opcionales. La idempotencia se apoya en el estado y en `idempotency_key`.

### 6.4 Comisiones SaaS

- `orders.commission_minor` y `orders.saas_fee_minor` se congelan al crear la orden.
- Al pasar a `paid`, se postea el asiento:
  - Débito: `provider_expense_commission` por `commission_minor + saas_fee_minor`.
  - Crédito: `gestor_clearing` por `commission_minor` y `platform_clearing` por `saas_fee_minor`.
- La liberación de garantía es un job Asynq, no un `UPDATE` de saldo.
- Toda comisión es un movimiento del ledger, no un campo mutable.

---

## 7. Dominio Transporte

### 7.1 Entidades

| Entidad | Rol |
|---|---|
| `Vehicle` | Ómnibus del chofer |
| `Trip` | Viaje publicado |
| `TripStop` | Paradas con precio por tramo |
| `TripEvent` | Incidencias |
| `Booking` | Cupo vendido |
| `Parcel` | Encomienda |
| `AgentNetworkLink` | Relación permanente chofer ↔ agente |
| `TripAgentPermission` | Comisión/jerarquía por viaje |
| `CommissionLedger` | Detalle de cascada (FK al ledger) |
| `TripMessage` | Chat/anuncios |
| `TripReview` | Rating 360° |

### 7.2 Estados

**Trip**

```
scheduled ──▶ boarding ──▶ in_transit ──▶ terminal_stop ──▶ finished
     │            │             │                │
     ├──▶ delayed ├──▶ delayed  ├──▶ breakdown   └──▶ cancelled
     ├──▶ cancelled             └──▶ transferred
     └──▶ breakdown
```

**Booking**

```
reserved ──▶ boarded ──▶ alighted
    │           │
    ├──▶ no_show├──▶ cancelled
    └──▶ cancelled
    └──▶ transferred
```

### 7.3 Red de agentes N:M

```
Driver (N1)
  ├── Agent A (N1) ──▶ Subagent A1 (N2)
  └── Agent B (N1)
```

- `agent_network_links` define relación y comisión por defecto.
- `trip_agent_permissions` sobreescribe por viaje.
- La jerarquía es **por viaje**: un agente puede ser N1 en un viaje y N2 en otro.
- `get_subordinate_agents()` resuelve el árbol en PostgreSQL.

### 7.4 Cascada de comisiones

Al abordar o cobrar:

1. Se toma el monto cobrado (`bookings.amount_collected_minor`).
2. Se calcula la comisión del nivel superior según `commission_type` + `commission_value_minor`/`commission_bps`.
3. Cada nivel cede una parte al siguiente y retiene `net_retained`.
4. Se inserta **una fila por beneficiario y nivel** en `commission_ledger`.
5. Se postea **una transacción** en el ledger con una entrada por beneficiario.
6. Invariante: `Σ net_retained = comisión total` y `Σ débitos = Σ créditos`.

Prohibido: actualizar saldos en bloque sin asientos (bug del NestJS).

### 7.5 BLE

- Chófer = Peripheral: advertising + GATT server.
- Pasajero = Central: scanner + GATT client.
- `ble_session_key` se entrega por HTTPS al comprar el boleto.
- Anuncios cifrados; sin clave son ilegibles.
- Detalle: `docs/BLE_PROTOCOL.md`.

### 7.6 Privacidad jerárquica

```
Si currentUser es driver, vendedor o subordinado del vendedor:
    → datos completos del pasajero
Si no:
    → { status: "OCCUPIED", origin_stop, destination_stop }
```

### 7.7 Transbordo

1. El chofer reporta `breakdown`.
2. Selecciona viaje de rescate.
3. En una transacción:
   - `bookings.trip_id` → viaje de rescate, `status = transferred`.
   - `parcels.trip_id` → viaje de rescate.
   - `commission_ledger` se reasigna o conserva referencia al viaje original.
   - Se crea `TripEvent(type=transfer_completed)`.
4. Se notifica a agentes y pasajeros.

### 7.8 Ratings 360°

- Solo califica quien tiene `bookings.status = boarded/alighted`.
- Targets: `driver`, `vehicle`, `agent`, `passenger`.
- Ventana: 48 h post-viaje.
- Unique `(trip_id, reviewer_id, target_type, target_id)`.

---

## 8. Contabilidad Informativa

> NEXORED no custodia dinero. El ledger registra derechos y obligaciones para transparencia y conciliación.

### 8.1 Flujo de una venta

```
Orden paid
   │
   ▼
ledger_transaction (type=sale)
   ├── DEBIT  provider_expense_commission     commission_minor + saas_fee_minor (130)
   ├── CREDIT gestor_clearing                 commission_minor (100)
   └── CREDIT platform_clearing               saas_fee_minor (30)

ledger_transaction (type=sale, opcional: cobro declarado)
   ├── DEBIT  provider_cash                   base_price_minor (1000)
   └── CREDIT provider_revenue                base_price_minor (1000)
```

### 8.2 Flujo de un pago externo

```
Proveedor paga fuera (efectivo/transferencia)
   │
   ▼
payment_record (recorded, evidencia)
   │  emisor marca
   ▼
payment_record (confirmed, receptor confirma)
   │
   ▼
ledger_transaction (type=payment)
   ├── DEBIT  gestor_clearing                 commission_minor (100)
   └── CREDIT provider_cash                   100
```

### 8.3 Invariantes

- `Σ débitos = Σ créditos` por transacción.
- Sin `UPDATE`/`DELETE` en `ledger_entries`.
- Reverso = transacción nueva con referencia a la original.
- Un período cerrado rechaza movimientos.
- Sin conversión de moneda.
- Sin confirmación offline.

Detalle completo: [`ACCOUNTING_MODEL.md`](ACCOUNTING_MODEL.md).

---

## 9. Offline-First y Sincronización

### 9.1 Flujo

```
UI (Flutter)
  │
  ▼
Riverpod
  │
  ▼
Drift (SQLite) ──▶ sync_outbox
  │
  ▼
Sync Engine (isolate)
  │  1. Lee cola pendiente
  │  2. POST /sync/batch (gzip)
  │  3. Dedup por client_sync_id
  │  4. Aplica respuesta del servidor
  │  5. Marca synced_at
  ▼
Backend Go
```

- **Fuente de verdad local:** Drift.
- **Cola:** `sync_outbox` con `entity_type`, `entity_id`, `operation`, `payload_json`, `client_sync_id`, `status`, `retry_count`.
- **Dedup:** `client_sync_id` único por tenant.
- **Conflicto:** servidor gana en finanzas; LWW en chat/perfil.
- **Delta:** `GET /sync/changes?since=<cursor>` con ETag.

### 9.2 Reglas

1. El cliente **nunca** envía `trip_id`, `business_id`, `sold_by_user_id` como autoridad.
2. El servidor deriva el scope del token.
3. Operaciones financieras offline solo se encolan como **intención**; el servidor las acepta o rechaza.
4. QR offline firmado Ed25519 con `trip_id`, `booking_id`, `seat`, `exp` y `kid`.
5. Replay protection por `jti` y ventana temporal.

Detalle: [`SYNC_PROTOCOL.md`](SYNC_PROTOCOL.md).

---

## 10. Tiempo Real

### 10.1 Conexión

```
wss://api.nexored.app/ws?token=<access_token>
```

- JWT validado en handshake.
- Servidor extrae `user_id`, scopes y tenant.
- Rooms validadas; nunca un namespace literal con `:param`.

### 10.2 Rooms

| Room | Propósito |
|---|---|
| `business:{businessId}` | Eventos del negocio |
| `business:{businessId}:{role}` | Segmentación por rol |
| `user:{userId}` | Notificaciones personales |
| `order:{orderId}` | Participantes de una orden |
| `trip:{tripId}` | Viaje y manifiesto |
| `thread:{threadId}` | Chat contextual |

### 10.3 Eventos

**Servidor → cliente**

| Evento | Payload |
|---|---|
| `order.created` | `{ orderId, itemRef, expiresAt }` |
| `order.status_changed` | `{ orderId, from, to, actorId, actorRole }` |
| `order.scan` | `{ orderId, scanType, actorId, location? }` |
| `ledger.entry_posted` | `{ transactionId, accountId, direction, amount, currency }` |
| `payment.status_changed` | `{ paymentId, status, amount, currency }` |
| `chat.message` | `{ threadId, messageId, senderId, content }` |
| `trip.status_changed` | `{ tripId, from, to }` |
| `notification.new` | `{ userId, type, title, body, deepLink }` |

**Cliente → servidor**

| Evento | Payload |
|---|---|
| `chat.send` | `{ threadId, content, mediaUrl? }` |
| `presence.heartbeat` | `{}` |

### 10.4 Reglas

- CORS con allowlist.
- Rate limit por conexión y por usuario.
- Backpressure y límite de mensajes.
- Reconexión con backoff y resume por cursor.

---

## 11. Observabilidad — VictoriaMetrics

### 11.1 Stack

| Señal | Componente | Puerto | Función |
|---|---|---|---|
| Métricas | VictoriaMetrics | 8428 | TSDB |
| Métricas | vmagent | 8429 | Scrape + remote write |
| Logs | VictoriaLogs | 9428 | Almacenamiento/consulta |
| Logs | vlagent | 9429 | Colector |
| Trazas | VictoriaTraces | 10428 | Almacenamiento/consulta |
| Trazas | vtagent | 10429 | Receptor OTLP |
| Alertas | vmalert | 8880 | Evaluación de reglas |
| Notificación | Alertmanager | 9093 | Enrutamiento |
| Acceso | vmauth | 8427 | Entrada única |
| UI | vmui | — | Exploración |

### 11.2 Flujo

```
Go API/Worker
  ├── /metrics (Prometheus) ──▶ vmagent ──▶ VictoriaMetrics
  ├── stdout JSON ────────────▶ vlagent ──▶ VictoriaLogs
  └── OTLP traces ────────────▶ vtagent ──▶ VictoriaTraces
                                                │
                                          vmalert ──▶ Alertmanager
                                                │
                                             vmauth ──▶ vmui / Grafana opcional
```

### 11.3 Instrumentación

- **Métricas:** `http_requests_total`, `http_request_duration_seconds`, `db_pool_*`, `redis_*`, `asynq_*`, `ledger_transactions_total`, `ledger_imbalance_total`.
- **Logs:** JSON con `level`, `msg`, `trace_id`, `span_id`, `request_id`, `tenant_id`, `user_id`, `route`, `status`, `latency_ms`.
- **Trazas:** spans por handler, DB, Redis, S3 y jobs; atributos `tenant.id`, `business.id`, `trip.id`.
- **Errores:** `error.code`, `error.type`, sin PII.

### 11.4 Alertas mínimas

| Alerta | Condición |
|---|---|
| API 5xx alto | `rate(http_requests_total{status=~"5.."}[5m]) > 0.01` |
| Latencia p95 | `histogram_quantile(0.95, ...) > 0.3` |
| DB caída | `pg_up == 0` |
| Redis caída | `redis_up == 0` |
| Cola atascada | `asynq_queue_latency_seconds > 300` |
| Ledger descuadrado | `ledger_imbalance_total > 0` |
| Disco bajo | `node_filesystem_avail_bytes / node_filesystem_size_bytes < 0.15` |

### 11.5 Retención

| Señal | Retención |
|---|---|
| Métricas | 90 días |
| Logs | 30 días |
| Trazas | 7 días |

### 11.6 Prohibiciones

- No Prometheus Server.
- No Grafana Loki.
- No Grafana Tempo.
- No Jaeger.
- No Elasticsearch/OpenSearch como backend de observabilidad.
- Grafana/Perses solo como UI opcional sobre VictoriaMetrics/VictoriaLogs.

---

## 12. Jobs y Outbox

### 12.1 Transactional outbox

```
BEGIN
  ├── mutación de dominio
  ├── insert ledger_entries
  └── insert outbox_events
COMMIT
   │
   ▼
Worker Asynq lee outbox_events
   ├── publica WebSocket
   ├── envía notificación
   ├── genera PDF
   └── marca published_at
```

### 12.2 Jobs principales

| Job | Frecuencia | Función |
|---|---|---|
| `orders.expire` | 1 min | Expira reservas TTL |
| `ledger.release_guarantee` | 1 h | Libera comisiones en garantía |
| `statements.generate` | diario | Estados de cuenta |
| `payments.remind` | diario | Recordatorios de vencimiento |
| `sync.compact` | diario | Limpia outbox publicado |
| `reports.refresh` | 15 min | Materialized views |
| `security.rotate_keys` | semanal | Rotación JWKS |

### 12.3 Reglas

- Idempotencia por `job_id`.
- Reintentos con backoff exponencial y DLQ.
- Timeouts explícitos.
- Métricas por job y por cola.

---

## 13. Flujos Críticos

### 13.1 Creación de orden

```
agent                          BACKEND                         PWA
  │ POST /orders                 │                              │
  │─────────────────────────────▶│ 1. Valida item + stock       │
  │                              │ 2. Congela precios           │
  │                              │ 3. Crea Order(reserved)      │
  │                              │ 4. OrderEvent + outbox       │
  │                              │ 5. Reserva stock             │
  │                              │ 6. Genera QR firmado         │
  │◀─────────────────────────────│                              │
  │ comparte magic link          │                              │
  │                              │◀──── GET /public/tickets/:qr │
  │                              │─────▶ Order + QR + tracking  │
```

### 13.2 Pago y entrega

```
cashier                    BACKEND                     courier
  │ scan pickup              │                            │
  │─────────────────────────▶│ reserved → at_counter      │
  │ registrar pago externo   │                            │
  │─────────────────────────▶│ at_counter → paid          │
  │                          │ ledger_transaction         │
  │                          │                            │
  │                          │◀──── scan #1 (pickup) ─────│
  │                          │      paid → in_transit     │
  │                          │◀──── scan #2 (delivery) ───│
  │                          │      in_transit → completed│
```

### 13.3 Liquidación informativa

```
agent                    BACKEND                     owner
  │ POST /settlements       │                           │
  │────────────────────────▶│ REQUESTED                 │
  │                         │ (sin mover saldo)         │
  │◀────────────────────────│                           │
  │                         │◀──── mark-paid + evidencia│
  │                         │      MARKED_PAID          │
  │                         │─────▶ notificación        │
  │ POST /confirm           │                           │
  │────────────────────────▶│ confirmed                 │
  │                         │ ledger_transaction        │
  │◀────────────────────────│                           │
```

> El dinero se movió fuera. El ledger solo registra el hecho y lo concilia.

---

## 14. Decisiones de Arquitectura

| Decisión | Elección | Razón | ADR |
|---|---|---|---|
| Backend | Go + Gin + GORM | Rendimiento, binario único, ecosistema | 0005 |
| Contratos | OpenAPI 3.1 + oapi-codegen | Contrato único, tipos generados | 0011 |
| Auth | InsForge + fallback local | Proveedor gestionado + disponibilidad | 0001, 0008 |
| Tenancy | `business_id` / `driver_id` + RLS | Aislamiento real | — |
| Dinero | `BIGINT` unidad menor | Sin overflow ni floats | 0003 |
| Contabilidad | Ledger doble entrada informativo | Transparencia sin custodia | 0006 |
| Pagos | Fuera de la plataforma | Sin PCI, sin custodia | 0010 |
| Offline | Drift + outbox + QR firmado | Operación en carretera | 0004, 0009 |
| Realtime | Gorilla WebSocket + rooms | Ecosistema Go | — |
| Observabilidad | VictoriaMetrics stack | Eficiencia y bajo costo | 0007 |
| Storage | RustFS S3-compatible | Self-hosted | — |
| Jobs | Asynq + outbox | Confiabilidad | — |

---

## 15. Límites y Deuda del Legado

El backend NestJS **no se porta**. Se usa solo como referencia de contratos y datos. Defectos conocidos que el diseño Go corrige:

1. Cascada de comisiones stub.
2. `sync` confía en datos del cliente.
3. `holdAmount` descuenta dos veces.
4. Idempotencia con `Date.now()`.
5. Montos `Int`.
6. `prepaid_balance`.
7. RLS ausente.
8. Refresh token con secreto compartido.
9. CORS `*` y namespace WebSocket literal.
10. Sin tests de ledger.

El detalle accionable está en [`AGENTS.md`](../AGENTS.md) §12 y [`ROADMAP.md`](ROADMAP.md).

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Principal Engineer — NEXORED
