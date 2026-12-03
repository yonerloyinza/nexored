# NEXORED — Diccionario de Base de Datos

> Esquema objetivo de PostgreSQL 16 + PostGIS para el backend Go. Tablas, relaciones, índices, RLS y reglas del ledger informativo.
>
> **Fuente de verdad definitiva:** `apps/backend/migrations/` (SQL versionado). Este documento lo resume.
>
> **Legado:** `apps/backend/prisma/schema.prisma` es referencia del dominio, pero contiene defectos que **no se replican** (montos `Int`, `prepaid_balance`, wallets mutables, RLS ausente).

---

## 1. Convenciones

| Elemento | Convención | Ejemplo |
|---|---|---|
| Tablas | `snake_case`, plural | `business_members` |
| Columnas | `snake_case` | `business_id`, `created_at` |
| IDs | `uuid` v7 generado en app | `0193f...` |
| Dinero | `bigint` en unidad menor | `amount_minor bigint` |
| Moneda | `char(3)` ISO 4217 + MLC | `CUP`, `MLC`, `USD`, `EUR` |
| Timestamps | `timestamptz` UTC | `created_at` |
| Booleanos | `boolean not null default false` | `is_active` |
| JSON | `jsonb` con validación de app | `metadata` |
| Enums | `text` + `CHECK` o tabla catálogo | `status` |
| FKs | `ON DELETE` explícito | `CASCADE`, `RESTRICT`, `SET NULL` |
| Nombres de índice | `idx_<tabla>_<columnas>` | `idx_orders_business_status` |
| Nombres de unique | `uq_<tabla>_<columnas>` | `uq_ledger_accounts_owner_currency` |

**Prohibido:** `AutoMigrate` en producción, `float` para dinero, `serial` como PK de negocio, `timestamp` sin zona.

---

## 2. Extensiones

```sql
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
```

- `pgcrypto`: hashes y aleatoriedad.
- `postgis`: geografía de viajes y GPS.
- `pg_trgm`: búsqueda de nombres y direcciones.

---

## 3. Identidad y Tenancy

### 3.1 `users`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | v7 |
| `email` | `citext` unique nullable | |
| `phone` | `varchar(32)` unique nullable | E.164 |
| `password_hash` | `text` nullable | argon2id; null si solo InsForge |
| `full_name` | `varchar(128)` | |
| `avatar_url` | `text` nullable | |
| `locale` | `varchar(10)` default `es-CU` | |
| `timezone` | `varchar(64)` default `America/Havana` | |
| `is_active` | `boolean` default true | |
| `created_at` / `updated_at` | `timestamptz` | |

Índices: `uq_users_email`, `uq_users_phone`, `idx_users_phone_trgm`.

### 3.2 `businesses`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `name` | `varchar(128)` | |
| `slug` | `varchar(64)` unique | URL pública |
| `description` | `text` nullable | |
| `logo_url` / `cover_url` | `text` nullable | |
| `address` | `text` nullable | |
| `location` | `geography(Point,4326)` nullable | |
| `phone` / `email` / `website` | `text` nullable | |
| `timezone` | `varchar(64)` default `America/Havana` | |
| `currency_list` | `char(3)[]` | Divisas habilitadas |
| `default_ttl_minutes` | `int` default 120 | |
| `guarantee_days` | `int` default 7 | |
| `catalog_visibility` | `text` | `public` / `private_group` |
| `credit_limit_minor` | `bigint` default 0 | Freno por deuda |
| `status` | `text` | `active`, `paused_debt`, `suspended` |
| `created_at` / `updated_at` | `timestamptz` | |

### 3.3 `business_members`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `business_id` | `uuid` FK | `ON DELETE CASCADE` |
| `user_id` | `uuid` FK | |
| `role` | `text` | `owner`, `cashier`, `agent`, `courier`, `dispatcher` |
| `status` | `text` | `active`, `pending`, `blocked` |
| `invited_by` | `uuid` nullable | |
| `created_at` / `updated_at` | `timestamptz` | |

**Unique:** `(business_id, user_id)`. Índice: `(user_id, status)`.

### 3.4 `device_sessions`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `user_id` | `uuid` FK | |
| `device_id` | `varchar(128)` | |
| `refresh_token_hash` | `text` | Nunca el token en claro |
| `family_id` | `uuid` | Detección de reuso |
| `ip` | `inet` | |
| `user_agent` | `text` | |
| `expires_at` | `timestamptz` | |
| `revoked_at` | `timestamptz` nullable | |
| `created_at` | `timestamptz` | |

