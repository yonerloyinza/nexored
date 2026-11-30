# NEXORED — Diccionario de Base de Datos

> Esquema real de PostgreSQL/Prisma, relaciones, índices y reglas del ledger financiero.
>
> **Fuente de verdad:** [`apps/backend/prisma/schema.prisma`](../apps/backend/prisma/schema.prisma). Este documento lo resume; si hay discrepancia, gana el schema.

---

## 1. Convenciones

| Elemento | Convención | Ejemplo |
|----------|------------|---------|
| Tablas | `snake_case`, plural | `business_members` |
| Columnas | `snake_case` | `business_id`, `created_at` |
| Modelos Prisma | `PascalCase` | `BusinessMember`, `OrderEvent` |
| Enums Prisma | `PascalCase` | `OrderStatus`, `ItemType` |
| Valores de enum | `SCREAMING_SNAKE` | `RESERVED`, `PHYSICAL_PRODUCT` |
| IDs | `uuid()` → **UUID v4** | `@id @default(uuid()) @db.Uuid` |
| Dinero | `Int` en unidades menores | `base_price Int` |
| Timestamps | `Timestamptz` | `created_at @db.Timestamptz` |
| FKs | `onDelete` explícito | `Cascade`, `SetNull` |

> **No se usa UUID v7.** El schema actual genera UUID v4. Migrar a v7 requiere una migración explícita y un ADR.

---

## 2. Enums

### 2.1 Enums implementados

```prisma
enum Role { OWNER CASHIER AGENT COURIER }

enum BusinessMemberStatus { ACTIVE PENDING_APPROVAL BLOCKED }

enum ItemType { PHYSICAL_PRODUCT TICKET_PASSAGE RESTAURANT_PROMO }

enum ItemVisibility { PUBLIC APPROVAL_REQUIRED }

enum OrderStatus { RESERVED AT_COUNTER PAID IN_TRANSIT COMPLETED CANCELLED EXPIRED }

enum OrderDeliveryType { PICKUP DELIVERY }

enum PaymentMethod { CASH CARD TRANSFER WALLET COD }

enum WalletType { COMMISSION CASH }

enum Currency { CUP MLC USD EUR }

enum SettlementStatus { REQUESTED MARKED_PAID CONFIRMED DISPUTED CANCELLED }

enum SettlementMethod { TRANSFER CASH }

enum ScanType { PICKUP DELIVERY }

enum ChatParticipantRole { BUSINESS AGENT CUSTOMER }

enum AppointmentStatus { PENDING CONFIRMED CANCELLED COMPLETED NO_SHOW AUTO_EXPIRED }

enum AppointmentType { SERVICE TRIP RESERVATION CONSULTATION }

enum TripStatus { SCHEDULED BOARDING IN_TRANSIT TERMINAL_STOP DELAYED BREAKDOWN TRANSFERRED FINISHED CANCELLED }

enum BookingStatus { RESERVED BOARDED ALIGHTED NO_SHOW CANCELLED TRANSFERRED }

enum CommissionType { FIXED PERCENTAGE }

enum MessageTransport { WEBSOCKET BLE_OFFLINE SMS_FALLBACK }

enum MessageCategory { BROADCAST TERMINAL_ALERT DIRECT_CHAT PASSENGER_ACK }

enum ReviewTargetType { DRIVER VEHICLE AGENT PASSENGER }
```

### 2.2 Actores que **no** son roles Prisma

`CUSTOMER` y `SYSTEM` existen en `packages/shared-types` como actores de dominio. **No** están en el enum `Role` de Prisma, por lo que no pueden persistirse en `business_members.role` ni en `order_events.actor_role` sin una migración.

---

## 3. Modelos por Dominio

### 3.1 Identidad y tenancy SaaS

#### `users`

| Columna | Tipo | Notas |
|---------|------|-------|
| `id` | `uuid` PK | UUID v4 |
| `email` | `varchar(255)` unique nullable | Puede ser null si solo hay teléfono |
| `phone` | `varchar(32)` unique nullable | |
| `password_hash` | `varchar(255)` nullable | Argon2id; **null** si el usuario solo existe en InsForge |
| `full_name` | `varchar(128)` | |
| `avatar_url` | `varchar(512)` nullable | |
| `is_active` | `boolean` default `true` | |
| `created_at` / `updated_at` | `timestamptz` | |

