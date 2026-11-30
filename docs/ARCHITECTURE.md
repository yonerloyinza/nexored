# NEXORED — Architecture Documentation

> Contexto del sistema, dominios, máquinas de estado, sincronización offline y arquitectura de tiempo real.
>
> **Estado:** este documento describe la arquitectura objetivo y marca explícitamente qué está implementado. La fuente de verdad del esquema es `apps/backend/prisma/schema.prisma`.

---

## 1. Visión General

NEXORED es un ecosistema SaaS multi-tenant con dos dominios que comparten infraestructura pero tienen **scopes de tenancy distintos**:

| Dominio | Propósito | Scope |
|---------|-----------|-------|
| **SaaS comercial** | Comercios, catálogo, órdenes, wallets, settlements, chat | `business_id` |
| **Transporte** | Viajes en ómnibus, cupos, abordaje, comisiones, BLE | `driver_id` (operador) |

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              NEXORED ECOSYSTEM                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐  │
│  │ MOBILE       │   │ MOBILE       │   │ MOBILE       │   │ PWA          │  │
│  │ OWNER/CASHIER│   │ AGENT        │   │ COURIER      │   │ CUSTOMER     │  │
│  │ Flutter      │   │ Flutter      │   │ Flutter      │   │ Next.js      │  │
│  └──────┬───────┘   └──────┬───────┘   └──────┬───────┘   └──────┬───────┘  │
│         │                  │                  │                  │          │
│         └──────────────────┼──────────────────┼──────────────────┘          │
│                            ▼                  ▼                             │
│                 ┌──────────────────────────────────────┐                    │
│                 │        API GATEWAY (Nginx)            │                    │
│                 │   TLS | Rate limit | CORS | Proxy     │                    │
│                 └──────────────────┬───────────────────┘                    │
│                                    ▼                                        │
│                 ┌──────────────────────────────────────┐                    │
│                 │        BACKEND CORE (NestJS)          │                    │
│                 │  Auth | Business | Items | Orders     │                    │
│                 │  Wallet | Settlements | Chat | PDF    │                    │
│                 │  Storage | Health | InsForge adapter  │                    │
│                 └───────┬──────────────┬───────────────┘                    │
│                         │              │                                    │
│         ┌───────────────┼──────────────┼───────────────┐                    │
│         ▼               ▼              ▼               ▼                    │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │ PostgreSQL │  │   Redis    │  │  RustFS    │  │  InsForge  │            │
│  │ 16+PostGIS │  │ cache/lock │  │  S3 API    │  │ Auth/Edge  │            │
│  └────────────┘  └────────────┘  └────────────┘  └────────────┘            │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 1.1 Componentes implementados

| Componente | Ruta | Estado |
|------------|------|--------|
| Auth (InsForge + fallback local) | `apps/backend/src/auth/` | 🟡 Parcial |
| Business + members | `apps/backend/src/business/` | ✅ |
| Catálogo polimórfico | `apps/backend/src/items/` | ✅ |
| Orders + state machine | `apps/backend/src/orders/` | ✅ |
| Wallets + settlements | `apps/backend/src/wallet/` | 🟡 Semántica de held en corrección |
| Chat + broadcast | `apps/backend/src/chat/` | ✅ |
| Agent landings + appointments | `apps/backend/src/agent-landing/` | ✅ |
| Storage (RustFS/S3) | `apps/backend/src/storage/` | ✅ |
| PDF tickets | `apps/backend/src/pdf/` | ✅ |
| InsForge adapters | `apps/backend/src/insforge/` | ✅ |
| Health checks | `apps/backend/src/health/` | ✅ |
| Transporte REST | — | 🔲 Solo esquema Prisma |
| BLE / sync | — | 🔲 Diseño en docs |

---

## 2. Topología de Despliegue

### 2.1 Docker Compose local