Índices: `(user_id, revoked_at)`, `(family_id)`.

### 3.5 `otp_codes` / `magic_links`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `user_id` / `identifier` | `uuid` / `text` | |
| `code_hash` / `token_hash` | `text` | Hash, nunca claro |
| `purpose` | `text` | `login`, `reset`, `verify` |
| `expires_at` | `timestamptz` | |
| `used_at` | `timestamptz` nullable | |
| `attempts` | `int` default 0 | |
| `created_at` | `timestamptz` | |

---

## 4. Ledger Informativo

> Reglas de negocio: [`ACCOUNTING_MODEL.md`](ACCOUNTING_MODEL.md).

### 4.1 `ledger_accounts`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` | `text` | `platform`, `business`, `driver` |
| `tenant_id` | `uuid` nullable | |
| `owner_type` | `text` | `platform`, `business`, `driver`, `agent`, `courier`, `customer` |
| `owner_id` | `uuid` | |
| `account_type` | `text` | `asset`, `liability`, `revenue`, `expense`, `clearing`, `equity` |
| `currency` | `char(3)` | |
| `normal_side` | `text` | `debit`, `credit` |
| `status` | `text` | `active`, `frozen`, `closed` |
| `created_at` | `timestamptz` | |

**Unique:** `uq_ledger_accounts_owner_currency (owner_type, owner_id, account_type, currency)`.

### 4.2 `ledger_transactions`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` | `text` | |
| `tenant_id` | `uuid` | |
| `type` | `text` | `sale`, `commission`, `payment`, `discount`, `adjustment`, `reversal`, `settlement`, `cash_closing` |
| `reference_type` | `text` | `order`, `trip`, `booking`, `parcel`, `payment`, `statement`, `manual` |
| `reference_id` | `uuid` | |
| `currency` | `char(3)` | |
| `occurred_at` | `timestamptz` | |
| `status` | `text` | `posted`, `reversed` |
| `reverses_transaction_id` | `uuid` nullable FK | |
| `idempotency_key` | `text` | |
| `created_by` | `uuid` | |
| `metadata` | `jsonb` default `{}` | |
| `created_at` | `timestamptz` | |

**Unique:** `uq_ledger_transactions_idem (tenant_type, tenant_id, idempotency_key)`.
**Índices:** `(tenant_type, tenant_id, occurred_at)`, `(reference_type, reference_id)`.

### 4.3 `ledger_entries`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `transaction_id` | `uuid` FK | `ON DELETE RESTRICT` |
| `account_id` | `uuid` FK | `ON DELETE RESTRICT` |
| `direction` | `text` | `debit`, `credit` |
| `amount_minor` | `bigint` | `> 0` |
| `created_at` | `timestamptz` | |

**Índices:** `(transaction_id)`, `(account_id, created_at)`.
**Checks:** `amount_minor > 0`, `direction in ('debit','credit')`.

**Inmutabilidad:**

```sql
CREATE OR REPLACE FUNCTION forbid_mutation() RETURNS trigger AS $$
BEGIN
  RAISE EXCEPTION 'ledger is append-only';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER ledger_entries_no_update
BEFORE UPDATE OR DELETE ON ledger_entries
FOR EACH ROW EXECUTE FUNCTION forbid_mutation();
```

**Balance diferido:**

```sql
CREATE CONSTRAINT TRIGGER ledger_transaction_balanced
AFTER INSERT ON ledger_entries
DEFERRABLE INITIALLY DEFERRED
FOR EACH ROW EXECUTE FUNCTION check_transaction_balanced();
```

### 4.4 `statements`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `account_id` | `uuid` FK | |
| `period_start` / `period_end` | `date` | |
| `opening_balance_minor` / `closing_balance_minor` | `bigint` | |
| `currency` | `char(3)` | |
| `status` | `text` | `draft`, `issued`, `closed` |
| `pdf_url` | `text` nullable | |
| `generated_at` | `timestamptz` | |

**Unique:** `(account_id, period_start, period_end)`.