Índices: `(phone)`, `(email)`.

> El usuario local se sincroniza desde InsForge (`syncUserFromInsforge`). El `id` local puede coincidir con el ID de InsForge cuando se crea desde el proveedor.

#### `businesses`

Tenant del dominio SaaS.

| Columna | Tipo | Notas |
|---------|------|-------|
| `id` | `uuid` PK | |
| `name` | `varchar(128)` | |
| `slug` | `varchar(64)` unique | Usado en URLs públicas |
| `description` | `text` nullable | |
| `logo_url` / `cover_url` | `varchar(512)` nullable | |
| `address` | `varchar(256)` nullable | |
| `latitude` / `longitude` | `float` nullable | |
| `phone` / `email` / `website` | varchar | |
| `timezone` | `varchar(64)` default `America/Havana` | |
| `currency_list` | `Currency[]` default `[]` | Divisas habilitadas |
| `default_ttl_minutes` | `int` default `120` | TTL de reservas |
| `guarantee_days` | `int` default `7` | Ventana de garantía de comisiones |
| `catalog_visibility` | `ItemVisibility` default `PUBLIC` | |
| `is_active` | `boolean` default `true` | |

Índices: `(slug)`, `(is_active)`.

#### `business_members`

| Columna | Tipo | Notas |
|---------|------|-------|
| `id` | `uuid` PK | |
| `business_id` | `uuid` FK → `businesses` | `onDelete: Cascade` |
| `user_id` | `uuid` FK → `users` | `onDelete: Cascade` |
| `role` | `Role` | `OWNER`, `CASHIER`, `AGENT`, `COURIER` |
| `status` | `BusinessMemberStatus` default `ACTIVE` | |
| `invited_by` | `uuid` nullable | Sin FK declarada |
| `joined_at` | `timestamptz` | |

Restricciones: `@@unique([business_id, user_id])`.
Índices: `(business_id)`, `(user_id)`, `(role)`, `(status)`.

> El rol se resuelve **por negocio**. Un usuario puede ser `OWNER` en un negocio y `AGENT` en otro.

---

### 3.2 Catálogo polimórfico

#### `items`

| Columna | Tipo | Notas |
|---------|------|-------|
| `id` | `uuid` PK | |
| `business_id` | `uuid` FK → `businesses` | Cascade |
| `type` | `ItemType` | `PHYSICAL_PRODUCT`, `TICKET_PASSAGE`, `RESTAURANT_PROMO` |
| `name` | `varchar(128)` | |
| `description` | `text` nullable | |
| `base_price` | `int` | Unidades menores |
| `currency` | `Currency` | |
| `stock_quantity` | `int` default `0` | **`0` = sin stock** |
| `reserved_quantity` | `int` default `0` | Stock bloqueado por reservas |
| `ttl_minutes` | `int` nullable | Override del TTL del negocio |
| `visibility` | `ItemVisibility` default `PUBLIC` | |
| `requires_approval` | `boolean` default `false` | |
| `is_active` | `boolean` default `true` | |
| `sort_order` | `int` default `0` | |
| `details` | `json` | Campos específicos por tipo |
| `marketing_images` | `string[]` default `[]` | |
| `marketing_pdf_url` | `text` nullable | |
| `marketing_copy` | `text` nullable | |
| `referral_code` | `varchar(32)` unique | Código del agente |

Índices: `(business_id)`, `(business_id, type)`, `(business_id, is_active)`, `(referral_code)`.

**Regla de stock:** `stock_quantity` es finito. No existe `unlimited_stock`; los ítems digitales o servicios ilimitados requieren agregar ese flag antes de usarse. `available = stock_quantity - reserved_quantity`.

**Campos por tipo (`details`):**

| Tipo | Ejemplo de `details` |
|------|----------------------|
| `PHYSICAL_PRODUCT` | `{ "variants": [{ "sku": "A-1", "name": "Talla M", "stock": 5 }], "images": [] }` |
| `TICKET_PASSAGE` | `{ "required_fields": ["full_name", "document_id"], "ticket_template_url": "..." }` |
| `RESTAURANT_PROMO` | `{ "benefit_description": "...", "daily_cap": 20, "commission_type": "PERCENTAGE", "commission_value": 10 }` |