```
nexored-network (bridge)
├── postgres       postgis/postgis:16-3.4-alpine   host 5433 → 5432
├── redis          redis:7-alpine                  host 6380 → 6379
├── rustfs         rustfs/rustfs:latest            host 9002 → 9000 (S3)
│                                                   host 9003 → 9001 (console)
├── backend        ./apps/backend                  host 3010 → 3000
├── pwa-client     ./apps/pwa-client               host 3011 → 3001
└── nginx          nginx:alpine                    host 80/443
```

- **PostgreSQL** usa PostGIS para el dominio de transporte (GPS/geocercas). El SaaS no requiere PostGIS, pero comparte la misma instancia.
- **RustFS** es el storage S3-compatible por defecto. Cloudflare R2 se usa cambiando `S3_ENDPOINT`/credenciales.
- **Redis** se usa para cache y locks; los workers de TTL son una función pendiente (InsForge Edge Function o worker dedicado).
- **Nginx** termina TLS y hace proxy a backend/PWA.

### 2.2 Desarrollo local sin Docker

| Servicio | Puerto |
|----------|--------|
| Backend | 3000 |
| PWA | 3001 |
| PostgreSQL | 5432 (o 5433 con contenedor) |
| Redis | 6379 (o 6380 con contenedor) |
| RustFS | 9002/9003 |

---

## 3. Dominio SaaS Comercial

### 3.1 Modelo de datos (resumen)

```
User 1──◀──● BusinessMember ●──▶● 1 Business
                                      │
                    ┌─────────────────┼─────────────────┐
                    ▼                 ▼                 ▼
                  Item             Order             Wallet
                    │                 │                 │
                    ▼                 ▼                 ▼
                StockEvent        OrderItem        WalletTransaction
                                      │
                                      ▼
                                  OrderEvent
```

- `Business` es el tenant. `BusinessMember` une `User` + `Business` + `Role`.
- `Item` es polimórfico: `type` + `details` JSON.
- `Order` congela precios (`base_price`, `final_price`, `commission_amount`, `delivery_fee`, `currency`).
- `OrderEvent` es el audit trail inmutable.
- `Wallet` y `WalletTransaction` son el ledger financiero.

### 3.2 Ciclo de vida de una orden

```
                    ┌─────────────────┐
                    │    RESERVED     │
                    │  (stock lock)   │
                    └────────┬────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
          ▼                  ▼                  ▼
   ┌─────────────┐    ┌───────────┐      ┌───────────┐
   │ AT_COUNTER  │    │  EXPIRED  │      │ CANCELLED │
   │  (PICKUP)   │    │  (TTL)    │      │           │
   └──────┬──────┘    └───────────┘      └───────────┘
          │
          ▼
   ┌─────────────┐        ┌───────────┐
   │    PAID     │───────▶│ COMPLETED │  (PICKUP)
   └──────┬──────┘        └───────────┘
          │
          ▼
   ┌─────────────┐
   │ IN_TRANSIT  │  (DELIVERY, courier scan #1)
   └──────┬──────┘
          │
          ▼
   ┌─────────────┐
   │  COMPLETED  │  (DELIVERY, courier scan #2)
   └─────────────┘
```

> Para `DELIVERY`, el flujo real permite `RESERVED → PAID` directamente (cobro antes de la recogida), y luego `PAID → IN_TRANSIT → COMPLETED`. Para `PICKUP`, `RESERVED → AT_COUNTER → PAID/COMPLETED`.

### 3.3 Transiciones válidas (implementadas)

| Desde | Hacia | Rol | Condición |
|-------|-------|-----|-----------|
| `RESERVED` | `AT_COUNTER` | `CASHIER` | PICKUP |
| `RESERVED` | `PAID` | `CASHIER` | DELIVERY |
| `RESERVED` | `EXPIRED` | `SYSTEM` | TTL |
| `RESERVED` | `CANCELLED` | `CUSTOMER`, `CASHIER`, `AGENT`, `OWNER` | — |
| `AT_COUNTER` | `PAID` | `CASHIER` | — |
| `AT_COUNTER` | `COMPLETED` | `CASHIER` | PICKUP |
| `AT_COUNTER` | `CANCELLED` | `CASHIER`, `CUSTOMER`, `AGENT`, `OWNER` | — |
| `PAID` | `IN_TRANSIT` | `COURIER` | DELIVERY |
| `PAID` | `COMPLETED` | `CASHIER` | PICKUP |
| `IN_TRANSIT` | `COMPLETED` | `COURIER` | — |
| `IN_TRANSIT` | `CANCELLED` | `COURIER`, `OWNER`, `CASHIER` | — |

