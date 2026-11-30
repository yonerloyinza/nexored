# Changelog

Todos los cambios notables de NEXORED se documentan aquí.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el versionado es [SemVer](https://semver.org/lang/es/).

---

## [Unreleased]

### Added

- Documentación completa: `docs/README.md`, ADRs 0001–0004, `BLE_PROTOCOL.md`, `COMMISSION_MODEL.md`, `SYNC_PROTOCOL.md`, `TESTING.md`, `DATA_CLASSIFICATION.md`, `ERROR_CATALOG.md`, `ENVIRONMENTS.md`, `RUNBOOK.md`, `GLOSSARY.md`, `CONTRIBUTING.md`.
- Plantilla de Pull Request en `.github/PULL_REQUEST_TEMPLATE.md`.
- Sección de deuda técnica conocida en `AGENTS.md` §11.

### Changed

- `AGENTS.md` v2.0.0: tenencia dual (`business_id` / `driver_id`), transiciones reales de la state machine, convenciones y mapa de documentación.
- `README.md` v2.0.0: stack real, puertos, RustFS, InsForge y estado del proyecto.
- `docs/ARCHITECTURE.md` v2.0.0: dominios, state machines, offline, WebSocket y transporte.
- `docs/DATABASE.md` v2.0.0: esquema real, UUID v4, `Int` en unidades menores, RLS pendiente y tablas inexistentes.
- `docs/API_SPEC.md` v2.0.0: refresh por cookie/header, OTP, validación 422, endpoints reales y transporte planificado.
- `docs/SECURITY_AND_AUDIT.md` v2.0.0: modelo de amenazas, hallazgos de auth y controles financieros reales.
- `docs/ROADMAP.md` v2.0.0: fases con estados reales, dependencias y criterios de aceptación.
- `docs/UI_UX_DESIGN.md` v2.0.0: tokens reales (verde/ámbar), estados de orden y viaje separados, accesibilidad e i18n.
- `docs/BUSINESS_CATEGORIES.md` v2.0.0: solo 3 `ItemType` implementados; los otros 8 son propuestas.

### Fixed

- Se eliminaron todas las referencias a Ory Kratos.
- Se eliminó `Order.settlement` de la documentación.
- Se corrigió `stock_quantity = 0` como “sin stock”, no “ilimitado”.
- Se corrigió el flujo de refresh: cookie o `x-refresh-token`, nunca `Authorization: Bearer`.
- Se documentó que RLS y `get_subordinate_agents()` no están migradas.
- Se documentó que `PrismaService` ignora `$extends` y que el contexto es un singleton.
- Se documentó que `holdAmount` reduce `balance` y `held_balance` a la vez.

### Security

- Se documentó que el refresh token se firma con el mismo secreto que el access token (P0).
- Se documentó que `JWT_REFRESH_SECRET` no se usa.
- Se documentó que la PWA guarda tokens en `localStorage`.
- Se documentó que `ChatGateway` usa `origin: '*'` y namespace literal.

### Known issues

- No hay tests ni configuración de Jest/ESLint.
- `turbo.json` usa `pipeline` (Turbo 1) en lugar de `tasks`.
- CI usa `postgres:16-alpine` en lugar de PostGIS.
- No hay worker de expiración TTL.
- El módulo de transporte solo tiene esquema.

---

## [1.0.0] — 2026-11-27

### Added

- Monorepo Turborepo + pnpm.
- Backend NestJS + Prisma + PostgreSQL.
- Auth con InsForge + fallback local.
- Catálogo polimórfico (`PHYSICAL_PRODUCT`, `TICKET_PASSAGE`, `RESTAURANT_PROMO`).
- Órdenes con state machine y doble QR.
- Wallets multi-divisa y settlements con doble confirmación.
- Chat y broadcast.
- Agent landings y citas.
- Storage RustFS + PDF de tickets.
- PWA Next.js.
- Mobile Flutter + Drift.
- Docker Compose + Nginx.
- Esquema de transporte (trips, bookings, parcels, comisiones).
- Scripts de prueba manual en Python.

---

[Unreleased]: https://github.com/nexored/nexored/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/nexored/nexored/releases/tag/v1.0.0