> `details` no está validado por un JSON Schema en el backend. Cada tipo debe validarse en el servicio correspondiente.

#### `stock_events`

Audit trail de cambios de stock. No es inmutable por política explícita, pero **no debe actualizarse**.

| Columna | Tipo | Notas |
|---------|------|-------|
| `item_id` | `uuid` FK → `items` | Cascade |
| `business_id` | `uuid` FK → `businesses` | Cascade |
| `change` | `int` | Positivo o negativo |
| `reason` | `varchar(64)` | `reservation`, `sale`, `release`, `adjustment` |
| `reference_id` | `uuid` nullable | Orden u operación |
| `previous_qty` / `new_qty` | `int` | |

Índices: `(item_id)`, `(business_id)`, `(created_at)`.

---

### 3.3 Órdenes y ledger SaaS

#### `orders`

| Columna | Tipo | Notas |
|---------|------|-------|
| `id` | `uuid` PK | |
| `business_id` | `uuid` FK | Cascade |
| `customer_id` | `uuid` FK → `users` nullable | `SetNull` |
| `customer_phone` | `varchar(32)` | Obligatorio; permite compra sin cuenta |
| `customer_name` | `varchar(128)` nullable | |
| `agent_id` | `uuid` FK → `users` nullable | `SetNull` |
| `courier_id` | `uuid` FK → `users` nullable | `SetNull` |
| `cashier_id` | `uuid` FK → `users` nullable | `SetNull` |
| `base_price` | `int` | Congelado al crear |
| `final_price` | `int` | Congelado al crear |
| `commission_amount` | `int` | Congelado al crear |
| `delivery_fee` | `int` default `0` | |
| `currency` | `Currency` | |
| `status` | `OrderStatus` default `RESERVED` | |
| `delivery_type` | `OrderDeliveryType` default `PICKUP` | |
| `payment_method` | `PaymentMethod` nullable | |
| `qr_token` | `varchar(64)` unique | QR del cliente |
| `magic_link_token` | `text` unique | Enlace mágico |
| `magic_link_expires` | `timestamptz` | |
| `reserved_at` | `timestamptz` default `now()` | |
| `expires_at` | `timestamptz` | TTL de la reserva |
| `paid_at` / `completed_at` / `cancelled_at` | `timestamptz` nullable | |
| `delivery_address` | `text` nullable | |
| `delivery_lat` / `delivery_lng` | `float` nullable | |
| `delivery_notes` | `text` nullable | |

Índices: `(business_id)`, `(business_id, status)`, `(business_id, created_at)`, `(agent_id)`, `(courier_id)`, `(customer_phone)`, `(qr_token)`, `(magic_link_token)`, `(expires_at)`.

> **No existe `Order.settlement`.** Los settlements son retiros de wallet y no se vinculan a una orden. El schema lo deja explícito con el comentario `settlement removed`.

#### `order_items`

| Columna | Tipo | Notas |
|---------|------|-------|
| `order_id` | `uuid` FK → `orders` | Cascade |
| `item_id` | `uuid` FK → `items` | Cascade |
| `quantity` | `int` default `1` | |
| `unit_price` / `total_price` | `int` | Precio congelado |
| `currency` | `Currency` | |
| `variant_sku` / `variant_name` | varchar nullable | |
| `passenger_data` | `json` nullable | Formulario dinámico de pasajes |

Índices: `(order_id)`, `(item_id)`.

#### `order_events` — audit trail inmutable

| Columna | Tipo | Notas |
|---------|------|-------|
| `id` | `uuid` PK | |
| `order_id` | `uuid` FK → `orders` | Cascade |
| `business_id` | `uuid` FK → `businesses` | Cascade |
| `from_status` | `OrderStatus` nullable | |
| `to_status` | `OrderStatus` | |
| `actor_id` | `uuid` **NOT NULL** | FK lógica a `users`; sin relación Prisma declarada |
| `actor_role` | `Role` **NOT NULL** | |
| `note` | `text` nullable | |
| `metadata` | `json` nullable | `scan_type`, coordenadas, etc. |
| `device_timestamp` | `timestamptz` | Timestamp del dispositivo |
| `created_at` | `timestamptz` default `now()` | |