### 4.5 `payment_records`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | |
| `payer_account_id` / `payee_account_id` | `uuid` FK | |
| `amount_minor` / `currency` | `bigint` / `char(3)` | |
| `method` | `text` | `cash`, `transfer`, `mobile`, `other` |
| `reference` | `text` nullable | |
| `evidence_url` | `text` not null | |
| `status` | `text` | `recorded`, `confirmed`, `disputed`, `voided` |
| `occurred_at` | `timestamptz` | |
| `recorded_by` / `confirmed_by` | `uuid` / `uuid` nullable | |
| `confirmed_at` | `timestamptz` nullable | |
| `idempotency_key` | `text` | |
| `ledger_transaction_id` | `uuid` nullable FK | |
| `created_at` | `timestamptz` | |

**Unique:** `(tenant_type, tenant_id, idempotency_key)`.
**Check:** `payer_account_id <> payee_account_id`.

### 4.6 `discounts`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | |
| `account_id` | `uuid` FK | |
| `scope` | `text` | `promotional`, `early_payment`, `forgiveness`, `adjustment` |
| `reason` | `text` | |
| `amount_minor` / `currency` | `bigint` / `char(3)` | |
| `authorized_by` | `uuid` | |
| `ledger_transaction_id` | `uuid` FK | |
| `status` | `text` | `active`, `reversed` |
| `created_at` | `timestamptz` | |

### 4.7 `ledger_disputes`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | |
| `transaction_id` / `payment_id` | `uuid` nullable | |
| `opened_by` | `uuid` | |
| `reason` | `text` | |
| `evidence_url` | `text` | |
| `status` | `text` | `open`, `resolved`, `rejected` |
| `resolution` | `text` nullable | |
| `resolved_by` / `resolved_at` | `uuid` / `timestamptz` nullable | |

**Check:** `transaction_id is not null or payment_id is not null`.

### 4.8 `cash_closings`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | |
| `actor_id` | `uuid` | |
| `trip_id` | `uuid` nullable | |
| `currency` | `char(3)` | |
| `expected_amount_minor` / `counted_amount_minor` / `difference_minor` | `bigint` | |
| `status` | `text` | `open`, `balanced`, `shortage`, `overage`, `disputed` |
| `evidence_url` | `text` nullable | |
| `closed_at` | `timestamptz` | |

### 4.9 `period_closes`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | |
| `period_start` / `period_end` | `date` | |
| `status` | `text` | `closed`, `reopened` |
| `closed_by` / `closed_at` | `uuid` / `timestamptz` | |
| `reopened_by` / `reopened_at` | `uuid` / `timestamptz` nullable | |
| `reason` | `text` nullable | |

**Unique:** `(tenant_type, tenant_id, period_start, period_end)`.

---

## 5. Catálogo y Órdenes

### 5.1 `items`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `business_id` | `uuid` FK | |
| `type` | `text` | `physical_product`, `ticket_passage`, `restaurant_promo` |
| `name` / `slug` | `varchar` | |
| `description` | `text` nullable | |
| `base_price_minor` | `bigint` | |
| `currency` | `char(3)` | |
| `commission_minor` | `bigint` | C_gestor |
| `stock_quantity` | `int` nullable | null = ilimitado |
| `unlimited_stock` | `boolean` default false | |
| `details` | `jsonb` | Validado por tipo |
| `visibility` | `text` | `public`, `approval_required` |
| `status` | `text` | `draft`, `active`, `archived` |
| `version` | `int` default 1 | Optimistic locking |
| `created_at` / `updated_at` | `timestamptz` | |

Índices: `(business_id, status)`, `(business_id, type)`, `idx_items_name_trgm`.

### 5.2 `stock_events`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `item_id` | `uuid` FK | |
| `delta` | `int` | |
| `reason` | `text` | `sale`, `restock`, `adjustment`, `expiry` |
| `reference_id` | `uuid` nullable | |
| `actor_id` | `uuid` | |
| `created_at` | `timestamptz` | |

### 5.3 `orders`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `business_id` | `uuid` FK | |
| `customer_id` | `uuid` nullable | |
| `customer_name` / `customer_phone` | `varchar` | |
| `status` | `text` | `reserved`, `at_counter`, `paid`, `in_transit`, `completed`, `cancelled`, `expired` |
| `delivery_type` | `text` | `pickup`, `delivery` |
| `delivery_address` | `text` nullable | Dirección de entrega |
| `delivery_location` | `geography(Point,4326)` nullable | Coordenadas |
| `currency` | `char(3)` | |
| `base_price_minor` / `final_price_minor` | `bigint` | |
| `commission_minor` / `saas_fee_minor` / `delivery_fee_minor` | `bigint` | |
| `qr_token_hash` | `text` | |
| `pickup_pin_hash` | `text` | PIN proveedor→mensajero (argon2id) |
| `closing_pin_hash` | `text` | PIN de entrega al cliente (argon2id) |
| `pin_attempts` | `int` default 0 | Rate limit por orden |
| `public_token` | `uuid` | Magic link |
| `expires_at` | `timestamptz` | |
| `paid_at` / `completed_at` / `cancelled_at` | `timestamptz` nullable | |
| `created_at` / `updated_at` | `timestamptz` | |

