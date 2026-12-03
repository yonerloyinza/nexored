# NEXORED — Plataforma Completa: Ecosistema, Apps y Servicios

> **Documento de arquitectura integral (visión de producto).**
> Versión: 2.0.0 | Fecha: 2026-12-02
> Detalle técnico: [`ARCHITECTURE.md`](ARCHITECTURE.md). Contabilidad: [`ACCOUNTING_MODEL.md`](ACCOUNTING_MODEL.md).

---

## 1. Resumen Ejecutivo

NEXORED es un **SaaS B2B2C cerrado** (sin catálogo público) que conecta **Proveedores** (transporte interprovincial, paquetería, gastronomía, comercio) con **Gestores Comerciales** (afiliados remotos) y **Mensajeros**, permitiendo a los **Clientes Finales** comprar mediante enlaces QR auditables, tracking en tiempo real, chat operativo y un **libro informativo de saldos multi-moneda**.

**Propuesta de valor:** “Tu inventario en manos de toda la ciudad.”

**Límite explícito:** NEXORED **no procesa, no custodia y no transfiere dinero**. Los pagos ocurren fuera de la plataforma; el sistema registra, evidencia y concilia.

---

## 2. Ecosistema de Aplicaciones

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                        NEXORED — ECOSISTEMA DE APPS                          │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐ │
│  │ APP MÓVIL     │  │ APP MÓVIL     │  │ APP MÓVIL     │  │ PWA CLIENTE   │ │
│  │ Flutter       │  │ Flutter       │  │ Flutter       │  │ Next.js       │ │
│  │               │  │               │  │               │  │               │ │
│  │ DUEÑO/CHOFER  │  │ GESTOR        │  │ MENSAJERO     │  │ CLIENTE FINAL │ │
│  │ • Gestión     │  │ • Landings    │  │ • Rutas       │  │ • Magic link  │ │
│  │ • Flota       │  │ • Ventas      │  │ • Scan #1/#2  │  │ • QR          │ │
│  │ • Finanzas    │  │ • Comisiones  │  │ • Caja        │  │ • Tracking    │ │
│  │ • Personal    │  │ • Chat        │  │ • Chat        │  │ • Historial   │ │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘ │
│          │                  │                  │                  │         │
│          └──────────────────┼──────────────────┼──────────────────┘         │
│                             ▼                  ▼                            │
│                 ┌────────────────────────────────────────┐                  │
│                 │        EDGE (Traefik)                  │                  │
│                 │   TLS | rate limit | CORS | routing    │                  │
│                 └───────────────────┬────────────────────┘                  │
│                                     ▼                                       │
│                 ┌────────────────────────────────────────┐                  │
│                 │        BACKEND GO (Gin, modular)       │                  │
│                 │  Auth | Tenancy | Ledger | Catalog     │                  │
│                 │  Orders | Transport | Sync | Reports   │                  │
│                 └───┬──────────┬──────────┬──────────┬───┘                  │
│                     │          │          │          │                      │
│              ┌──────▼───┐ ┌────▼────┐ ┌───▼─────┐ ┌──▼──────────────┐      │
│              │PostgreSQL│ │ Redis   │ │ RustFS  │ │ VictoriaStack   │      │
│              │16+PostGIS│ │+Asynq   │ │ S3 API  │ │ metrics/logs    │      │
│              └──────────┘ └─────────┘ └─────────┘ │ traces/alerts   │      │
│                                                    └─────────────────┘      │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Servicios de Infraestructura

| Servicio | Puerto | Descripción |
|---|---|---|
| PostgreSQL 16 + PostGIS | 5433 (host) | Datos relacionales y geoespaciales |
| Redis 7 | 6380 (host) | Cache, colas Asynq, locks, rate limit |
| RustFS | 9002/9003 | Storage S3-compatible (imágenes, PDFs, evidencias) |
| InsForge Auth | 4433/4434 | Identidad (email/password, OTP, magic link) |
| Backend API (Go) | 3010 (host) | REST + WebSocket + ledger |
| Backend Worker (Go) | — | Jobs Asynq + outbox |
| PWA (Next.js) | 3011 | Cliente final |
| Admin (Next.js) | 3012 | Backoffice |
| Traefik | 80/443 | TLS, routing, rate limit |
| VictoriaMetrics | 8428 | Métricas |
| VictoriaLogs | 9428 | Logs |
| VictoriaTraces | 10428 | Trazas |
| vmalert / Alertmanager | 8880 / 9093 | Alertas |