Índices: `(order_id)`, `(business_id)`, `(actor_id)`, `(created_at)`.

> **Deuda:** `actor_id` es `NOT NULL` y `actor_role` no admite `SYSTEM`. La expiración TTL usa `id: 'system'`, que no es un UUID válido. Ver `AGENTS.md` §11.

**Regla de inmutabilidad:** `orders`, `order_events`, `wallets`, `wallet_transactions`, `settlements` y `commission_ledger` no se actualizan ni se borran. Los cambios de estado se hacen por la state machine y siempre generan un `order_event`.

---

### 3.4 Wallets y settlements

#### `wallets`

| Columna | Tipo | Notas |
|---------|------|-------|
| `id` | `uuid` PK | |
| `business_id` | `uuid` FK | Cascade |
| `user_id` | `uuid` FK → `users` | Cascade |
| `type` | `WalletType` | `COMMISSION` (agentes) o `CASH` (couriers) |
| `currency` | `Currency` | |
| `balance` | `int` default `0` | Saldo **total** |
| `held_balance` | `int` default `0` | Retenido |

**Clave única real:** `@@unique([business_id, user_id, type, currency])`.

**Semántica:**

```
balance          = saldo total
held_balance     = parte retenida (settlement en curso, garantía)
availableBalance = balance - held_balance
```

> **Deuda:** `WalletService.holdAmount()` incrementa `held_balance` **y** decrementa `balance`, por lo que `available` baja dos veces. La semántica correcta es solo mover a `held_balance`; `balance` no cambia. Ver `AGENTS.md` §11.

#### `wallet_transactions`

| Columna | Tipo | Notas |
|---------|------|-------|
| `id` | `uuid` PK | |
| `wallet_id` | `uuid` FK → `wallets` | Cascade |
| `business_id` | `uuid` FK | Cascade |
| `user_id` | `uuid` FK | Cascade |
| `type` | `WalletType` | Copia denormalizada |
| `currency` | `Currency` | Copia denormalizada |
| `amount` | `int` | Positivo/negativo según razón |
| `balance_after` | `int` | Snapshot |
| `reason` | `varchar(64)` | `commission_earned`, `settlement_requested`, `settlement_confirmed`, `commission_released`, etc. |
| `reference_id` | `uuid` nullable | Settlement, orden, etc. |
| `reference_type` | `varchar(32)` nullable | |
| `idempotency_key` | `varchar(64)` **unique** | Deduplicación |

Índices: `(wallet_id)`, `(business_id)`, `(user_id)`, `(reference_id)`, `(created_at)`.

> La idempotencia **solo** existe a nivel de `wallet_transactions`. No hay tabla `idempotency_keys` global ni middleware que deduplique `Idempotency-Key` en todos los endpoints.

#### `settlements`

| Columna | Tipo | Notas |
|---------|------|-------|
| `id` | `uuid` PK | |
| `business_id` | `uuid` FK | Cascade |
| `requester_id` | `uuid` FK → `users` | Cascade |
| `confirmer_id` | `uuid` FK → `users` nullable | `SetNull` |
| `wallet_id` | `uuid` FK → `wallets` | Cascade |
| `amount` | `int` | |
| `currency` | `Currency` | |
| `method` | `SettlementMethod` | `TRANSFER` o `CASH` |
| `status` | `SettlementStatus` default `REQUESTED` | |
| `evidence_url` | `varchar(512)` nullable | |
| `confirmer_note` | `text` nullable | |
| `requested_at` | `timestamptz` | |
| `marked_paid_at` | `timestamptz` nullable | |
| `confirmed_at` | `timestamptz` nullable | |
| `cancelled_at` | `timestamptz` nullable | |

Índices: `(business_id)`, `(business_id, status)`, `(requester_id)`, `(wallet_id)`.

**Flujo dual-confirmation:**

```
REQUESTED ──▶ MARKED_PAID ──▶ CONFIRMED
    │              │
    │              └──▶ DISPUTED
    └──▶ CANCELLED
```

| Transición | Actor permitido por el controlador |
|------------|-----------------------------------|
| Crear (`REQUESTED`) | `AGENT`, `COURIER` |
| `mark-paid` | `OWNER` |
| `confirm` | `AGENT`, `COURIER` |
| `dispute` | `AGENT`, `COURIER`, `OWNER` |
| `cancel` | `AGENT`, `COURIER` |