Índices: `(business_id, status, created_at)`, `(public_token)`, `(expires_at) where status='reserved'`.

### 5.4 `order_items`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `order_id` | `uuid` FK | |
| `item_id` | `uuid` FK | |
| `quantity` | `int` | |
| `unit_price_minor` | `bigint` | Congelado |
| `total_minor` | `bigint` | Congelado |
| `details` | `jsonb` | Variante |
| `passenger_data` | `jsonb` nullable | Formulario de `ticket_passage` |

### 5.5 `order_events`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `order_id` | `uuid` FK | |
| `type` | `text` | `created`, `scan`, `pin_verified`, `paid`, `cancelled`, `expired` |
| `from_status` / `to_status` | `text` nullable | |
| `actor_id` | `uuid` nullable | |
| `actor_role` | `text` | |
| `metadata` | `jsonb` | |
| `created_at` | `timestamptz` | |

**Regla:** append-only; sin `UPDATE`/`DELETE`.

### 5.6 `agent_landings`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `agent_id` | `uuid` | |
| `slug` | `varchar(64)` unique | |
| `title` / `bio` | `text` | |
| `theme` | `jsonb` | |
| `status` | `text` | `draft`, `published`, `archived` |
| `created_at` / `updated_at` | `timestamptz` | |

### 5.7 `appointments`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `landing_id` | `uuid` FK | |
| `customer_name` / `customer_phone` | `varchar` | |
| `type` | `text` | `service`, `trip`, `reservation`, `consultation` |
| `status` | `text` | `pending`, `confirmed`, `cancelled`, `completed`, `no_show`, `auto_expired` |
| `scheduled_at` | `timestamptz` | |
| `details` | `jsonb` | |
| `created_at` / `updated_at` | `timestamptz` | |

---

## 6. Transporte

### 6.1 `vehicles`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `driver_id` | `uuid` | Tenant |
| `plate_number` | `varchar(20)` unique | |
| `model_name` | `varchar(80)` | |
| `total_capacity` | `int` | |
| `status` | `text` | `active`, `maintenance`, `retired` |
| `created_at` / `updated_at` | `timestamptz` | |

### 6.2 `trips`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `driver_id` | `uuid` | Tenant |
| `vehicle_id` | `uuid` FK | |
| `origin_name` / `destination_name` | `varchar` | |
| `origin_location` / `destination_location` | `geography(Point,4326)` | |
| `departure_at` / `arrival_estimated_at` | `timestamptz` | |
| `status` | `text` | `scheduled`, `boarding`, `in_transit`, `terminal_stop`, `delayed`, `breakdown`, `transferred`, `finished`, `cancelled` |
| `total_capacity` / `available_capacity` | `int` | |
| `base_price_minor` | `bigint` | |
| `currency` | `char(3)` | |
| `version` | `int` default 1 | |
| `created_at` / `updated_at` | `timestamptz` | |

Índices: `(driver_id, departure_at)`, `(status, departure_at)`, GIST en locations.

### 6.3 `trip_stops`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `trip_id` | `uuid` FK | |
| `name` | `varchar` | |
| `location` | `geography(Point,4326)` | |
| `sequence` | `int` | |
| `price_from_origin_minor` | `bigint` | |
| `stop_type` | `text` | `pickup`, `parcel`, `rest`, `destination` |
| `created_at` | `timestamptz` | |

**Unique:** `(trip_id, sequence)`.

### 6.4 `bookings`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `trip_id` | `uuid` FK | |
| `passenger_name` / `passenger_phone` | `varchar` | |
| `passenger_id_number` | `varchar` nullable | |
| `origin_stop_id` / `destination_stop_id` | `uuid` FK | |
| `status` | `text` | `reserved`, `boarded`, `alighted`, `no_show`, `cancelled`, `transferred` |
| `amount_collected_minor` | `bigint` | |
| `currency` | `char(3)` | |
| `sold_by_user_id` | `uuid` | Validado por servidor |
| `qr_token_hash` | `text` | |
| `boarded_at` / `alighted_at` | `timestamptz` nullable | |
| `created_at` / `updated_at` | `timestamptz` | |