---

## 4. Módulos del Backend Go

| Módulo | Descripción | Etapa |
|---|---|---|
| `platform` | Config, DB, Redis, logger, telemetry, errores | 1 |
| `auth` | Login, refresh, OTP, magic link, sesiones, dispositivos | 1 |
| `tenancy` | Businesses, members, RBAC, RLS | 1 |
| `idempotency` / `outbox` / `audit` | Confiabilidad y trazabilidad | 1 |
| `ledger` | Cuentas, transacciones, asientos, estados de cuenta | 2 |
| `payments` | Pagos externos, evidencia, doble confirmación | 2 |
| `discounts` / `disputes` / `cash` | Descuentos, disputas, cortes de caja | 2 |
| `catalog` | Catálogo polimórfico (3 tipos), stock | 3 |
| `orders` | State machine, QR, PIN, PDF | 3 |
| `landings` | Landings de gestores, citas | 3 |
| `transport` | Vehículos, viajes, paradas, capacidad | 4 |
| `bookings` | Reservas, abordaje, transbordo | 4 |
| `parcels` | Encomiendas, custodia, COD informativo | 4 |
| `agents` / `commissions` | Red N:M, cascada, ledger | 4 |
| `messaging` / `realtime` | Chat, alertas, WebSocket | 4 |
| `gps` | Pings, PostGIS, ETA | 4 |
| `sync` | Batch, changes, dedup, conflictos | 5 |
| `notifications` | Push, SMS, WhatsApp, email | 3/5 |
| `reviews` | Ratings 360° | 4 |
| `storage` / `pdf` | Uploads firmados, documentos | 3 |
| `reports` / `admin` | Dashboards, exportaciones, backoffice | 6 |

**Estimación:** ~150–180 endpoints. Contrato: `apps/backend/api/openapi.yaml`.

---

## 5. Flujos Principales

### 5.1 Cliente compra un pasaje

```
1. Cliente recibe magic link por WhatsApp
   └─▶ Abre: nexored.app/t/{token}

2. PWA carga sin registro
   └─▶ QR de abordaje + tracking + info del viaje

3. Día del viaje: cliente llega a la parada
   └─▶ Muestra QR al chófer

4. Chófer escanea QR (scan #1)
   └─▶ Booking: reserved → boarded
   └─▶ Se calcula la cascada y se postea el asiento de comisión

5. Cliente aborda
   └─▶ Tracking en vivo actualizado

6. Llegada al destino
   └─▶ Booking: boarded → alighted
   └─▶ La comisión queda registrada en el ledger (no hay saldo retirable)

7. Cliente recibe notificación
   └─▶ Calificación 360° habilitada
```

### 5.2 Gestor vende un cupo

```
1. Gestor abre la app → Torre de Control
   └─▶ Ve viajes con cupos disponibles

2. Selecciona viaje → “Vender cupo”
   └─▶ Formulario rápido (nombre, teléfono, parada, destino)

3. El servidor crea el booking
   └─▶ QR firmado + magic link
   └─▶ Cupo descontado (reserved)
   └─▶ `sold_by_user_id` derivado del token, no del payload

4. Gestor comparte el magic link
   └─▶ Cliente recibe enlace

5. Abordaje: chófer escanea QR
   └─▶ booking: reserved → boarded
   └─▶ Cascada de comisiones + asiento en el ledger

6. Liquidación informativa
   └─▶ El operador paga fuera de la plataforma
   └─▶ Registra pago con evidencia; el gestor confirma
```