---

### 3.5 Chat y broadcast

#### `chat_threads`

| Columna | Tipo | Notas |
|---------|------|-------|
| `business_id` | `uuid` FK nullable | **Opcional** (migración `20261128191557`) |
| `order_id` | `uuid` unique nullable | Hilo por orden |
| `title` | `varchar(128)` nullable | |

> `business_id` es nullable para permitir hilos de transporte o de cita sin negocio.

#### `chat_participants`

`(thread_id, user_id)` unique; `role` es `ChatParticipantRole`; `last_read_at` para no leídos.

#### `chat_messages`

`thread_id`, `sender_id`, `content`, `media_url`, `media_type`, `created_at`.

#### `broadcast_messages`

`business_id`, `sender_id`, `title`, `content`, `media_url`, `sent_at`. Sin tabla de lecturas.

---

### 3.6 Auth y seguridad

#### `refresh_tokens`

| Columna | Tipo | Notas |
|---------|------|-------|
| `user_id` | `uuid` FK | Cascade |
| `token_hash` | `varchar(128)` | Hash, nunca el token plano |
| `user_agent` | `text` nullable | |
| `ip_address` | `varchar(45)` nullable | |
| `expires_at` | `timestamptz` | 7 días |
| `revoked_at` | `timestamptz` nullable | Rotación |

Índices: `(user_id)`, `(token_hash)`, `(expires_at)`.

#### `otp_verifications`

| Columna | Tipo | Notas |
|---------|------|-------|
| `user_id` | `uuid` nullable | |
| `phone` | `varchar(32)` | Acepta teléfono o email según InsForge |
| `code_hash` | `varchar(128)` | |
| `purpose` | `varchar(32)` | `login`, `history_access`, `phone_change` |
| `attempts` | `int` default `0` | |
| `max_attempts` | `int` default `5` | |
| `expires_at` | `timestamptz` | |
| `verified_at` | `timestamptz` nullable | |

El rate limit de solicitudes (5/min) se aplica en `AuthService`, no en base de datos.

#### `security_events`

`business_id` y `user_id` nullable; `event_type`, `severity`, `description`, `metadata`, `ip_address`, `user_agent`.

> Se escribe desde el filtro/servicios, pero **no hay trigger** que garantice inmutabilidad ni cobertura de todos los eventos.

---

### 3.7 Reputación

#### `reputation_scores`

Métricas por `(business_id, user_id, role)`:

- `payment_punctuality`, `conversion_rate`, `closure_rate` → `float`
- `avg_response_time`, `total_orders`, `completed_orders`, `expired_orders`, `disputed_settlements` → `int`
- `calculated_at`

> Son métricas, no dinero; por eso usan `float`. El cálculo automático **no está implementado**; la tabla existe sin job que la actualice.

---

### 3.8 Agent landings y citas

#### `agent_landings`

Página pública del agente: `user_id`, `slug` unique, `title`, `bio`, `avatar_url`, `cover_url`, `phone`, `whatsapp`, `email`, `is_active`.

#### `agent_promoted_items`

Ítems que el agente promociona en su landing.

- `landing_id` FK → `agent_landings`
- `item_id` FK → `items`
- `business_id` FK → `businesses`
- `sort_order`, `is_featured`, `custom_title`, `custom_copy`
- `@@unique([landing_id, item_id])`

#### `appointments`

| Grupo | Columnas |
|-------|----------|
| Vínculos | `landing_id`, `agent_id`, `item_id?`, `business_id?`, `order_id?` unique |
| Cliente | `customer_name`, `customer_phone`, `customer_email?`, `customer_notes?` |
| Cita | `type`, `title`, `description?`, `scheduled_at`, `duration_minutes`, `location?`, `meeting_link?` |
| Estado | `status`, `confirmed_at?`, `cancelled_at?`, `cancel_reason?`, `completed_at?` |
| Extra | `details` JSON, `chat_thread_id?` unique, `chat_expires_at?` |

Índices: `(landing_id)`, `(agent_id)`, `(status)`, `(scheduled_at)`, `(customer_phone)`.

