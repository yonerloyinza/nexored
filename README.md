# NEXORED — Ecosistema SaaS Multi-tenant y Red de Afiliados Locales

> **Tu inventario en manos de toda la ciudad.**

Plataforma que conecta comercios, gestores remotos, mensajeros y clientes finales mediante códigos QR auditables, tracking en tiempo real, chat operativo y billeteras multi-divisa. Incluye un dominio de **transporte en ómnibus** (viajes, cupos, comisiones en cascada y operación offline).

---

## 🏗️ Arquitectura del Sistema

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
│                    │       BACKEND API (NestJS)          │                 │
│                    │  PostgreSQL 16 + PostGIS + Prisma   │                 │
│                    │  Redis + Socket.io                  │                 │
│                    │  InsForge Auth + RustFS (S3)        │                 │
│                    └─────────────────────────────────────┘                 │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

Diagramas detallados, state machines y flujos: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## 🎯 Características Principales

### Ecosistema Dual de Clientes
- **App Móvil Nativa (Flutter)**: para dueños, cajeros, gestores, mensajeros y operadores de transporte. Offline-first con Drift (SQLite) + sincronización en background.
- **PWA (Next.js)**: para clientes finales y pasajeros. Instalable, con Service Worker + IndexedDB para tickets activos.

### Acceso Híbrido para Clientes
1. **Cero fricción**: enlace mágico por reserva (`/t/{token}`) → QR, tracking en vivo, cancelación.
2. **Historial unificado**: OTP de 4 dígitos (email/SMS según InsForge) → historial de compras, pasajes PDF y facturas de cualquier negocio.

### Motor Polimórfico de Ítems Vendibles
| Tipo | Descripción |
|------|-------------|
| `PHYSICAL_PRODUCT` | Stock finito, variantes (talla/color/sabor), bloqueo temporal TTL |
| `TICKET_PASSAGE` | Cupos finitos + formulario dinámico + boleto PDF |
| `RESTAURANT_PROMO` | Cupos diarios flexibles + beneficio al mostrar QR + liquidación fija o % |

### Motor de Comisiones y Multi-Divisa
- Soporte nativo: **CUP, MLC, USD, EUR** con saldos estrictamente separados.
- Comisión fija, porcentaje o cascada multinivel en transporte.
- Wallet key: `(business_id, user_id, type, currency)`.

### Seguridad Financiera y Logística
- **En tienda**: cajero escanea QR → cobra → notificaciones al gestor.
- **A domicilio**: doble QR — escaneo #1 (recogida) + escaneo #2 (entrega/cobro).
- **Liquidaciones**: dual confirmation (emisor marca pagado + receptor confirma).
- **Transporte**: capacidad sin asiento numerado, abordaje, transbordo y ratings 360°.

---

## 👥 Roles y Permisos

| Rol | Backend | Mobile |
|-----|---------|--------|
| **OWNER** | CRUD negocio, miembros, wallet, settlements, broadcast | Dashboard, catálogo, miembros, wallet, analítica |
| **CASHIER** | Orders (scan, pay, dispatch), items read | Scan QR, POS, dispatch |
| **AGENT** | Marketplace, referrals, órdenes, wallet comisión, chat | Marketplace, mis órdenes, referrals, wallet, chat |
| **COURIER** | Rutas, scan pickup/deliver, wallet cash | Rutas, scan #1/#2, wallet, ganancias |

`CUSTOMER` y `SYSTEM` son actores de dominio en `packages/shared-types`, no roles de `BusinessMember`.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|------|------------|
| **Monorepo** | Turborepo 2 + pnpm 9 workspaces |
| **Backend** | NestJS 10 + TypeScript + Prisma 5 + PostgreSQL 16 + PostGIS + Redis 7 + Socket.io 4 |
| **Auth** | InsForge Auth (email/password, OTP, magic links, OAuth) + fallback JWT local |
| **Storage** | RustFS (S3-compatible) + Cloudflare R2 opcional |
| **Realtime** | Socket.io (InsForge Realtime disponible, no habilitado) |
| **Workers** | InsForge Edge Functions (planificado; hoy no hay worker BullMQ) |
| **PWA** | Next.js 14 (App Router) + TypeScript + Tailwind CSS + Service Worker |
| **Mobile** | Flutter 3.19+ + Riverpod + Drift (SQLite) + Mobile Scanner |
| **Deploy** | Docker + Docker Compose + GitHub Actions + Nginx |
| **Caching** | Redis (cache-aside) |
| **Rate Limiting** | `@nestjs/throttler` + límites Nginx |
| **File Uploads** | Multer + Sharp (WebP) |
| **PDF** | pdfkit (implementado en backend) |
| **Push** | FCM + Web Push (planificado) |