Índices: `(trip_id, status)`, `(sold_by_user_id, created_at)`.

### 6.5 `parcels`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `trip_id` | `uuid` nullable FK | |
| `tracking_code` | `varchar(20)` unique | |
| `sender_name` / `sender_phone` | `varchar` | |
| `recipient_name` / `recipient_phone` | `varchar` | |
| `status` | `text` | `registered`, `in_transit`, `arrived`, `delivered`, `cancelled`, `lost`, `returned` |
| `amount_minor` / `currency` | `bigint` / `char(3)` | |
| `cod_amount_minor` | `bigint` default 0 | |
| `custody_events` | `jsonb` | Cadena de custodia |
| `created_at` / `updated_at` | `timestamptz` | |

### 6.6 `agent_network_links`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `driver_id` | `uuid` | |
| `agent_id` | `uuid` | |
| `parent_agent_id` | `uuid` nullable | Jerarquía |
| `commission_type` | `text` | `fixed`, `percentage`, `tiered`, `hybrid` |
| `commission_value_minor` | `bigint` nullable | Monto fijo en unidad menor |
| `commission_bps` | `int` nullable | Porcentaje en basis points (`1000 = 10 %`) |
| `status` | `text` | `active`, `suspended`, `revoked` |
| `created_at` / `updated_at` | `timestamptz` | |

**Unique:** `(driver_id, agent_id, parent_agent_id)`.

### 6.7 `trip_agent_permissions`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `trip_id` | `uuid` FK | |
| `agent_id` | `uuid` | |
| `parent_agent_id` | `uuid` nullable | |
| `commission_type` | `text` | `fixed`, `percentage`, `tiered`, `hybrid` |
| `commission_value_minor` / `commission_bps` | `bigint` / `int` nullable | Override |
| `can_sell` / `can_settle` | `boolean` | |
| `created_at` | `timestamptz` | |

**Unique:** `(trip_id, agent_id)`.

### 6.8 `commission_ledger`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `trip_id` | `uuid` FK | |
| `booking_id` | `uuid` nullable FK | |
| `parcel_id` | `uuid` nullable FK | |
| `beneficiary_id` | `uuid` | |
| `level` | `int` | 1..N |
| `gross_minor` / `ceded_minor` / `net_retained_minor` | `bigint` | |
| `currency` | `char(3)` | |
| `ledger_transaction_id` | `uuid` FK | |
| `created_at` | `timestamptz` | |

**Unique:** `(booking_id, beneficiary_id, level)`.
**Invariante:** `Σ net_retained = comisión total` por booking.

### 6.9 `trip_messages` / `trip_reviews`

`trip_messages`: `id`, `trip_id`, `sender_id`, `category`, `transport`, `content`, `created_at`.

`trip_reviews`: `id`, `trip_id`, `reviewer_id`, `target_type`, `target_id`, `rating`, `comment`, `created_at`.

**Unique:** `(trip_id, reviewer_id, target_type, target_id)`.

---

## 7. Infraestructura Transversal

### 7.1 `idempotency_keys`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | |
| `key` | `text` | |
| `request_hash` | `text` | Detecta body distinto |
| `response_code` | `int` | |
| `response_body` | `jsonb` | |
| `created_at` / `expires_at` | `timestamptz` | |

**Unique:** `(tenant_type, tenant_id, key)`.

### 7.2 `outbox_events`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `aggregate_type` / `aggregate_id` | `text` / `uuid` | |
| `event_type` | `text` | |
| `payload` | `jsonb` | |
| `status` | `text` | `pending`, `published`, `failed` |
| `attempts` | `int` default 0 | |
| `available_at` | `timestamptz` | |
| `published_at` | `timestamptz` nullable | |
| `created_at` | `timestamptz` | |

Índice: `(status, available_at)`.

### 7.3 `change_log`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `bigserial` PK | Cursor monotónico |
| `tenant_type` / `tenant_id` | `text` / `uuid` | |
| `entity_type` / `entity_id` | `text` / `uuid` | |
| `operation` | `text` | `create`, `update`, `delete` |
| `version` | `int` | |
| `payload` | `jsonb` | |
| `created_at` | `timestamptz` | |