**Estados:** `PENDING → CONFIRMED → COMPLETED`; alternos `CANCELLED`, `NO_SHOW`, `AUTO_EXPIRED`.

> `AUTO_EXPIRED` está en el enum pero **no hay worker** que lo aplique.

---

### 3.9 Dominio transporte

> **Estado:** tablas creadas por la migración `20261129161145_transport_domain`. **No hay módulos REST** para trips/bookings/parcels; solo esquema.

Todas las tablas de transporte se scopan por `driver_id` (directa o vía `trip.driver_id`). **No tienen `business_id`.**

#### `vehicles`

`driver_id`, `plate_number` unique, `model_name`, `total_capacity`, `has_ac`, `photo_url`, `avg_rating`, `total_reviews`.

#### `trips`

| Columna | Tipo | Notas |
|---------|------|-------|
| `driver_id` | `uuid` FK → `users` | Tenant del viaje |
| `assistant_id` | `uuid` nullable | |
| `vehicle_id` | `uuid` FK → `vehicles` | |
| `origin_name` / `destination_name` | `varchar(100)` | |
| `departure_time` | `timestamptz` | |
| `estimated_arrival` | `timestamptz` nullable | |
| `total_capacity` | `int` | Capacidad, **sin asiento numerado** |
| `base_price` | `int` | Unidades menores |
| `currency` | `Currency` default `CUP` | |
| `status` | `TripStatus` default `SCHEDULED` | |
| `ble_session_key` | `varchar(64)` | Clave BLE por viaje |
| `transferred_to_trip_id` | `uuid` nullable | Auto-relación de transbordo |
| `current_lat` / `current_lng` | `float` nullable | Última posición |
| `last_gps_at` | `timestamptz` nullable | |

Índices: `(driver_id)`, `(driver_id, status)`, `(departure_time)`.

#### `trip_stops`

`trip_id`, `stop_order`, `stop_name`, `lat`, `lng`, `segment_price` (nullable), `estimated_arrival`, `actual_arrival`, `actual_departure`, `is_terminal_break`.
`@@unique([trip_id, stop_order])`.

#### `trip_events`

`trip_id`, `reported_by`, `event_type` (`stop_arrived`, `break_started`, `departure_warning`, `breakdown`, `transfer_completed`), `description`, `lat`, `lng`.

#### `agent_network_links`

Relación permanente chofer ↔ agente (N:M).

| Columna | Notas |
|---------|-------|
| `driver_id` | Operador |
| `parent_user_id` | Superior en la jerarquía |
| `agent_id` | Agente |
| `hierarchy_level` | 1 = directo |
| `default_comm_type` / `default_comm_value` | Comisión por defecto |
| `default_parcel_comm_value` | Comisión de encomiendas |
| `is_active` | |

`@@unique([driver_id, parent_user_id, agent_id])`.

#### `trip_agent_permissions`

Override de comisión por viaje. `@@unique([trip_id, agent_id])`.

#### `bookings`

| Grupo | Columnas |
|-------|----------|
| Identidad | `ticket_code` unique (12 chars), `trip_id`, `client_sync_id?` unique |
| Pasajero | `passenger_user_id?`, `passenger_name`, `passenger_phone`, `has_app_installed` |
| Venta | `sold_by_user_id`, `agreed_price`, `amount_collected`, `collected_by_user_id?` |
| Tramos | `boarding_stop_id?`, `alighting_stop_id?`, `exact_dropoff_note?` |
| Estado | `status`, `boarded_at?`, `boarded_lat?`, `boarded_lng?`, `alighted_at?` |

Índices: `(trip_id)`, `(trip_id, status)`, `(sold_by_user_id)`, `(passenger_phone)`, `(ticket_code)`.

> **Sin `seat_number`.** El viaje es por capacidad, no por asiento.

#### `parcels`

`tracking_code` unique, `trip_id`, `sold_by_user_id`, datos de remitente/destinatario, `delivery_stop_id?`, `description`, `photo_url?`, `fee_amount`, `is_paid`, `status` (string: `pending`, `in_custody`, `delivered`, `transferred`), `delivered_at?`, `client_sync_id?` unique.

> `status` es `varchar`, no enum. Es deuda: debería migrarse a un enum `ParcelStatus`.

#### `commission_ledger`

