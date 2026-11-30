# NEXORED — Estrategia de Pruebas

> Estado real, comandos, pirámide de tests y criterios de aceptación.
>
> **Estado actual:** no existen suites de tests en `apps/`. No hay `jest.config`, `test/jest-e2e.json` ni `playwright.config`. Los comandos existen en `package.json`, pero fallarán o no encontrarán tests hasta que se implementen.

---

## 1. Principios

1. **Test que falla primero:** toda funcionalidad nueva se escribe con un test que falla.
2. **Crítico primero:** finanzas, tenancy y state machines antes que UI.
3. **Rápido por defecto:** unitarios sin DB; integración con Testcontainers.
4. **Determinista:** sin `sleep`, sin dependencia de red externa.
5. **Legible:** el nombre del test describe el comportamiento, no la implementación.

---

## 2. Pirámide

| Nivel | Cantidad | Velocidad | Alcance |
|-------|----------|-----------|---------|
| Unit | Muchos | < 1 s | Servicios, guards, state machine, utilidades |
| Integración | Medio | < 10 s | Módulo + DB real (Testcontainers) |
| E2E | Pocos | < 60 s | Flujo HTTP completo |
| Mobile widget | Medio | < 5 s | Pantallas y providers |
| Mobile integration | Pocos | < 60 s | Offline→online |
| PWA E2E | Pocos | < 60 s | Playwright |

---

## 3. Backend — Unit

### 3.1 Herramientas

- Jest + `@nestjs/testing`.
- Prisma mock con factory (`jest-mock-extended` o custom).
- `ioredis-mock` para cache.

### 3.2 Objetivos de cobertura

| Área | Objetivo |
|------|----------|
| `orders/order-state-machine.service.ts` | ≥ 95 % |
| `wallet/wallet.service.ts` | ≥ 95 % |
| `wallet/settlement.service.ts` | ≥ 90 % |
| `common/guards/` | ≥ 90 % |
| `items/items.service.ts` | ≥ 85 % |
| `auth/auth.service.ts` | ≥ 85 % |
| Global | ≥ 60 % (meta inicial) |

### 3.3 Casos obligatorios

**State machine**

- Cada transición válida (11) actualiza estado y crea `order_event`.
- Cada transición inválida devuelve `409`.
- Rol incorrecto devuelve `403`.
- `PICKUP`/`DELIVERY` condicionan las transiciones.
- Scan duplicado es idempotente o `409` según diseño.
- Expiración TTL escribe evento válido.

**Wallet**

- `holdAmount` no reduce `balance` (cuando se corrija).
- `available = balance - held`.
- No se permite retirar más que `available`.
- Monedas distintas no se mezclan.
- `idempotency_key` evita duplicados.
- Settlement dual: `REQUESTED → MARKED_PAID → CONFIRMED`.

**Guards**

- Sin token ⇒ `401`.
- Usuario sin membresía ⇒ `403`.
- `businessId` en body/query no autoriza.
- Rol insuficiente ⇒ `403`.

**Items**

- `PHYSICAL_PRODUCT` exige `variants`.
- `TICKET_PASSAGE` exige `required_fields`.
- `RESTAURANT_PROMO` exige `benefit_description`, `daily_cap`, `commission_type`, `commission_value`.
- `stock_quantity = 0` rechaza venta.
- Ajuste de stock genera `stock_event`.

---

## 4. Backend — E2E

### 4.1 Herramientas

- Supertest o Pactum.
- Testcontainers: PostgreSQL/PostGIS + Redis.
- Migraciones aplicadas antes de la suite.
- Seed idempotente.

### 4.2 Flujos críticos

| # | Flujo | Assert |
|---|-------|--------|
| 1 | Ciclo de orden PICKUP | `RESERVED → AT_COUNTER → PAID → COMPLETED` |
| 2 | Ciclo de orden DELIVERY | `RESERVED → PAID → IN_TRANSIT → COMPLETED` |
| 3 | Doble QR | Scan #1 y #2; QR inválido ⇒ `409` |
| 4 | Settlement dual | `REQUESTED → MARKED_PAID → CONFIRMED` |
| 5 | Aislamiento de divisas | Wallet CUP no paga USD |
| 6 | Expiración TTL | Orden expira y libera stock |
| 7 | Aislamiento multi-tenant | Usuario A no ve orden de B |
| 8 | Rol insuficiente | `CASHIER` no crea ítems |
| 9 | Idempotencia | Reintento no duplica orden/transacción |
| 10 | Auth refresh | Cookie y header; token inválido ⇒ `401` |

### 4.3 Configuración

`apps/backend/test/jest-e2e.json` (pendiente de crear):