Índice: `(tenant_type, tenant_id, id)`.

### 7.4 `security_events`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `user_id` | `uuid` nullable | |
| `event_type` | `text` | `login_failed`, `token_reuse`, `scope_denied`, `admin_action` |
| `ip` | `inet` | |
| `user_agent` | `text` | |
| `metadata` | `jsonb` | |
| `created_at` | `timestamptz` | |

### 7.5 `feature_flags`

| Columna | Tipo | Notas |
|---|---|---|
| `key` | `text` PK | |
| `enabled` | `boolean` | |
| `rollout` | `int` | 0..100 |
| `rules` | `jsonb` | |
| `updated_at` | `timestamptz` | |

---

## 8. RLS y Aislamiento

```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON orders
  USING (business_id = current_setting('app.current_business_id')::uuid);
```

- `SET LOCAL app.current_business_id` dentro de la transacción.
- `SET LOCAL app.current_driver_id` para transporte.
- El rol de aplicación **no** es superusuario ni `BYPASSRLS`.
- Tests dedicados: usuario A no ve datos de B; usuario A no escribe en B.

---

## 9. Índices y Rendimiento

| Tabla | Índice | Uso |
|---|---|---|
| `orders` | `(business_id, status, created_at desc)` | Listado |
| `orders` | `(expires_at) where status='reserved'` | Job TTL |
| `ledger_entries` | `(account_id, created_at)` | Estado de cuenta |
| `ledger_transactions` | `(tenant_type, tenant_id, occurred_at)` | Reportes |
| `bookings` | `(trip_id, status)` | Manifiesto |
| `trips` | `(driver_id, departure_at)` | Agenda |
| `gps_pings` | `(trip_id, recorded_at desc)` + GIST | Tracking |
| `change_log` | `(tenant_type, tenant_id, id)` | Sync delta |
| `outbox_events` | `(status, available_at)` | Worker |

**Reglas:** toda query de listado tiene índice; `EXPLAIN ANALYZE` antes de mergear reportes; particionar `gps_pings` y `security_events` por mes cuando superen 10 M de filas.

---

## 10. Migraciones

- SQL versionado en `apps/backend/migrations/`.
- Numeración `0001_init.sql`, `0002_ledger.sql`, ...
- Cada migración tiene `up` y `down` (o plan de rollback documentado).
- Se aplican con `golang-migrate` en CI y en deploy.
- **Prohibido** `AutoMigrate` de GORM en producción.
- Los cambios de esquema se revisan con el humano antes de aplicar.

---

## 11. Datos y Privacidad

| Dato | Clasificación | Retención |
|---|---|---|
| Email / teléfono | PII | Mientras la cuenta exista |
| Documento de identidad | PII sensible | 90 días post-viaje |
| Evidencia de pago | Financiero | 5 años |
| GPS | PII de ubicación | 30 días (agregado después) |
| Logs | Operativo | 30 días |
| Trazas | Operativo | 7 días |
| Auditoría | Seguridad | 1 año |

- Cifrado en tránsito (TLS) y en reposo (disco/backups).
- Signed URLs para evidencia.
- Borrado por solicitud con anonimización, salvo obligación legal.

Detalle: [`DATA_CLASSIFICATION.md`](DATA_CLASSIFICATION.md).

---

## 12. Diferencias con el Esquema NestJS

| Actual (Prisma) | Nuevo (Go) | Razón |
|---|---|---|
| `Wallet` + `WalletTransaction` | `ledger_accounts` + `ledger_transactions` + `ledger_entries` | Doble entrada |
| `Int` money | `bigint` minor units | Overflow |
| `Settlement` aislado | `payment_records` + ledger | Evidencia y conciliación |
| Sin `statements` | `statements` | Transparencia |
| Sin `discounts` | `discounts` | Requisito |
| Sin `disputes` | `ledger_disputes` | Resolución |
| Sin `cash_closings` | `cash_closings` | COD |
| `prepaid_balance` | Eliminado | Sin prepago |
| `RefreshToken` simple | `device_sessions` + familia | Seguridad |
| Sin idempotencia global | `idempotency_keys` | Replays |
| Sin outbox | `outbox_events` | Eventos confiables |
| Sin change log | `change_log` | Sync incremental |
| `Parcel.status` varchar | `text` + check | Corrección |
| `Item` sin `unlimited_stock` | Agregado | Catálogo |

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Principal Engineer — NEXORED
