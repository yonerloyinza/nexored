# PROJECT_STATE.md — Estado persistente del proyecto NEXORED

> Documento de contexto compartido. Léelo al inicio de cualquier sesión antes de proponer o implementar cambios.
> Complementa a `AGENTS.md` (reglas de trabajo) y `docs/ROADMAP.md` (plan por etapas).
> Última actualización: 2026-12-03.
>
> **Continuación rápida:** [`HANDOFF.md`](HANDOFF.md) contiene el estado operativo, la siguiente tarea y las decisiones pendientes en formato compacto.

---

## 1. Objetivo

Construir **NEXORED**, una plataforma SaaS B2B2C multi-tenant **completa y lista para producción** (no un MVP), que incluye:

- Backend Go (API + realtime + jobs + ledger informativo)
- PWA para pasajeros
- Panel de administración
- App móvil Flutter (conductor / agente / pasajero / mensajero)
- Documentación técnica y contratos OpenAPI
- Observabilidad con VictoriaMetrics
- CI/CD y despliegue en VPS

El sistema opera bajo un **modelo cerrado sin catálogo público**: el cliente final solo entra por la Landing de un gestor, nunca ve la identidad real del proveedor, y la reventa tiene **máximo 2 niveles**.

**NEXORED no procesa ni custodia dinero.** Los pagos ocurren fuera de la plataforma; el sistema mantiene un libro informativo de saldos, descuentos y pagos para transparencia y conciliación.

---

## 2. Stack tecnológico vigente

| Capa | Tecnología |
|---|---|
| Backend | **Go** (Gin + GORM + SQL explícito) |
| Contratos | OpenAPI 3.1 + `oapi-codegen` |
| Auth | **InsForge Auth** + fallback local argon2id (solo desarrollo) |
| Jobs | **Asynq** (Redis) |
| Realtime | **Gorilla WebSocket** |
| Base de datos | PostgreSQL 16 + PostGIS |
| Cache / locks | Redis 7 |
| Storage | RustFS (S3-compatible; 9000/9001 interno, 9002/9003 host) |
| Observabilidad | **VictoriaMetrics + VictoriaLogs + VictoriaTraces + vmagent/vlagent/vtagent + vmalert + vmauth** |
| Móvil | Flutter (Dart) + Riverpod + Drift (SQLite offline-first) |
| PWA | Next.js 14 + Tailwind + Service Worker |
| Admin | Next.js 14 |
| PDF | Generación server-side en Go |
| Deploy | Docker + Traefik |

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

## 3. Decisiones clave (vigentes)

1. **Backend en Go** (Gin + GORM), no NestJS. NestJS queda congelado como referencia.
2. **InsForge Auth es el único proveedor de identidad.** Ory Kratos descartado (ADR 0001).
3. **Contabilidad informativa de doble entrada, append-only.** Sin custodia, sin pasarelas, sin prepago (ADR 0006 y 0010).
4. **Pagos fuera de la plataforma.** Solo registro, evidencia, doble confirmación y conciliación.
5. **Observabilidad con VictoriaMetrics**, no Prometheus + Grafana + Loki + Tempo (ADR 0007).
6. **Contratos primero:** OpenAPI 3.1 es la fuente de verdad de la API (ADR 0011).
7. **Offline-first:** QR firmado Ed25519, sync por lotes, servidor autoritativo (ADR 0009).
8. **Pasajeros sin teléfono:** QR físico, código numérico de 4-6 dígitos, SMS fallback, check-in manual.
9. **Multi-moneda real:** CUP, MLC, USD, EUR; cuentas separadas; sin conversión automática.
10. **Zona horaria** `America/Havana`; timestamps en UTC en base de datos.
11. **Despliegue en VPS** con Traefik; builds Docker en el VPS, builds móviles locales.

### Modelo de negocio (resumen)

