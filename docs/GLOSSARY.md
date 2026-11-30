# NEXORED — Glosario

> Términos de dominio, roles y conceptos técnicos.

---

## 1. Negocio y Tenancy

| Término | Definición |
|---------|------------|
| **Business** | Comercio/tenant del dominio SaaS. Scope: `business_id`. |
| **BusinessMember** | Vínculo `User` ↔ `Business` con un `Role`. |
| **Tenant** | Unidad de aislamiento. SaaS: negocio. Transporte: chofer. |
| **Scope** | Campo que determina el aislamiento (`business_id` o `driver_id`). |
| **RLS** | Row-Level Security de PostgreSQL; defensa en profundidad. Pendiente. |

---

## 2. Roles

| Rol | Definición |
|-----|------------|
| **OWNER** | Dueño del negocio; configuración, miembros, wallet, settlements. |
| **CASHIER** | Cajero; escanea, cobra, despacha. |
| **AGENT** | Gestor/afiliado; vende, refiere, cobra comisión. |
| **COURIER** | Mensajero; rutas, pickup, entrega, wallet cash. |
| **CUSTOMER** | Actor de dominio (no rol Prisma); cliente final. |
| **SYSTEM** | Actor de dominio (no rol Prisma); jobs y expiración. |
| **Driver** | Operador de transporte; tenant del dominio de viajes. |
| **Passenger** | Pasajero; compra un `Booking`. |

---

## 3. Catálogo

| Término | Definición |
|---------|------------|
| **Item** | Ítem vendible polimórfico. |
| **ItemType** | `PHYSICAL_PRODUCT`, `TICKET_PASSAGE`, `RESTAURANT_PROMO`. |
| **details** | JSON con campos específicos del tipo. |
| **Stock** | `stock_quantity` finito; `0` = sin stock. |
| **Reserved** | `reserved_quantity`; stock bloqueado por reservas. |
| **Referral code** | Código único del agente para atribuir ventas. |
| **Landing** | Página pública del agente (`agent_landings`). |

---

## 4. Órdenes

| Término | Definición |
|---------|------------|
| **Order** | Compra con precios congelados y estado. |
| **OrderEvent** | Evento inmutable de transición/scan. |
| **State machine** | Reglas que permiten o rechazan transiciones. |
| **QR token** | Token único del ticket del cliente. |
| **Magic link** | Enlace sin login para ver el ticket. |
| **TTL** | Tiempo de vida de una reserva. |
| **Dual QR** | Scan #1 (pickup) + scan #2 (delivery). |
| **Pickup** | Retiro en mostrador. |
| **Delivery** | Entrega a domicilio. |

### Estados de orden

`RESERVED`, `AT_COUNTER`, `PAID`, `IN_TRANSIT`, `COMPLETED`, `CANCELLED`, `EXPIRED`.

---

## 5. Dinero

| Término | Definición |
|---------|------------|
| **Minor units** | Enteros en la unidad más pequeña de la divisa. |
| **Wallet** | Saldo por `(business_id, user_id, type, currency)`. |
| **balance** | Saldo total. |
| **held_balance** | Saldo retenido. |
| **availableBalance** | `balance - held_balance`. |
| **WalletType** | `COMMISSION` (agentes) o `CASH` (couriers). |
| **Settlement** | Retiro con doble confirmación. |
| **Dual confirmation** | `REQUESTED → MARKED_PAID → CONFIRMED`. |
| **Ledger** | Registro inmutable de movimientos. |
| **Idempotency key** | Clave única que evita duplicar una operación. |

### Divisas

`CUP`, `MLC`, `USD`, `EUR`. No se convierten automáticamente.

---

## 6. Transporte