**Terminales:** `COMPLETED`, `EXPIRED`, `CANCELLED`.

### 3.4 Doble QR logístico

| Scan | Actor | Transición | Validación |
|------|-------|------------|------------|
| #1 PICKUP | `CASHIER` (PICKUP) o `COURIER` (DELIVERY) | `RESERVED → AT_COUNTER` o `PAID → IN_TRANSIT` | `qr_token`, estado, `delivery_type` |
| #2 DELIVERY | `COURIER` | `IN_TRANSIT → COMPLETED` | `qr_token`, estado, `delivery_type` |

Cada scan crea un `OrderEvent` con `metadata.scan_type` y coordenadas opcionales. La idempotencia se apoya en el estado actual: un segundo scan en el mismo estado falla con `409 CONFLICT`.

### 3.5 Wallets y settlements

**Wallet key:** `(business_id, user_id, type, currency)`.

```
balance        = saldo total
held_balance   = retenido (comisiones en garantía o settlements en curso)
available      = balance - held_balance
```

**Settlement (dual confirmation):**

```
REQUESTED ──▶ MARKED_PAID ──▶ CONFIRMED
    │              │
    │              └──▶ DISPUTED
    └──▶ CANCELLED
```

| Paso | Actor | Efecto |
|------|-------|--------|
| Solicitar | `AGENT` / `COURIER` | Crea settlement; mueve monto a `held_balance` |
| Marcar pagado | `OWNER` | `MARKED_PAID` + evidencia |
| Confirmar | `AGENT` / `COURIER` | `CONFIRMED`; libera held y registra transacción |
| Disputar | Cualquiera de las partes | `DISPUTED`; requiere intervención |
| Cancelar | `AGENT` / `COURIER` | `CANCELLED`; devuelve held a disponible |

> **Deuda conocida:** `WalletService.holdAmount()` decrementa `balance` además de incrementar `held_balance`, lo que reduce `available` dos veces. La semántica correcta está descrita arriba; el fix está en `AGENTS.md` §11.

### 3.6 Comisiones SaaS

- `Order.commission_amount` se congela al crear la orden.
- Al pasar a `PAID`, la comisión se acredita en `Wallet(type=COMMISSION)` como `held_balance`.
- La liberación `HELD → AVAILABLE` ocurre tras el período de garantía (`Business.guarantee_days`). **Worker pendiente.**

---

## 4. Multi-Tenancy

### 4.1 SaaS (`business_id`)

1. `JwtAuthGuard` valida el access token y carga membresías activas.
2. `BusinessScopeGuard` valida que el usuario pertenezca al `:businessId` del path.
3. El servicio consulta con `business_id` explícito.
4. La extensión Prisma **debe** inyectar el filtro como defensa adicional.
5. RLS en PostgreSQL es la tercera capa (pendiente).

**Estado actual:** la extensión existe (`prisma.extension.ts`) pero `PrismaService` ignora el retorno de `$extends`, y el contexto se guarda en un singleton. Por eso el filtro de aplicación es obligatorio y la extensión no debe asumirse operativa.

### 4.2 Transporte (`driver_id`)

Las tablas de transporte no tienen `business_id`. El scope se resuelve así:

```
Trip.driver_id = operador (tenant)
  ├── TripStop.trip_id
  ├── Booking.trip_id
  ├── Parcel.trip_id
  ├── TripMessage.trip_id
  ├── TripReview.trip_id
  └── CommissionLedger.trip_id
```

Un agente puede vender para varios choferes; su acceso se valida contra `agent_network_links` y `trip_agent_permissions`, no contra `business_members`.

