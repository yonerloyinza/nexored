# NEXORED — Índice de Documentación

> Punto de entrada a la documentación técnica. Cada documento declara su estado y su fuente de verdad.

---

## 1. Estado de la Documentación

| Documento | Contenido | Estado | Última revisión |
|-----------|-----------|--------|-----------------|
| [`../README.md`](../README.md) | Visión, stack, inicio rápido | Actualizado | 2026-11-29 |
| [`../AGENTS.md`](../AGENTS.md) | Reglas de arquitectura y deuda técnica | Actualizado | 2026-11-29 |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Dominios, state machines, flujos | Actualizado | 2026-11-29 |
| [`DATABASE.md`](DATABASE.md) | Esquema real, relaciones, índices | Actualizado | 2026-11-29 |
| [`API_SPEC.md`](API_SPEC.md) | REST, auth, sync, WebSocket | Actualizado | 2026-11-29 |
| [`SECURITY_AND_AUDIT.md`](SECURITY_AND_AUDIT.md) | Tenancy, auth, RBAC, fraude | Actualizado | 2026-11-29 |
| [`ROADMAP.md`](ROADMAP.md) | Fases y criterios de aceptación | Actualizado | 2026-11-29 |
| [`UI_UX_DESIGN.md`](UI_UX_DESIGN.md) | Design system y vistas | Actualizado | 2026-11-29 |
| [`BUSINESS_CATEGORIES.md`](BUSINESS_CATEGORIES.md) | Tipos de ítem y propuestas | Actualizado | 2026-11-29 |
| [`BLE_PROTOCOL.md`](BLE_PROTOCOL.md) | Protocolo BLE | Diseño | 2026-11-29 |
| [`COMMISSION_MODEL.md`](COMMISSION_MODEL.md) | Comisiones en cascada | Diseño | 2026-11-29 |
| [`SYNC_PROTOCOL.md`](SYNC_PROTOCOL.md) | Store & Forward | Diseño | 2026-11-29 |
| [`TESTING.md`](TESTING.md) | Estrategia de pruebas | Actualizado | 2026-11-29 |
| [`DATA_CLASSIFICATION.md`](DATA_CLASSIFICATION.md) | PII, retención, cifrado | Actualizado | 2026-11-29 |
| [`ERROR_CATALOG.md`](ERROR_CATALOG.md) | Códigos de error | Actualizado | 2026-11-29 |
| [`ENVIRONMENTS.md`](ENVIRONMENTS.md) | Local, staging, producción | Actualizado | 2026-11-29 |
| [`RUNBOOK.md`](RUNBOOK.md) | Operación e incidentes | Actualizado | 2026-11-29 |
| [`GLOSSARY.md`](GLOSSARY.md) | Términos de dominio | Actualizado | 2026-11-29 |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Flujo de contribución | Actualizado | 2026-11-29 |
| [`adr/`](adr/) | Decisiones de arquitectura | Actualizado | 2026-11-29 |

**Leyenda de estado:**

| Estado | Significado |
|--------|-------------|
| **Actualizado** | Refleja el código actual |
| **Diseño** | Describe una funcionalidad planificada; no implementada |
| **Obsoleto** | Pendiente de reescritura; no confiar |

---

## 2. Fuentes de Verdad

Cuando la documentación y el código difieren, gana el código:

| Tema | Fuente |
|------|--------|
| Esquema de datos | `apps/backend/prisma/schema.prisma` |
| Endpoints | `apps/backend/src/*/*.controller.ts` |
| State machine de órdenes | `apps/backend/src/orders/order-state-machine.service.ts` |
| Wallets y settlements | `apps/backend/src/wallet/` |
| Auth | `apps/backend/src/auth/` + `apps/backend/src/insforge/` |
| Enums y DTOs compartidos | `packages/shared-types/src/index.ts` |
| Design tokens | `apps/pwa-client/tailwind.config.js`, `apps/mobile-app/lib/shared/theme/app_theme.dart` |
| Puertos y servicios | `docker-compose.yml`, `.env.example` |
| CI/CD | `.github/workflows/ci.yml` |

**Regla:** si cambias un contrato (endpoint, enum, evento, tabla), actualiza el documento correspondiente en el mismo PR.

---

## 3. Ruta de Lectura Recomendada

### Para un desarrollador nuevo

1. [`../README.md`](../README.md) — qué es NEXORED.
2. [`../AGENTS.md`](../AGENTS.md) — reglas y deuda.
3. [`ARCHITECTURE.md`](ARCHITECTURE.md) — cómo encajan los dominios.
4. [`DATABASE.md`](DATABASE.md) — modelo de datos.
5. [`API_SPEC.md`](API_SPEC.md) — contratos.
6. [`CONTRIBUTING.md`](CONTRIBUTING.md) — cómo trabajar.

### Para operaciones

1. [`ENVIRONMENTS.md`](ENVIRONMENTS.md)
2. [`RUNBOOK.md`](RUNBOOK.md)
3. [`SECURITY_AND_AUDIT.md`](SECURITY_AND_AUDIT.md) §11

### Para producto

1. [`ROADMAP.md`](ROADMAP.md)
2. [`BUSINESS_CATEGORIES.md`](BUSINESS_CATEGORIES.md)
3. [`UI_UX_DESIGN.md`](UI_UX_DESIGN.md)

---

## 4. Convenciones de Documentación

- Idioma: español.
- Fechas: `YYYY-MM-DD`.
- Estados: `Implemented`, `Partial`, `Planned` (o `Done`, `Partial`, `Planned` en roadmap).
- No afirmes que algo está implementado sin una ruta de código que lo respalde.
- Los diagramas ASCII deben caber en 100 columnas.
- Los enlaces internos son relativos y deben resolverse desde el archivo que los contiene.
- No uses emojis como iconos de interfaz en documentos de diseño.

---

## 5. Documentos Pendientes

| Documento | Prioridad | Fase |
|-----------|-----------|------|
| `adr/0005-transporte-scope-driver.md` | Alta | Fase 2 |
| `adr/0006-rls-migration.md` | Alta | Fase 1 |
| `adr/0007-idempotency.md` | Media | Fase 1 |
| `adr/0008-insforge-edge-functions.md` | Media | Fase 4 |

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Principal Engineer — NEXORED