| Columna | Tipo | Notas |
|---------|------|-------|
| `trip_id` | `uuid` FK | Cascade |
| `booking_id` / `parcel_id` | `uuid` nullable | Origen de la comisión |
| `payer_user_id` | `uuid` FK | |
| `beneficiary_user_id` | `uuid` FK | |
| `hierarchy_level` | `int` | |
| `gross_commission` | `int` | Unidades menores |
| `ceded_to_subagents` | `int` default `0` | |
| `net_retained` | `int` | |
| `settlement_status` | `varchar(20)` default `pending` | `pending`, `settled` |
| `settled_at` | `timestamptz` nullable | |

Índices: `(trip_id)`, `(beneficiary_user_id)`, `(settlement_status)`.

> Ledger **separado** de `wallet_transactions`. No se mezclan comisiones de transporte con wallets SaaS.

#### `trip_messages`

`trip_id`, `sender_id`, `recipient_id?`, `booking_id?`, `category`, `transport` (`WEBSOCKET`, `BLE_OFFLINE`, `SMS_FALLBACK`), `content`, `countdown_seconds?`, `client_sync_id?` unique.

#### `terminal_alert_acks`

`message_id`, `booking_id`, `ack_status` (`read`, `on_my_way`, `on_board`), `transport`, `responded_at`. `@@unique([message_id, booking_id])`.

#### `trip_reviews`

`trip_id`, `booking_id?`, `reviewer_id`, `target_type`, `target_id`, `rating` (1–5), `tags[]`, `comment`.
`@@unique([trip_id, reviewer_id, target_type, target_id])`.

#### `operator_subscriptions`

`driver_id`, `plan_name`, `monthly_fee`, `per_passenger_fee`, `prepaid_balance`, `status` (`active`, `past_due`, `suspended`), `valid_until`.

---

## 4. Relaciones Principales

```
User ──◀ BusinessMember ▶── Business
                                  │
        ┌─────────────────────────┼──────────────────────────┐
        ▼                         ▼                          ▼
      Item                     Order                      Wallet
        │                         │                          │
        ▼                         ▼                          ▼
   StockEvent                OrderItem              WalletTransaction
                                  │                          │
                                  ▼                          ▼
                             OrderEvent                  Settlement

User(driver) ──◀ Vehicle ──◀ Trip ──◀ TripStop
                               │
       ┌───────────┬───────────┼───────────┬────────────┐
       ▼           ▼           ▼           ▼            ▼
    Booking     Parcel   CommissionLedger TripMessage  TripReview
       │                       │
       ▼                       ▼
 TerminalAlertAck          (ledger separado)
```

---

## 5. Índices y Rendimiento

| Tabla | Índice | Uso |
|-------|--------|-----|
| `orders` | `(business_id, status)` | Bandeja por estado |
| `orders` | `(business_id, created_at)` | Historial paginado |
| `orders` | `(expires_at)` | Worker de expiración |
| `orders` | `(qr_token)` | Scan |
| `orders` | `(customer_phone)` | Historial del cliente |
| `wallet_transactions` | `(wallet_id, created_at)` | Extracto |
| `settlements` | `(business_id, status)` | Bandeja de liquidaciones |
| `trips` | `(driver_id, status)` | Panel del operador |
| `bookings` | `(trip_id, status)` | Manifiesto |
| `bookings` | `(ticket_code)` | Abordaje |
| `commission_ledger` | `(beneficiary_user_id)` | Comisiones por agente |

**Consultas cursor-based:** el backend usa `take: n + 1` y `cursor: { id }` para detectar `hasMore`. No hay paginación por offset.

---

## 6. Reglas del Ledger Financiero

1. **Inmutabilidad:** no `UPDATE`/`DELETE` en `orders`, `order_events`, `wallets`, `wallet_transactions`, `settlements`, `commission_ledger`.
2. **Unidades menores:** todos los montos son `Int`. Nunca `Float`/`Decimal` para dinero.
3. **Sin conversión implícita:** cada wallet está atada a una `currency`. Convertir requiere un settlement explícito.
4. **Idempotencia:** `wallet_transactions.idempotency_key` es unique. Los reintentos devuelven la misma transacción.
5. **Doble confirmación:** un settlement solo pasa a `CONFIRMED` cuando el solicitante confirma la recepción.
6. **Auditoría:** cada transición de orden crea un `order_event` con actor, rol, timestamp de dispositivo y metadata.