### 4.3 RLS objetivo

```sql
-- Ejemplo objetivo (NO aplicado aún)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON orders
  USING (business_id = current_setting('app.current_business_id')::uuid);
```

La sesión debe setear `app.current_business_id` con `SET LOCAL` dentro de la transacción. Un singleton en memoria no es suficiente para concurrencia.

---

## 5. Offline-First y Sincronización

### 5.1 Mobile (Flutter + Drift)

```
UI (Hooks + go_router)
  │
  ▼
Riverpod (estado)
  │
  ▼
Drift (SQLite) ──▶ sync_queue
  │
  ▼
Sync Engine (isolate)
  │  1. Lee cola pendiente
  │  2. POST /api/v1/sync/batch
  │  3. Dedup por client_sync_id
  │  4. Aplica respuesta del servidor
  │  5. Marca synced_at
  ▼
Backend (NestJS)
```

- **Fuente de verdad local:** Drift.
- **Cola:** `sync_queue` con `entity_type`, `entity_id`, `operation`, `payload_json`, `idempotency_key`, `status`, `retry_count`.
- **Dedup:** `client_sync_id` único por evento.
- **Conflicto:** servidor gana en finanzas; last-write-wins en chat/perfil.

Detalle: [`SYNC_PROTOCOL.md`](SYNC_PROTOCOL.md).

### 5.2 PWA (Next.js)

- Service Worker cachea shell y assets.
- IndexedDB guarda tickets activos para visualización offline.
- Las mutaciones offline se encolan y se reintentan al recuperar conexión (implementación pendiente).

### 5.3 Matriz de conflicto

| Entidad | Estrategia |
|---------|------------|
| `orders` | Server wins (autoridad financiera) |
| `wallet_transactions` | Server wins (ledger inmutable) |
| `settlements` | Server wins |
| `chat_messages` | Last-write-wins por `device_timestamp`; merge |
| `items` | Server wins (catálogo read-only en mobile) |
| `user_profile` | Client wins en nombre/avatar; server wins en roles |

---

## 6. Tiempo Real (Socket.io)

### 6.1 Conexión

```javascript
const socket = io('https://api.nexored.app/business/{businessId}', {
  auth: { token: accessToken },
  transports: ['websocket', 'polling'],
});
```

- El JWT se valida en el handshake.
- El servidor extrae `userId`, `businessId` y `role` de la membresía.
- Si el usuario no pertenece al negocio, se desconecta.

### 6.2 Rooms

| Room | Propósito |
|------|-----------|
| `business:{businessId}` | Todos los eventos del negocio |
| `business:{businessId}:{role}` | Segmentación por rol |
| `user:{userId}` | Notificaciones personales |
| `order:{orderId}` | Participantes de una orden |
| `thread:{threadId}` | Chat contextual |

### 6.3 Eventos

**Servidor → cliente**

| Evento | Payload |
|--------|---------|
| `order:created` | `{ orderId, itemRef, customerPhone, expiresAt }` |
| `order:status_changed` | `{ orderId, fromStatus, toStatus, actorId, actorRole }` |
| `order:scan` | `{ orderId, scanType, actorId, location? }` |
| `wallet:updated` | `{ walletId, currency, balance, heldBalance, delta, reason }` |
| `chat:message` | `{ threadId, messageId, senderId, senderRole, content }` |
| `notification:new` | `{ userId, type, title, body, deepLink }` |
| `settlement:status` | `{ settlementId, status, amount, currency }` |
| `broadcast:new` | `{ broadcastId, title, content, sentAt }` |

**Cliente → servidor**

| Evento | Payload |
|--------|---------|
| `chat:send` | `{ threadId, content, mediaUrl? }` |
| `order:ack_scan` | `{ orderId, scanType, qrToken }` |
| `presence:heartbeat` | `{}` |

### 6.4 Estado actual y riesgos

- `ChatGateway` declara `namespace: '/business/:businessId'` de forma literal; Socket.io no resuelve `:businessId` como parámetro. Debe migrarse a un namespace dinámico validado o a rooms por negocio.
- CORS actual: `origin: '*'`. Producción debe usar allowlist.
- No hay rate limit por conexión implementado; el límite documentado es objetivo.

