# NEXORED — Índice de Documentación

> Punto de entrada a la documentación técnica. Cada documento declara su estado y su fuente de verdad.

---

## 1. Estado de la Documentación

| Documento | Contenido | Estado | Última revisión |
|---|---|---|---|
| [`../README.md`](../README.md) | Visión, stack, estado | Actualizado | 2026-12-02 |
| [`../AGENTS.md`](../AGENTS.md) | Reglas, stack, ledger, observabilidad | Actualizado | 2026-12-02 |
| [`HANDOFF.md`](HANDOFF.md) | Continuación compacta para agentes | Actualizado | 2026-12-03 |
| [`PROJECT_STATE.md`](PROJECT_STATE.md) | Estado persistente | Actualizado | 2026-12-03 |
| [`ROADMAP.md`](ROADMAP.md) | Etapas 0–7 | Actualizado | 2026-12-02 |
| [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md) | Backlog atómico | Actualizado | 2026-12-02 |
| [`USER_STORIES.md`](USER_STORIES.md) | Catálogo de historias de usuario (265) | Actualizado | 2026-12-03 |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Arquitectura Go + VictoriaMetrics | Actualizado | 2026-12-02 |
| [`ACCOUNTING_MODEL.md`](ACCOUNTING_MODEL.md) | Ledger informativo | Actualizado | 2026-12-02 |
| [`DATABASE.md`](DATABASE.md) | Esquema objetivo | Actualizado | 2026-12-02 |
| [`API_SPEC.md`](API_SPEC.md) | Contratos REST/WS | Actualizado | 2026-12-02 |
| [`SECURITY_AND_AUDIT.md`](SECURITY_AND_AUDIT.md) | Tenancy, auth, RBAC, fraude | Actualizado | 2026-12-02 |
| [`TESTING.md`](TESTING.md) | Estrategia Go | Actualizado | 2026-12-02 |
| [`ENVIRONMENTS.md`](ENVIRONMENTS.md) | Local, staging, producción, observabilidad | Actualizado | 2026-12-02 |
| [`RUNBOOK.md`](RUNBOOK.md) | Operación e incidentes | Actualizado | 2026-12-02 |
| [`UI_UX_DESIGN.md`](UI_UX_DESIGN.md) | Design system y vistas | Actualizado | 2026-12-02 |
| [`BUSINESS_CATEGORIES.md`](BUSINESS_CATEGORIES.md) | Tipos de ítem | Actualizado | 2026-12-02 |
| [`COMMISSION_MODEL.md`](COMMISSION_MODEL.md) | Comisiones en cascada | Actualizado | 2026-12-02 |
| [`DATA_CLASSIFICATION.md`](DATA_CLASSIFICATION.md) | PII, retención, cifrado | Actualizado | 2026-12-02 |
| [`ERROR_CATALOG.md`](ERROR_CATALOG.md) | Códigos de error | Actualizado | 2026-12-02 |
| [`GLOSSARY.md`](GLOSSARY.md) | Términos de dominio | Actualizado | 2026-12-02 |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Flujo de contribución | Actualizado | 2026-12-02 |
| [`PLATAFORMA_COMPLETA.md`](PLATAFORMA_COMPLETA.md) | Visión de producto y ecosistema | Actualizado | 2026-12-02 |
| [`FLUJO_COMPLETO.md`](FLUJO_COMPLETO.md) | Diagramas de flujo | Actualizado | 2026-12-02 |
| [`FLUJOS_SISTEMA.md`](FLUJOS_SISTEMA.md) | Flujos operativos por dominio | Actualizado | 2026-12-02 |
| [`BLE_PROTOCOL.md`](BLE_PROTOCOL.md) | Protocolo BLE | Diseño | 2026-12-02 |
| [`SYNC_PROTOCOL.md`](SYNC_PROTOCOL.md) | Store & Forward | Diseño | 2026-12-02 |
| [`adr/`](adr/) | Decisiones de arquitectura (0001–0011) | Actualizado | 2026-12-02 |

**Leyenda:**

