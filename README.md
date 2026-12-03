# NEXORED — Ecosistema SaaS Multi-tenant y Red de Afiliados Locales

> **Tu inventario en manos de toda la ciudad.**

Plataforma que conecta comercios, gestores remotos, mensajeros y clientes finales mediante códigos QR auditables, tracking en tiempo real, chat operativo y un **libro informativo de saldos y pagos multi-moneda**. Incluye un dominio de **transporte en ómnibus** (viajes, cupos, comisiones en cascada y operación offline).

> **NEXORED no procesa ni custodia dinero.** Los pagos ocurren fuera de la plataforma; el sistema registra, evidencia y concilia para dar transparencia a todas las partes.

---

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            NEXORED ECOSYSTEM                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────┐  │
│  │   NEGOCIOS   │    │  GESTORES    │    │  MENSAJEROS  │    │ CLIENTES │  │
│  │  (OWNER/     │    │  (AGENTES/   │    │  (COURIERS)  │    │  (PWA)   │  │
│  │   CASHIER)   │    │   AFILIADOS) │    │              │    │          │  │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘    └────┬─────┘  │
│         │                   │                   │                 │         │
│         └───────────────────┼───────────────────┼─────────────────┘         │
│                             ▼                   ▼                           │
│                    ┌─────────────────────────────────────┐                 │
│                    │        BACKEND API (Go + Gin)        │                 │
│                    │  PostgreSQL 16 + PostGIS + GORM      │                 │
│                    │  Redis + Asynq + Gorilla WebSocket   │                 │
│                    │  InsForge Auth + RustFS (S3)         │                 │
│                    │  Ledger informativo append-only      │                 │
│                    └──────────────────┬──────────────────┘                 │
│                                       ▼                                    │
│                    ┌─────────────────────────────────────┐                 │
│                    │   OBSERVABILIDAD (VictoriaMetrics)   │                 │
│                    │  metrics | logs | traces | alerts    │                 │
│                    └─────────────────────────────────────┘                 │
└─────────────────────────────────────────────────────────────────────────────┘
```

Diagramas detallados, state machines y flujos: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## 🎯 Características Principales

### Ecosistema Dual de Clientes

- **App móvil nativa (Flutter)** para dueños, cajeros, gestores, mensajeros y operadores de transporte. Offline-first con Drift (SQLite) + sincronización en background.
- **PWA (Next.js)** para clientes finales y pasajeros. Instalable, con Service Worker + IndexedDB para tickets activos.

### Acceso Híbrido para Clientes

1. **Cero fricción:** enlace mágico por reserva (`/t/{token}`) → QR, tracking en vivo, cancelación.
2. **Historial unificado:** OTP de 4-6 dígitos → historial de compras, pasajes PDF y estados de cuenta.

### Motor Polimórfico de Ítems Vendibles

| Tipo | Descripción |
|---|---|
| `physical_product` | Stock finito, variantes (talla/color/sabor), bloqueo temporal TTL |
| `ticket_passage` | Cupos finitos + formulario dinámico + boleto PDF |
| `restaurant_promo` | Cupos diarios flexibles + beneficio al mostrar QR + liquidación fija o % |

### Contabilidad Informativa

- Libro de **doble entrada append-only** por actor y moneda.
- Estados de cuenta con saldo inicial, movimientos, saldo final y aging.
- Pagos externos con **evidencia obligatoria** y **doble confirmación**.
- Descuentos, disputas, cortes de caja y cierres de período.
- Freno por deuda (`paused_debt`) con override auditado.
- **Sin custodia, sin recargas, sin payouts, sin pasarelas.**

Detalle: [`docs/ACCOUNTING_MODEL.md`](docs/ACCOUNTING_MODEL.md).

### Seguridad Financiera y Logística

- **En tienda:** cajero escanea QR → registra pago externo → notificaciones.
- **A domicilio:** doble QR — scan #1 (recogida) + scan #2 (entrega).
- **Liquidaciones:** doble confirmación; el dinero se mueve fuera.
- **Transporte:** capacidad sin asiento numerado, abordaje, transbordo y ratings 360°.
- **Offline:** QR firmado Ed25519, sync por lotes, servidor autoritativo.

---

## 👥 Roles y Permisos

| Rol | Backend | Mobile |
|---|---|---|
| **`owner`** | CRUD negocio, miembros, ledger, pagos, reportes | Dashboard, catálogo, miembros, finanzas |
| **`cashier`** | Orders (scan, pay, dispatch), items read | Scan QR, POS, dispatch |
| **`agent`** | Landings, referidos, órdenes, comisiones, chat | Landings, mis órdenes, cuenta corriente |
| **`courier`** | Rutas, scan pickup/deliver, caja | Rutas, scan #1/#2, corte de caja |
| **`driver`** | Viajes, manifiesto, cupos, GPS | Cabina, abordaje, encomiendas |
| **`dispatcher`** | Alertas de pedidos, entrega a deliverys | Cocina/origen |
| **`platform`** | Admin, disputas, flags, auditoría | Backoffice |

`CUSTOMER` y `SYSTEM` son actores de dominio, no roles de `BusinessMember`.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|---|---|
| **Monorepo** | Turborepo 2 + pnpm 9 workspaces |
| **Backend** | Go + Gin + GORM + SQL explícito + PostgreSQL 16 + PostGIS + Redis 7 + Asynq |
| **Contratos** | OpenAPI 3.1 + `oapi-codegen` |
| **Auth** | InsForge Auth (email/password, OTP, magic links) + fallback argon2id local |
| **Storage** | RustFS (S3-compatible) + Cloudflare R2 opcional |
| **Realtime** | Gorilla WebSocket (hub + rooms) |
| **Workers** | Asynq + transactional outbox |
| **Observabilidad** | VictoriaMetrics + VictoriaLogs + VictoriaTraces + vmagent/vlagent/vtagent + vmalert + vmauth |
| **PWA** | Next.js 14 (App Router) + TypeScript + Tailwind CSS + Service Worker |
| **Admin** | Next.js 14 |
| **Mobile** | Flutter 3.19+ + Riverpod + Drift (SQLite) + Mobile Scanner |
| **Deploy** | Docker + Docker Compose + GitHub Actions + Traefik |
| **Caching** | Redis (cache-aside) |
| **Rate Limiting** | Middleware Go + límites en edge |
| **File Uploads** | S3 multipart + procesamiento WebP |
| **PDF** | Generación server-side en Go |
| **Push** | FCM + Web Push |

### Puertos de observabilidad

| Servicio | Puerto |
|---|---|
| VictoriaMetrics | 8428 |
| vmagent | 8429 |
| VictoriaLogs | 9428 |
| vlagent | 9429 |
| VictoriaTraces | 10428 |
| vtagent | 10429 |
| vmalert | 8880 |
| vmauth | 8427 |
| Alertmanager | 9093 |

---

## 📦 Estructura del Repositorio

```
nexored/
├── AGENTS.md                    # Reglas para agentes IA
├── README.md                    # Este archivo
├── CHANGELOG.md                 # Historial de cambios
├── docker-compose.yml           # Orquestación local
├── docker-compose.prod.yml      # Producción
├── .env.example                 # Variables de entorno
├── packages/
│   └── shared-types/            # Tipos y enums compartidos
├── apps/
│   ├── backend/                 # Go API + worker + migraciones + OpenAPI
│   ├── pwa-client/              # Next.js PWA
│   ├── admin-panel/             # Next.js admin
│   └── mobile-app/              # Flutter (offline-first)
├── docs/                        # Documentación (ver docs/README.md)
├── deploy/                      # Traefik, observabilidad, scripts
└── script/                      # Scripts de prueba manual
```

---

## 🚀 Estado del Proyecto

| Componente | Estado |
|---|---|
| Documentación Go + VictoriaMetrics | ✅ Actualizada (2026-12-03) |
| Contratos OpenAPI | 🟡 Siguiente tarea (T0.2) |
| Backend Go | 🟡 Scaffold Etapa 0, pendiente validación |
| Backend NestJS | 🧊 Congelado en `legacy/nestjs-backend/` |
| Ledger informativo | 🔲 Diseñado, no implementado |
| PWA | 🟡 Base |
| Admin | 🟡 Parcial |
| Mobile | 🟡 Base |
| Observabilidad | 🔲 Diseñada, no instalada |

Plan completo: [`docs/ROADMAP.md`](docs/ROADMAP.md).
Continuación para agentes: [`docs/HANDOFF.md`](docs/HANDOFF.md).

---

## 🧪 Inicio Rápido (scaffold Go)

```bash
# 1. Variables de entorno
cp .env.example .env