---

## 7. Dominio Transporte

### 7.1 Entidades

| Entidad | Rol |
|---------|-----|
| `Vehicle` | Ómnibus del chofer |
| `Trip` | Viaje publicado (origen, destino, salida, capacidad, precio) |
| `TripStop` | Paradas con precio por tramo |
| `TripEvent` | Incidencias (llegada, rotura, retraso, transbordo) |
| `Booking` | Cupo vendido (sin asiento numerado) |
| `Parcel` | Encomienda |
| `AgentNetworkLink` | Relación permanente chofer ↔ agente |
| `TripAgentPermission` | Comisión/jerarquía por viaje |
| `CommissionLedger` | Contabilidad de comisiones |
| `TripMessage` | Chat/anuncios (WebSocket, BLE, SMS) |
| `TerminalAlertAck` | Confirmación de alerta de terminal |
| `TripReview` | Rating 360° |
| `OperatorSubscription` | Suscripción SaaS del operador |

### 7.2 Estados

**Trip**

```
SCHEDULED ──▶ BOARDING ──▶ IN_TRANSIT ──▶ TERMINAL_STOP ──▶ FINISHED
     │            │             │                │
     ├──▶ DELAYED ├──▶ DELAYED  ├──▶ BREAKDOWN   └──▶ CANCELLED
     ├──▶ CANCELLED             └──▶ TRANSFERRED
     └──▶ BREAKDOWN
```

**Booking**

```
RESERVED ──▶ BOARDED ──▶ ALIGHTED
    │           │
    ├──▶ NO_SHOW├──▶ CANCELLED
    └──▶ CANCELLED
    └──▶ TRANSFERRED
```

### 7.3 Red de agentes N:M

```
Driver (N1)
  ├── Agent A (N1) ──▶ Subagent A1 (N2) ──▶ Subagent A2 (N3)
  └── Agent B (N1)
```

- `agent_network_links` define la relación permanente y la comisión por defecto.
- `trip_agent_permissions` sobreescribe la comisión para un viaje concreto.
- La jerarquía es **por viaje**: un agente puede ser N1 en un viaje y N2 en otro.

### 7.4 Comisión en cascada

Al abordar/cobrar:

1. Se toma el monto cobrado (`Booking.amount_collected`).
2. Se calcula la comisión del nivel superior según `comm_type`/`comm_value`.
3. Cada nivel cede una parte al siguiente y retiene `net_retained`.
4. Se inserta una fila por beneficiario en `commission_ledger`.
5. La suma de `net_retained` debe igualar la comisión total.

Detalle y ejemplos: [`COMMISSION_MODEL.md`](COMMISSION_MODEL.md).

### 7.5 BLE

- Chófer = Peripheral: advertising + GATT server.
- Pasajero = Central: scanner + GATT client.
- `ble_session_key` se entrega por HTTPS al comprar el boleto.
- Los anuncios van cifrados; sin clave son ilegibles.
- El protocolo completo está en [`BLE_PROTOCOL.md`](BLE_PROTOCOL.md).

### 7.6 Privacidad jerárquica

```
Si currentUser es driver, vendedor o subordinado del vendedor:
    → datos completos del pasajero
Si no:
    → { status: "OCCUPIED", origin_stop, destination_stop }
```

La función `get_subordinate_agents(trip_id, user_id)` resuelve el árbol recursivo. **No está migrada todavía.**

### 7.7 Transbordo

1. El chofer reporta `BREAKDOWN`.
2. Selecciona viaje de rescate.
3. En una transacción:
   - `bookings.trip_id` → viaje de rescate, `status = TRANSFERRED`.
   - `parcels.trip_id` → viaje de rescate.
   - `commission_ledger` se reasigna o se conserva con referencia al viaje original.
   - Se crea `TripEvent(type=transfer_completed)`.
4. Se notifica a agentes y pasajeros.

