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
| **RLS** | Row-Level Security de PostgreSQL; defensa en profundidad obligatoria. |

---

## 2. Roles

| Rol | Definición |
|-----|------------|
| **`owner`** | Dueño del negocio; configuración, miembros, ledger, pagos, reportes. Equivale a `admin_negocio`. |
| **`cashier`** | Cajero; escanea, cobra, despacha. |
| **`agent`** | Gestor/afiliado; vende, refiere, cobra comisión. |
| **`courier`** | Mensajero; rutas, pickup, entrega, caja. Equivale a “delivery”. |
| **`driver`** | Operador de transporte; tenant del dominio de viajes. Equivale a “chofer”. |
| **`dispatcher`** | Despachador; alertas de pedidos y entrega a mensajeros. |
| **`platform`** | Administrador de la plataforma; disputas, flags, auditoría. |
| **`customer`** | Actor de dominio (no rol de `business_members`); cliente final. |
| **`system`** | Actor de dominio (no rol de `business_members`); jobs y expiración. |
| **Passenger** | Pasajero; compra un `Booking`. |

---

## 3. Catálogo

| Término | Definición |
|---------|------------|
| **Item** | Ítem vendible polimórfico. |
| **`items.type`** | `physical_product`, `ticket_passage`, `restaurant_promo`. |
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
| **`pickup_pin`** | PIN que el proveedor entrega al mensajero al recoger; se guarda como hash. |
| **`closing_pin`** | PIN que el cliente dicta al mensajero al recibir; se guarda como hash. |
| **Pickup** | Retiro en mostrador. |
| **Delivery** | Entrega a domicilio. |

### Estados de orden

`reserved`, `at_counter`, `paid`, `in_transit`, `completed`, `cancelled`, `expired`.

---

## 5. Dinero

| Término | Definición |
|---------|------------|
| **Minor units** | Enteros en la unidad más pequeña de la divisa. |
| **Cuenta corriente** | Cuenta por actor y moneda; reemplaza el concepto de wallet. |
| **LedgerAccount** | Cuenta contable (`asset`, `liability`, `revenue`, `expense`, `clearing`, `equity`). |
| **LedgerTransaction** | Transacción balanceada con referencia de dominio. |
| **LedgerEntry** | Débito o crédito inmutable de una transacción. |
| **Saldo informativo** | Suma append-only de movimientos; no es custodia. |
| **Statement** | Estado de cuenta por período con aging. |
| **PaymentRecord** | Pago externo con evidencia y doble confirmación. |
| **Discount** | Movimiento que reduce un saldo con motivo y autorizador. |
| **Dispute** | Bloqueo de un movimiento o pago hasta resolución. |
| **CashClosing** | Corte de caja por turno. |
| **PeriodClose** | Cierre de período con reapertura auditada. |
| **Dual confirmation** | `recorded → confirmed` (o `disputed`). |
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
| **Boarding** | Abordaje; `reserved → boarded`. |
| **Alighting** | Descenso; `boarded → alighted`. |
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

`scheduled`, `boarding`, `in_transit`, `terminal_stop`, `delayed`, `breakdown`, `transferred`, `finished`, `cancelled`.

### Estados de booking

`reserved`, `boarded`, `alighted`, `no_show`, `cancelled`, `transferred`.

---

## 7. Auth y Seguridad

| Término | Definición |
|---------|------------|
| **InsForge** | Proveedor canónico de auth, storage y realtime. |
| **Access token** | JWT de 15 min. |
| **Refresh token** | Token de 30 días, rotativo, hasheado en DB, con familia y detección de reuso. |
| **OTP** | Código de 6 dígitos para login/historial. |
| **Magic link** | Enlace de un solo uso con TTL. |
| **RBAC** | Control de acceso por rol. |
| **Middleware** | Validador de Go (Gin) antes del handler. |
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
| **Gorilla WebSocket** | Transporte de eventos en tiempo real. |
| **Room** | Canal lógico validado por scope (negocio, usuario, orden, viaje). |
| **VictoriaMetrics** | TSDB de métricas del stack de observabilidad. |
| **VictoriaLogs** | Almacenamiento y consulta de logs. |
| **VictoriaTraces** | Almacenamiento y consulta de trazas. |
| **vmagent / vlagent / vtagent** | Colectores de métricas, logs y trazas. |
| **vmalert** | Motor de reglas de alerta. |
| **vmauth** | Punto único de entrada al stack. |
| **Turborepo** | Orquestador de monorepo. |
| **Drift** | ORM/SQLite de Flutter. |
| **Riverpod** | Gestión de estado de Flutter. |
| **PWA** | Progressive Web App. |
| **Service Worker** | Proxy offline del navegador. |

---

## 9. Estados de Cita

`pending`, `confirmed`, `cancelled`, `completed`, `no_show`, `auto_expired`.

| Tipo | Uso |
|------|-----|
| `service` | Servicio genérico |
| `trip` | Viaje |
| `reservation` | Reserva |
| `consultation` | Consulta |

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
| **OTel** | OpenTelemetry |
| **RED** | Rate, Errors, Duration |
| **USE** | Utilization, Saturation, Errors |

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Principal Engineer — NEXORED