# 2. Infraestructura
docker compose up -d postgres redis rustfs

# 3. API (Etapa 0: solo health checks)
cd apps/backend
make run

# 4. Tests
make test
```

> Las migraciones y la API de negocio llegan en la Etapa 1. El scaffold actual solo expone `/health/live` y `/health/ready`.

---

## 📚 Documentación

| Documento | Contenido |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Reglas de trabajo, stack y decisiones |
| [`docs/HANDOFF.md`](docs/HANDOFF.md) | Continuación compacta para agentes |
| [`docs/PROJECT_STATE.md`](docs/PROJECT_STATE.md) | Estado persistente |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Etapas 0–7 |
| [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) | Backlog atómico |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Arquitectura Go |
| [`docs/ACCOUNTING_MODEL.md`](docs/ACCOUNTING_MODEL.md) | Ledger informativo |
| [`docs/API_SPEC.md`](docs/API_SPEC.md) | Contratos REST/WS |
| [`docs/DATABASE.md`](docs/DATABASE.md) | Esquema objetivo |
| [`docs/TESTING.md`](docs/TESTING.md) | Estrategia de pruebas |
| [`docs/SECURITY_AND_AUDIT.md`](docs/SECURITY_AND_AUDIT.md) | Seguridad |
| [`docs/ENVIRONMENTS.md`](docs/ENVIRONMENTS.md) | Entornos |
| [`docs/RUNBOOK.md`](docs/RUNBOOK.md) | Operación |
| [`docs/adr/`](docs/adr/) | Decisiones de arquitectura |

---

## ⚖️ Principios de Producto

- **Modelo cerrado:** sin catálogo público; el cliente entra por la landing de un gestor.
- **Identidad oculta:** el cliente nunca ve nombre, teléfono ni ubicación real del proveedor.
- **Máximo 2 niveles:** la reventa no se re-comparte.
- **Transparencia:** todas las partes ven el mismo número y pueden auditarlo.
- **Sin custodia:** NEXORED no procesa pagos ni retiene dinero.
- **Offline-first:** la operación continúa sin red; la verdad financiera es del servidor.

---

**Documento preparado por**: Arquitecto Principal — NEXORED
**Fecha**: 2026-12-02
**Versión**: 3.0.0