---

## 📦 Estructura del Repositorio

```
nexored/
├── AGENTS.md                    # Reglas de arquitectura para agentes IA
├── README.md                    # Este archivo
├── CHANGELOG.md                 # Historial de cambios
├── docker-compose.yml           # Orquestación local
├── .env.example                 # Variables de entorno de ejemplo
├── pnpm-workspace.yaml
├── turbo.json
├── packages/
│   └── shared-types/            # Zod + tipos TS + enums compartidos
├── apps/
│   ├── backend/                 # NestJS API + Socket.io + Prisma
│   ├── pwa-client/              # Next.js PWA
│   └── mobile-app/              # Flutter (offline-first)
├── docs/                        # Documentación (ver docs/README.md)
├── script/                      # Scripts de prueba manual (Python)
└── .github/workflows/ci.yml     # Pipeline CI/CD
```

---

## 🚀 Inicio Rápido con Docker

### Prerrequisitos
- Docker 24+ y Docker Compose 2+
- pnpm 9+ (para desarrollo local sin Docker)

### Levantar el stack

```bash
# 1. Clonar y configurar
git clone <repo-url> nexored
cd nexored
cp .env.example .env
cp .env apps/backend/.env

# 2. Levantar servicios
docker compose up -d --build

# 3. Verificar salud
docker compose ps
curl http://localhost:3010/api/v1/health
curl http://localhost:3011
```

> `docker-compose.yml` es el nombre legacy; usa `docker compose` (Compose v2).

### URLs por Defecto (Docker Compose)

| Servicio | URL |
|----------|-----|
| Backend API | `http://localhost:3010/api/v1` |
| Swagger | `http://localhost:3010/api/docs` |
| PWA Cliente | `http://localhost:3011` |
| RustFS API (S3) | `http://localhost:9002` |
| RustFS Console | `http://localhost:9003` |
| PostgreSQL | `localhost:5433` |
| Redis | `localhost:6380` |
| Nginx | `http://localhost` / `https://localhost` |

### Puertos en desarrollo local (sin Docker)

| Servicio | Puerto |
|----------|--------|
| Backend | `3000` |
| PWA | `3001` |
| PostgreSQL | `5432` (o `5433` si usas el contenedor) |
| Redis | `6379` (o `6380` si usas el contenedor) |

---

## ⚙️ Variables de Entorno Principales

```bash
# .env (copiar desde .env.example)
NODE_ENV=development
PORT=3000

# Base de datos y cache (desarrollo local)
DATABASE_URL="postgresql://nexored:nexored@localhost:5433/nexored?schema=public"
REDIS_URL="redis://localhost:6380"

# JWT (fallback local; InsForge es el proveedor primario)
JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
JWT_REFRESH_SECRET="your-refresh-secret-min-32-chars"
JWT_ACCESS_TTL="15m"
JWT_REFRESH_TTL="7d"

# InsForge
INSFORGE_ENDPOINT="http://localhost:8080"
INSFORGE_API_KEY=""
INSFORGE_PROJECT_ID=""
USE_INSFORGE_AUTH="true"
USE_INSFORGE_STORAGE="true"
USE_INSFORGE_REALTIME="false"

# Storage S3-compatible (RustFS local)
S3_ENDPOINT="http://localhost:9002"
S3_ACCESS_KEY="nexored"
S3_SECRET_KEY="nexored-secret"
S3_BUCKET="nexored"
S3_REGION="us-east-1"

# App
PWA_URL="http://localhost:3011"
FRONTEND_URL="http://localhost:3011"
```

> En Docker Compose, el backend usa `postgres:5432`, `redis:6379`, `rustfs:9000` y `PORT=3000` dentro de la red; los puertos publicados son los de la tabla anterior.

---

## 🧪 Desarrollo Local (Sin Docker)

```bash
# Instalar dependencias
pnpm install

# Generar Prisma Client
pnpm --filter @nexored/backend db:generate

# Levantar solo infraestructura
docker compose up -d postgres redis rustfs

# Backend (http://localhost:3000)
pnpm --filter @nexored/backend start:dev

# PWA (http://localhost:3001)
pnpm --filter @nexored/pwa-client dev

# Mobile
cd apps/mobile-app && flutter run
```