### 7.8 Ratings 360°

- Solo califica quien tiene `Booking.status = BOARDED/ALIGHTED`.
- Targets: `DRIVER`, `VEHICLE`, `AGENT`, `PASSENGER`.
- Ventana: 48 h post-viaje.
- `@@unique([trip_id, reviewer_id, target_type, target_id])` evita duplicados.

---

## 8. Flujos Críticos

### 8.1 Creación de orden (SaaS)

```
AGENT                          BACKEND                         PWA
  │ POST /orders                 │                              │
  │─────────────────────────────▶│ 1. Valida item + stock       │
  │                              │ 2. Congela precios           │
  │                              │ 3. Crea Order(RESERVED)      │
  │                              │ 4. Crea OrderEvent           │
  │                              │ 5. Reserva stock             │
  │                              │ 6. Genera QR + magic link    │
  │◀─────────────────────────────│                              │
  │ comparte magic link          │                              │
  │                              │◀──── GET /public/tickets/:qr │
  │                              │─────▶ Order + QR + tracking  │
```

### 8.2 Pago y entrega

```
CASHIER                    BACKEND                     COURIER
  │ scan PICKUP              │                            │
  │─────────────────────────▶│ RESERVED → AT_COUNTER      │
  │ pay                      │                            │
  │─────────────────────────▶│ AT_COUNTER → PAID/COMPLETED│
  │                          │                            │
  │                          │◀──── scan #1 (PICKUP) ─────│
  │                          │      PAID → IN_TRANSIT     │
  │                          │◀──── scan #2 (DELIVERY) ───│
  │                          │      IN_TRANSIT → COMPLETED│
```

### 8.3 Settlement

```
AGENT                    BACKEND                     OWNER
  │ POST /settlements       │                           │
  │────────────────────────▶│ REQUESTED                 │
  │                         │ held_balance += amount    │
  │◀────────────────────────│                           │
  │                         │◀──── mark-paid ───────────│
  │                         │      MARKED_PAID          │
  │                         │─────▶ notificación        │
  │ POST /confirm           │                           │
  │────────────────────────▶│ CONFIRMED                 │
  │                         │ held_balance -= amount    │
  │◀────────────────────────│                           │
```

---

## 9. Decisiones de Arquitectura

| Decisión | Elección | Razón |
|----------|----------|-------|
| Auth | InsForge Auth + fallback JWT local | Proveedor gestionado; fallback para disponibilidad |
| Tenancy SaaS | `business_id` | Aislamiento por comercio |
| Tenancy transporte | `driver_id` | El operador es el tenant; los agentes son N:M |
| Dinero | `Int` en unidades menores | Precisión; evitar floats |
| Estado | State machine explícita + `order_events` | Auditabilidad |
| Offline | Drift + cola + `client_sync_id` | Operación en carretera |
| Tiempo real | Socket.io + rooms | Ecosistema NestJS |
| Storage | RustFS S3-compatible | Self-hosted; R2 opcional |
| Comisiones transporte | Ledger separado (`commission_ledger`) | No mezclar con wallets SaaS |

ADRs: [`adr/`](adr/).

---

## 10. Límites y Deuda Conocida

1. La extensión Prisma multi-tenant no está aplicada (retorno de `$extends` ignorado).
2. El contexto de tenant es un singleton (race conditions).
3. No hay RLS ni `get_subordinate_agents()` migradas.
4. `Role` no incluye `SYSTEM`; el worker de expiración usa un actor inválido.
5. `holdAmount` mueve `balance` y `held_balance` a la vez.
6. PWA usa `localStorage` para tokens.
7. `ChatGateway` usa CORS `*` y namespace literal.
8. No hay tests ni ESLint config en backend.
9. El dominio transporte solo tiene esquema; faltan módulos, endpoints y workers.
10. BLE y sync offline están diseñados, no implementados.

El detalle accionable está en [`AGENTS.md`](../AGENTS.md) §11 y [`ROADMAP.md`](ROADMAP.md).

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Principal Engineer — NEXORED