- SaaS B2B2C cerrado, sin catálogo público.
- Identidad del proveedor oculta al cliente final.
- Máximo 2 niveles de reventa (`gestor_proveedor_acceso_id` NULL = Nivel 1; != NULL = Nivel 2, no re-compartible).
- Comisión SaaS = `comision_gestor_base * 0.30`; el proveedor liquida `C_gestor * 1.30` por unidad cerrada con PIN.
- Multi-usuario proveedor: `admin_negocio` (`owner`), `chofer` (`driver`), `despachador` (`dispatcher`).
- Control sin prepago: doble PIN, freno por deuda (`paused_debt`), liquidación con doble confirmación.
- Transporte: viajes, bookings, red de agentes N:M, cascada de comisiones, BLE, sync offline, transbordo atómico, ratings 360°.

---

## 4. Estado real del repositorio

### Lo que existe

| Componente | Estado real |
|---|---|
| `apps/backend/` | **Scaffold Go** (Etapa 0): `go.mod`, `cmd/api`, `cmd/worker`, `internal/platform`, `api/`, `migrations/`, `test/`, Makefile y Dockerfile. Sin lógica de negocio todavía. |
| `legacy/nestjs-backend/` | **NestJS legado congelado**: 23 módulos, ~130 rutas, 11.319 líneas, Prisma 1.196 líneas. No recibe features. |
| Tests NestJS | 5 specs unitarios + 1 e2e; cobertura insuficiente |
| Tests Go | Sin tests todavía; el scaffold compila y pasa `go vet`/`golangci-lint` |
| PWA | Next.js con páginas base (ticket, tracking, chat, rating) |
| Admin | Next.js con páginas funcionales parciales |
| Mobile | Flutter con pantallas base y `flutter analyze` limpio |
| Docs | Aprobadas el 2026-12-03; incluyen `USER_STORIES.md` con 265 historias |
| Código Go | Scaffold creado; sin endpoints de negocio ni ledger |
| Ledger informativo | **No existe**; se implementa en Etapa 2 |
| Observabilidad | **No existe**; se define en el plan y ADR 0007 |

### Lo que NO se debe asumir

- `docs/IMPLEMENTATION_PLAN.md` anterior decía "backend 95 %": era falso. El NestJS es funcional parcialmente, no producción.
- `ARCHITECTURE.md` anterior decía "transporte solo esquema": también era falso. El código tiene módulos de transporte, pero con stubs y bugs.
- El ledger del NestJS no es contabilidad formal: son wallets con saldos mutables y semántica inconsistente.

### Deuda del NestJS que no se porta

1. Cascada de comisiones stub (`commissions.service.ts`).
2. `sync` confía en `tripId`/`soldByUserId` del cliente.
3. `holdAmount` mueve `balance` y `held_balance` a la vez.
4. Idempotencia con `Date.now()` en settlements.
5. Montos en `Int` (32 bits).
6. `OperatorSubscription.prepaid_balance` contradice "sin prepago".
7. Extensión multi-tenant ignorada; contexto singleton.
8. Refresh token con el mismo secreto que el access token.
9. CORS `*` y namespace WebSocket literal.
10. Sin RLS ni `get_subordinate_agents()` migradas.

---

## 5. Progreso por etapas

| Etapa | Alcance | Estado |
|---|---|---|
| 0 | Reset documental, contratos, ADRs | 🟡 T0.1 implementada y verificada; falta validación humana, T0.2 OpenAPI, T0.3 roles y T0.4 contabilidad |
| 1 | Fundación Go + auth + tenancy + VictoriaMetrics | 🔲 Pendiente |
| 2 | Trust layer: ledger informativo | 🔲 Pendiente |
| 3 | Vertical comercio | 🔲 Pendiente |
| 4 | Vertical transporte | 🔲 Pendiente |
| 5 | Campo, offline y caja | 🔲 Pendiente |
| 6 | Admin, reportes y growth | 🔲 Pendiente |
| 7 | Hardening y lanzamiento | 🔲 Pendiente |

### Completado en esta sesión

> T0.1 está implementado y verificado, pero **no cerrado** hasta la validación humana.