| Estado | Significado |
|---|---|
| **Actualizado** | Refleja el plan vigente |
| **Diseño** | Describe funcionalidad planificada |
| **Obsoleto** | Pendiente de reescritura; no confiar |

---

## 2. Fuentes de Verdad

| Tema | Fuente |
|---|---|
| Contratos de API | `apps/backend/api/openapi.yaml` |
| Esquema de datos | `apps/backend/migrations/` |
| Ledger y contabilidad | `docs/ACCOUNTING_MODEL.md` |
| Arquitectura | `docs/ARCHITECTURE.md` |
| Plan y etapas | `docs/ROADMAP.md` |
| Backlog | `docs/IMPLEMENTATION_PLAN.md` |
| Observabilidad | `docs/ENVIRONMENTS.md`, `docs/RUNBOOK.md` |
| Decisiones | `docs/adr/` |
| Puertos y servicios | `docker-compose.yml` (vigente); `docker-compose.observability.yml` (Etapa 1) |
| CI/CD | `.github/workflows/ci.yml` |

**Regla:** si cambias un contrato, enum, evento o tabla, actualizas el documento correspondiente en el mismo PR.

---

## 3. Ruta de Lectura Recomendada

### Para un desarrollador nuevo

1. [`../README.md`](../README.md) — qué es NEXORED.
2. [`../AGENTS.md`](../AGENTS.md) — reglas y stack.
3. [`HANDOFF.md`](HANDOFF.md) — estado operativo y siguiente tarea.
4. [`PROJECT_STATE.md`](PROJECT_STATE.md) — estado real.
5. [`ARCHITECTURE.md`](ARCHITECTURE.md) — cómo encajan los dominios.
6. [`ACCOUNTING_MODEL.md`](ACCOUNTING_MODEL.md) — el corazón financiero.
7. [`DATABASE.md`](DATABASE.md) — modelo de datos.
8. [`API_SPEC.md`](API_SPEC.md) — contratos.
9. [`CONTRIBUTING.md`](CONTRIBUTING.md) — cómo trabajar.

### Para operaciones

1. [`ENVIRONMENTS.md`](ENVIRONMENTS.md)
2. [`RUNBOOK.md`](RUNBOOK.md)
3. [`SECURITY_AND_AUDIT.md`](SECURITY_AND_AUDIT.md)

### Para producto

1. [`ROADMAP.md`](ROADMAP.md)
2. [`USER_STORIES.md`](USER_STORIES.md)
3. [`PLATAFORMA_COMPLETA.md`](PLATAFORMA_COMPLETA.md)
4. [`BUSINESS_CATEGORIES.md`](BUSINESS_CATEGORIES.md)
5. [`UI_UX_DESIGN.md`](UI_UX_DESIGN.md)

---

## 4. Convenciones de Documentación

- Idioma: español.
- Fechas: `YYYY-MM-DD`.
- Estados de documento: `Actualizado`, `Diseño`, `Obsoleto`.
- No afirmes que algo está implementado sin una ruta de código que lo respalde.
- Los diagramas ASCII deben caber en 100 columnas.
- Los enlaces internos son relativos.
- No uses emojis como iconos de interfaz en documentos de diseño.
- No uses "wallet", "recarga", "payout" ni "saldo retirable": el vocabulario correcto está en [`ACCOUNTING_MODEL.md`](ACCOUNTING_MODEL.md).

---

## 5. Documentos Pendientes

| Documento | Prioridad | Etapa |
|---|---|---|
| `apps/backend/api/openapi.yaml` | Alta | 0 |
| `docs/adr/0012-rls-tenant-context.md` | Alta | 1 |
| `docs/adr/0013-idempotency-outbox.md` | Alta | 1 |
| `docs/OBSERVABILITY.md` (runbook detallado) | Media | 1 |
| `docs/adr/0014-sync-conflict-resolution.md` | Media | 5 |
| `docs/adr/0015-ussd-fallback.md` | Baja | 6 |

---

**Última actualización**: 2026-12-03
**Versión**: 3.1.0
**Owner**: Principal Engineer — NEXORED