| Término | Definición |
|---------|------------|
| **Trip** | Viaje de ómnibus publicado por un chofer. |
| **TripStop** | Parada con precio por tramo. |
| **TripEvent** | Incidencia del viaje (retraso, avería, transbordo). |
| **Booking** | Cupo vendido; sin asiento numerado. |
| **Parcel** | Encomienda. |
| **Capacity** | Número de cupos; no hay mapa de asientos. |
| **Boarding** | Abordaje; `RESERVED → BOARDED`. |
| **Alighting** | Descenso; `BOARDED → ALIGHTED`. |
| **No-show** | Pasajero que no abordó. |
| **Transfer** | Transbordo a un viaje de rescate. |
| **AgentNetworkLink** | Relación permanente chofer ↔ agente. |
| **TripAgentPermission** | Override de comisión/jerarquía por viaje. |
| **CommissionLedger** | Ledger de comisiones de transporte. |
| **Cascade** | Comisión multinivel. |
| **BLE** | Bluetooth Low Energy; validación offline. |
| **GATT** | Perfil de atributos de BLE. |
| **Store & Forward** | Patrón de sync offline. |
| **client_sync_id** | UUID de deduplicación de eventos offline. |

### Estados de viaje

`SCHEDULED`, `BOARDING`, `IN_TRANSIT`, `TERMINAL_STOP`, `DELAYED`, `BREAKDOWN`, `TRANSFERRED`, `FINISHED`, `CANCELLED`.

### Estados de booking

`RESERVED`, `BOARDED`, `ALIGHTED`, `NO_SHOW`, `CANCELLED`, `TRANSFERRED`.

---

## 7. Auth y Seguridad

| Término | Definición |
|---------|------------|
| **InsForge** | Proveedor canónico de auth, storage y realtime. |
| **Access token** | JWT de 15 min. |
| **Refresh token** | Token de 7 días, rotativo, hasheado en DB. |
| **OTP** | Código de 4 dígitos para login/historial. |
| **Magic link** | Enlace de un solo uso con TTL. |
| **RBAC** | Control de acceso por rol. |
| **Guard** | Validador de NestJS antes del handler. |
| **CORS** | Política de orígenes permitidos. |
| **PII** | Información personal identificable. |
| **Signed URL** | URL temporal para acceder a un archivo. |

---

## 8. Infraestructura

| Término | Definición |
|---------|------------|
| **PostGIS** | Extensión geoespacial de PostgreSQL. |
| **RustFS** | Storage S3-compatible self-hosted. |
| **R2** | Cloudflare Object Storage, S3-compatible. |
| **Redis** | Cache y locks. |
| **Socket.io** | Transporte de eventos en tiempo real. |
| **Room** | Canal lógico de Socket.io. |
| **Namespace** | Canal de primer nivel de Socket.io. |
| **Turborepo** | Orquestador de monorepo. |
| **Drift** | ORM/SQLite de Flutter. |
| **Riverpod** | Gestión de estado de Flutter. |
| **PWA** | Progressive Web App. |
| **Service Worker** | Proxy offline del navegador. |

---

## 9. Estados de Cita

`PENDING`, `CONFIRMED`, `CANCELLED`, `COMPLETED`, `NO_SHOW`, `AUTO_EXPIRED`.

| Tipo | Uso |
|------|-----|
| `SERVICE` | Servicio genérico |
| `TRIP` | Viaje |
| `RESERVATION` | Reserva |
| `CONSULTATION` | Consulta |

---

## 10. Abreviaturas

| Abreviatura | Significado |
|-------------|-------------|
| **ADR** | Architecture Decision Record |
| **API** | Application Programming Interface |
| **CRUD** | Create, Read, Update, Delete |
| **DTO** | Data Transfer Object |
| **E2E** | End-to-end |
| **FK** | Foreign Key |
| **JWT** | JSON Web Token |
| **PII** | Personally Identifiable Information |
| **PK** | Primary Key |
| **RLS** | Row-Level Security |
| **SaaS** | Software as a Service |
| **TTL** | Time To Live |
| **UUID** | Universally Unique Identifier |

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Principal Engineer — NEXORED