### 5.3 Delivery a domicilio

```
1. Cajero escanea QR del cliente (scan #1, recogida)
   └─▶ paid → in_transit

2. Mensajero acepta el envío en su zona
   └─▶ Scan #1 confirma recogida

3. Mensajero entrega
   └─▶ Scan #2 (QR o PIN de 6 dígitos)
   └─▶ in_transit → completed

4. Pago contra entrega (COD)
   └─▶ El mensajero declara el efectivo cobrado
   └─▶ Corte de caja: esperado vs contado
   └─▶ Diferencia visible y auditable
```

### 5.4 Liquidación de comisiones

```
1. Viaje finalizado → se genera `commission_ledger`
   └─▶ Cascada: N3 → N2 → N1 → operador

2. El gestor ve su cuenta corriente
   └─▶ Saldo informativo por moneda

3. El operador paga fuera (efectivo/transferencia)
   └─▶ Registra pago con evidencia

4. El gestor confirma la recepción
   └─▶ Se postea el asiento `payment`
   └─▶ Estado: confirmed
```

> El dinero se movió fuera de la plataforma. El ledger solo registra y concilia.

---

## 6. Modelo de Negocio

### 6.1 Fórmula oficial +30 % SaaS

```
Proveedor fija:
  - precio_publico: 1000 CUP
  - comision_gestor_base (C_gestor): 100 CUP

Cálculo:
  - comision_saas = C_gestor * 0.30 = 30 CUP
  - Total a liquidar = C_gestor * 1.30 = 130 CUP
  - Neto proveedor = Precio público - 130 = 870 CUP
```

Todo el cálculo se hace en **enteros de unidad menor** con un solo redondeo final.

### 6.2 Jerarquía de gestores (máximo 2 niveles)

```
Nivel 1 (directo del proveedor):
  gestor_proveedor_acceso_id = NULL
  → Recibe 100 % de C_gestor

Nivel 2 (importado de otro gestor):
  gestor_proveedor_acceso_id = [ID líder]
  → C_gestor se divide (ej. 75 % vendedor / 25 % líder)
  → NO puede re-compartirse a un tercer gestor
```

### 6.3 Multi-usuario del proveedor

| Rol | Permisos |
|---|---|
| `admin_negocio` (`owner`) | Control total: precios, flota, finanzas, personal |
| `chofer` (`driver`) | Viajes programados, manifiesto, PINs, GPS, cupos en calle. Sin finanzas |
| `despachador` (`dispatcher`) | Alertas de pedidos en origen/cocina, entrega a mensajeros |

---

## 7. Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Monorepo | Turborepo + pnpm workspaces |
| Backend | Go + Gin + GORM + SQL explícito |
| Contratos | OpenAPI 3.1 + `oapi-codegen` |
| DB | PostgreSQL 16 + PostGIS |
| Cache / colas | Redis 7 + Asynq |
| Realtime | Gorilla WebSocket |
| Auth | InsForge Auth + fallback local argon2id (solo dev) |
| Storage | RustFS (S3-compatible) |
| Observabilidad | VictoriaMetrics + VictoriaLogs + VictoriaTraces + vmagent/vlagent/vtagent + vmalert + vmauth |
| PWA | Next.js 14 + Tailwind + Service Worker |
| Admin | Next.js 14 |
| Mobile | Flutter + Riverpod + Drift |
| Deploy | Docker + Traefik + GitHub Actions |

---

## 8. URLs de Acceso

| Servicio | URL |
|---|---|
| PWA Cliente | `https://nexored.app` |
| Admin Panel | `https://admin.nexored.app` |
| API Backend | `https://api.nexored.app/api/v1` |
| OpenAPI (solo no-producción) | `https://api.nexored.app/api/docs` |
| Health Check | `https://api.nexored.app/api/v1/health/ready` |
| RustFS Console | `https://rustfs.nexored.app` |

---

**Documento preparado por**: Arquitecto Principal — NEXORED
**Fecha**: 2026-12-02
**Versión**: 2.0.0