- `AGENTS.md` v3.0.0: Go, ledger informativo, VictoriaMetrics, Cuba, deuda del NestJS.
- `docs/ROADMAP.md` v6.0.0: etapas 0–7 con criterios de salida.
- `docs/PROJECT_STATE.md` v3.0.0: estado real sin contradicciones.
- `docs/ARCHITECTURE.md` v3.0.0: monolito modular Go + observabilidad.
- `docs/ACCOUNTING_MODEL.md` v1.0.0: modelo contable informativo.
- `docs/API_SPEC.md` v3.0.0: contratos por dominio.
- `docs/DATABASE.md` v3.0.0: esquema objetivo con ledger.
- `docs/TESTING.md` v3.0.0: estrategia Go.
- `docs/IMPLEMENTATION_PLAN.md` v2.0.0: backlog atómico.
- `docs/USER_STORIES.md` v1.0.0: 265 historias, 24 épicas.
- `README.md` v3.0.0: stack y estado actualizados.
- ADRs 0005–0011.
- Legado NestJS movido a `legacy/nestjs-backend/`.
- Scaffold Go creado en `apps/backend/` con health checks, Makefile y Dockerfile.
- Compose, CI, deploy y workspace de pnpm actualizados a las nuevas rutas.
- Verificación: `go build`, `go vet`, `go test`, `golangci-lint`, Docker build/run y build del legado.

---

## 6. Próximos pasos

1. **Validación humana de T0.1** (scaffold Go + reubicación del legado).
2. **T0.2:** crear `apps/backend/api/openapi.yaml` v1, validar con Spectral y generar tipos con `oapi-codegen`.
3. **T0.3:** validar la matriz de roles y scopes.
4. **T0.4:** aprobar las 8 decisiones de `docs/ACCOUNTING_MODEL.md` §12.
5. **Etapa 1:** plataforma, auth, tenancy, idempotencia, outbox y VictoriaMetrics.
6. **Etapa 2:** ledger informativo con invariantes y tests de concurrencia.

**Regla:** no se escribe código de producción hasta que el humano apruebe el plan y el modelo contable.

### Entorno local

| Recurso | Estado |
|---|---|
| Go | 1.25.4 en `/usr/local/go/bin/go`; no está en `PATH` |
| golangci-lint | No instalado globalmente; se usó un binario temporal |
| Puerto 8080 | Ocupado; usar `PORT=18080` para pruebas locales |
| Docker | Disponible |
| pnpm | 9.0.0 |

### Estado de Git

- Tres commits creados y pusheados a `origin/main`.
- `.env` y `legacy/nestjs-backend/dist` ya no se trackean; las copias locales siguen en disco e ignoradas.
- Quedan cambios preexistentes sin commit en PWA, admin, `docker-compose.prod.yml` y el servicio InsForge del legado.
- No ejecutar limpiezas globales (`git reset --hard`, `git checkout .`).

---

## 7. Archivos de referencia

- `docs/HANDOFF.md` — continuación compacta para agentes.
- `AGENTS.md` — reglas de colaboración, stack y decisiones.
- `docs/ROADMAP.md` — etapas 0–7 y criterios de salida.
- `docs/IMPLEMENTATION_PLAN.md` — backlog atómico.
- `docs/USER_STORIES.md` — catálogo de 265 historias de usuario.
- `docs/ARCHITECTURE.md` — arquitectura Go y observabilidad.
- `docs/ACCOUNTING_MODEL.md` — ledger informativo, reglas e invariantes.
- `docs/API_SPEC.md` — contratos REST y WebSocket.
- `docs/DATABASE.md` — esquema objetivo.
- `docs/TESTING.md` — estrategia de pruebas.
- `docs/adr/` — decisiones de arquitectura.
- `docs/SECURITY_AND_AUDIT.md` — seguridad y auditoría.
- `docs/ENVIRONMENTS.md`, `docs/RUNBOOK.md` — operación y observabilidad.
- `docs/PLATAFORMA_COMPLETA.md`, `docs/FLUJO_COMPLETO.md` — visión y flujos.
- `docs/GLOSSARY.md` — glosario.
- `README.md` — visión y stack.

> Las referencias a NestJS/Prisma que queden en documentos históricos son intencionales: describen el legado o documentan por qué se abandona. La fuente de verdad del backend nuevo es este documento y el código Go.