---

## 7. Multi-Tenancy y RLS

### 7.1 Estado actual

- El filtro de aplicación por `business_id` es **obligatorio** y se hace en los servicios.
- `BusinessScopeGuard` valida la membresía, pero lee `businessId` también de body/query (deuda).
- La extensión Prisma existe (`prisma.extension.ts`), pero `PrismaService` **ignora el retorno de `$extends`**, así que no está aplicada.
- El contexto de tenant se guarda en un singleton (`currentBusinessId`), lo que genera race conditions entre requests.

### 7.2 RLS: no implementado

**No hay políticas RLS en `prisma/migrations`.** No existe `current_setting('app.current_business_id')` ni `SET LOCAL` en el código.

Diseño objetivo (no aplicado):

```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON orders
  USING (business_id = current_setting('app.current_business_id')::uuid);
```

Para que funcione, la sesión debe hacer `SET LOCAL app.current_business_id` dentro de la misma transacción. Un singleton en memoria no es suficiente.

### 7.3 Función `get_subordinate_agents()`

Diseñada para privacidad jerárquica del transporte. **No está migrada.** Sin ella, la jerarquía de agentes debe resolverse en aplicación (y hoy no hay módulo de transporte).

---

## 8. Migraciones

| Migración | Contenido |
|-----------|-----------|
| `20261128160935_init` | Esquema SaaS base |
| `20261128162034_agent_landing_appointments` | Landings y citas |
| `20261128164728_fix_magic_link_token_length` | `magic_link_token` a `text` |
| `20261128191557_make_chat_thread_business_optional` | `chat_threads.business_id` nullable |
| `20261129161145_transport_domain` | Tablas de transporte |

Comandos:

```bash
pnpm --filter @nexored/backend db:migrate        # desarrollo
pnpm --filter @nexored/backend db:migrate:deploy # producción/CI
pnpm --filter @nexored/backend db:generate
```

> **Nunca** uses `prisma db push` en producción. `db:push` existe en scripts para prototipos locales.

---

## 9. Tablas que **no** existen

Para evitar suposiciones al implementar:

| Tabla | Estado | Nota |
|-------|--------|------|
| `payments` | ❌ No existe | El pago se registra en `orders`/`order_events` |
| `idempotency_keys` | ❌ No existe | Solo `wallet_transactions.idempotency_key` |
| `outbox` / `sync_outbox` | ❌ No existe | El sync offline es diseño, no esquema |
| `sync_queue` | ❌ No existe en backend | Vive en Drift (mobile) |
| `notifications` | ❌ No existe | Los eventos van por Socket.io |
| `order_settlements` | ❌ No existe | Los settlements son retiros de wallet |
| `seat_number` | ❌ No existe | Transporte es por capacidad |
| `rls_policies` | ❌ No existe | RLS pendiente |
| `get_subordinate_agents()` | ❌ No migrada | Función pendiente |

---

## 10. Deuda Técnica del Esquema

| # | Problema | Impacto |
|---|----------|---------|
| 1 | `OrderEvent.actor_role` no admite `SYSTEM` y `actor_id` es NOT NULL | La expiración TTL no puede auditarse correctamente |
| 2 | `Parcel.status` es `varchar`, no enum | Estados inválidos posibles |
| 3 | `CommissionLedger.settlement_status` es `varchar` | Idem |
| 4 | `ReputationScore` no tiene job de cálculo | Métricas obsoletas |
| 5 | `AppointmentStatus.AUTO_EXPIRED` sin worker | Citas vencidas quedan `PENDING` |
| 6 | Sin `unlimited_stock` | Ítems digitales no pueden representarse |
| 7 | Sin RLS | Defensa en profundidad ausente |
| 8 | Sin `get_subordinate_agents()` | Privacidad jerárquica no operativa |
| 9 | `Appointment.details` sin validación | Datos inconsistentes |
| 10 | `chat_threads.business_id` nullable | Hilos huérfanos posibles |

Ver [`AGENTS.md`](../AGENTS.md) §11 para el plan de corrección.

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Principal Engineer — NEXORED