---

## 📚 Documentación

| Documento | Descripción |
|-----------|-------------|
| [AGENTS.md](AGENTS.md) | Reglas obligatorias y deuda técnica conocida |
| [docs/README.md](docs/README.md) | Índice, estado y fuentes de verdad |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Contexto, dominios, state machines, flujos |
| [docs/DATABASE.md](docs/DATABASE.md) | Esquema real, relaciones, índices, ledger |
| [docs/API_SPEC.md](docs/API_SPEC.md) | REST, auth, transporte, sync, WebSocket |
| [docs/SECURITY_AND_AUDIT.md](docs/SECURITY_AND_AUDIT.md) | Tenancy, auth, RBAC, fraude |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Fases, dependencias y criterios de aceptación |
| [docs/UI_UX_DESIGN.md](docs/UI_UX_DESIGN.md) | Design system y vistas |
| [docs/BUSINESS_CATEGORIES.md](docs/BUSINESS_CATEGORIES.md) | Categorías y estrategia polimórfica |
| [docs/TESTING.md](docs/TESTING.md) | Estrategia de pruebas |
| [docs/RUNBOOK.md](docs/RUNBOOK.md) | Operación e incidentes |
| [docs/adr/](docs/adr/) | Decisiones de arquitectura |

---

## ✅ Testing

> **Estado actual:** las suites aún no existen. Los comandos están definidos, pero devolverán “no tests” hasta que se implementen.

```bash
# Backend
pnpm --filter @nexored/backend test
pnpm --filter @nexored/backend test:e2e
pnpm --filter @nexored/backend test:cov

# PWA
pnpm --filter @nexored/pwa-client test
pnpm --filter @nexored/pwa-client lighthouse

# Mobile
cd apps/mobile-app
flutter test
flutter test integration_test/
```

Estrategia y criterios: [`docs/TESTING.md`](docs/TESTING.md).

---

## 📋 CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
1. lint          # ESLint, dart analyze, Prettier
2. typecheck     # tsc --noEmit, dart analyze
3. test:unit     # backend, pwa, mobile
4. test:e2e      # PostgreSQL/PostGIS + Redis
5. build         # apps + imágenes Docker
6. security      # Trivy, npm audit, dart pub outdated
7. deploy:staging  # push a develop
8. deploy:prod     # tag v*, aprobación manual
```

> El job E2E debe usar `postgis/postgis:16-3.4-alpine`; el pipeline ya usa PostGIS y está en corrección.

---

## 🔐 Seguridad

- **Multi-tenant**: filtro `business_id` obligatorio en queries SaaS; `driver_id` en transporte.
- **Financial immutability**: no DELETE/UPDATE en tablas financieras — state machine + `order_events`.
- **Money**: enteros en unidades menores; nunca floats.
- **Auth**: InsForge Auth + fallback JWT; refresh en cookie HttpOnly (web) o SecureStore (mobile).
- **Storage**: PII cifrada o en RustFS/R2 con signed URLs (TTL 1 h).
- **CORS**: allowlist estricta; sin wildcard en producción.

Detalle: [`docs/SECURITY_AND_AUDIT.md`](docs/SECURITY_AND_AUDIT.md).

---

## 📊 Estado del Proyecto

| Área | Estado |
|------|--------|
| SaaS core (business, items, orders, wallets, settlements, chat) | ✅ Implementado |
| Auth InsForge + fallback local | 🟡 Parcial |
| Multi-tenant enforcement | 🟡 Parcial (deuda técnica en `AGENTS.md` §11) |
| Transporte (schema) | 🟡 Schema listo; módulos REST pendientes |
| BLE + sync offline | 🔲 Diseño documentado; implementación pendiente |
| Tests automatizados | 🔲 Pendiente |
| CI/CD | 🟡 Pipeline definido; configuración en corrección |

---

## 📄 Licencia

Proprietary — NEXORED. Todos los derechos reservados.

---

## 🤝 Contribución

1. Leer `AGENTS.md` y `docs/CONTRIBUTING.md`.
2. Crear branch `feat/{scope}-{desc}` o `fix/{scope}-{issue}`.
3. Seguir Conventional Commits.
4. Incluir tests para funcionalidad nueva.
5. Abrir PR con la plantilla de `.github/PULL_REQUEST_TEMPLATE.md`.

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Principal Engineer — NEXORED