```json
{
  "moduleFileExtensions": ["js", "json", "ts"],
  "rootDir": ".",
  "testEnvironment": "node",
  "testRegex": ".e2e-spec.ts$",
  "transform": { "^.+\\.(t|j)s$": "ts-jest" }
}
```

Variables:

```
DATABASE_URL=postgresql://nexored:nexored@localhost:5432/nexored_test
REDIS_URL=redis://localhost:6379
JWT_SECRET=test-jwt-secret-min-32-chars
```

---

## 5. Mobile (Flutter)

### 5.1 Widget tests

- Login y OTP (validación, error, loading).
- Scanner (permiso denegado, código manual).
- Órdenes (lista, detalle, timeline).
- Wallet (saldos, settlement).
- Chat (envío, error, vacío).

### 5.2 Drift

- DAOs con base in-memory.
- Migraciones de esquema local.
- `sync_queue`: encolar, reintentar, marcar synced.

### 5.3 Integración

- `integration_test` o Patrol.
- Escenario: vender offline → recuperar red → sync → estado remoto.
- Escenario: abordar offline → sync → no duplicar comisión.

---

## 6. PWA

### 6.1 Playwright

| Flujo | Assert |
|-------|--------|
| Ticket público | QR visible, estado correcto |
| Ticket expirado | Sello y CTA |
| Historial OTP | Código válido/incorrecto/expirado |
| Landing de agente | Ítems y formulario de cita |
| Instalación PWA | Manifest y service worker |

### 6.2 Lighthouse

- PWA score ≥ 90.
- Performance ≥ 80 en 4G simulada.
- Accesibilidad ≥ 90.

---

## 7. Comandos

```bash
# Backend
pnpm --filter @nexored/backend test
pnpm --filter @nexored/backend test:watch
pnpm --filter @nexored/backend test:cov
pnpm --filter @nexored/backend test:e2e

# PWA
pnpm --filter @nexored/pwa-client test
pnpm --filter @nexored/pwa-client test:ui
pnpm --filter @nexored/pwa-client lighthouse

# Mobile
cd apps/mobile-app
flutter test
flutter test integration_test/
flutter analyze

# Todo el monorepo
pnpm test
pnpm typecheck
pnpm lint
```

> Hoy `pnpm lint` falla porque no hay `.eslintrc` en el backend, y `pnpm test` falla porque no hay Jest configurado. Ver [`ROADMAP.md`](ROADMAP.md) Fase 1.

---

## 8. CI

Pipeline actual (`.github/workflows/ci.yml`):

1. `lint` → `pnpm lint` + `pnpm typecheck`
2. `test-unit` → `pnpm test` + coverage
3. `test-e2e` → Postgres + Redis + migraciones + `test:e2e`
4. `build` → `pnpm build`
5. `security` → Trivy + `pnpm audit`
6. `docker` → build & push

**Problemas conocidos:**

| # | Problema | Fix |
|---|----------|-----|
| 1 | `postgres:16-alpine` sin PostGIS | `postgis/postgis:16-3.4-alpine` |
| 2 | Sin ESLint config en backend | Agregar `.eslintrc.cjs` |
| 3 | Sin Jest config | Agregar `jest.config.js` |
| 4 | Sin `test/jest-e2e.json` | Agregar |
| 5 | `pnpm audit` con `continue-on-error` | Mantener informativo hasta tener baseline |
| 6 | Sin cache de pnpm | Agregar `cache: pnpm` en `setup-node` |
| 7 | Sin tests de mobile | Agregar job Flutter |

---

## 9. Datos de Prueba

- Seed idempotente: 2 negocios, 4 usuarios (uno por rol), 3 ítems (uno por tipo), 1 orden por estado.
- Nunca uses datos reales de producción.
- Los tests E2E crean y limpian sus propios datos.
- Para montos, usa unidades menores y casos límite: `0`, `1`, `2147483647`.

---

## 10. Regla de PR

- [ ] Test que falla antes del cambio (unit o e2e).
- [ ] Test pasa después del cambio.
- [ ] Sin tests skipped sin justificación.
- [ ] Sin `console.log` en tests.
- [ ] Si no se puede automatizar, el PR incluye plan manual y justificación.

---

## 11. Métricas

| Métrica | Objetivo |
|---------|----------|
| Cobertura backend (servicios críticos) | ≥ 90 % |
| Cobertura backend global | ≥ 60 % |
| Tests E2E verdes | 100 % |
| Tiempo de suite unitaria | < 60 s |
| Tiempo de suite E2E | < 5 min |
| Flaky tests | < 1 % |

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: QA Lead — NEXORED
