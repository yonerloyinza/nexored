# HANDOFF — NEXORED

> Documento de continuación para agentes. Última actualización: **2026-12-03**.
>
> **Orden de lectura:** `AGENTS.md` → este archivo → `docs/PROJECT_STATE.md` → `docs/IMPLEMENTATION_PLAN.md`.
>
> **Ahorro de contexto:** no es necesario releer toda la documentación. Este archivo basta para retomar; abre solo el documento específico de la tarea en curso.

---

## 1. Estado en una línea

Documentación aprobada. **Etapa 0 / T0.1** (scaffold Go + reubicación del legado NestJS) implementada y verificada, **pendiente de validación humana**. Siguiente tarea: **T0.2 — OpenAPI v1**.

---

## 2. Hecho

- Documentación reescrita para Go + ledger informativo + VictoriaMetrics (etapas 0–7).
- `docs/USER_STORIES.md`: **265 historias**, 24 épicas, prioridades Must 151 / Should 101 / Could 13.
- NestJS movido a `legacy/nestjs-backend/` y congelado como referencia.
- Scaffold Go en `apps/backend/`:
  - `go.mod` (Go 1.25), `cmd/api`, `cmd/worker`, `internal/platform`
  - `api/`, `migrations/`, `test/`, `Makefile`, `Dockerfile`, `.golangci.yml`
  - API mínima con `/health/live` y `/health/ready`, logs JSON y graceful shutdown.
- Referencias actualizadas: `docker-compose*.yml`, `.github/workflows/ci.yml`, `deploy/deploy.sh`, `script/health_check.py`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`.
- Verificado: `go build`, `go vet`, `go test`, `golangci-lint`, Docker build/run, build del legado, `docker compose config`.
- **Tres commits locales; push a `origin/main` completado.**

---

## 3. Siguiente tarea: T0.2 — OpenAPI v1

Crear `apps/backend/api/openapi.yaml` con:

1. Recursos y rutas de `docs/API_SPEC.md`.
2. Esquema de error estable (`code`, `message`, `details`, `trace_id`).
3. Paginación por cursor.
4. Auth Bearer/JWT e idempotencia (`Idempotency-Key`).
5. Enums canónicos en inglés (`owner`, `cashier`, `agent`, `courier`, `driver`, `dispatcher`, `platform`; `pickup_pin`, `closing_pin`; `paused_debt`).
6. Configuración `apps/backend/api/oapi-codegen.yaml`.
7. `make openapi-lint` y `make openapi-generate` verdes.

**Criterio de salida:** Spectral sin errores y tipos generados sin conflictos.

---

## 4. Pendientes de decisión humana

| Tema | Dónde | Cuándo |
|---|---|---|
| Validar T0.1 | Este handoff | Antes de T0.2 |
| Aprobar 8 decisiones contables | `docs/ACCOUNTING_MODEL.md` §12 | Antes de Etapa 2 |
| Validar matriz de roles/scopes | `docs/SECURITY_AND_AUDIT.md` | T0.3 |
| Aprobar modelo contable | `docs/ACCOUNTING_MODEL.md` | T0.4 |

---

## 5. Entorno local (importante)

| Recurso | Estado |
|---|---|
| Go | **1.25.4** en `/usr/local/go/bin/go`; **no está en `PATH`** |
| golangci-lint | **No instalado globalmente**; se usó un binario temporal en `/tmp/opencode/bin` |
| Puerto 8080 | **Ocupado** por otro proceso; usar `PORT=18080` o `18081` |
| Docker | Disponible |
| pnpm | 9.0.0 |
| Legado | `pnpm --filter @nexored/backend build` funciona |

Comandos de verificación:

```bash
cd apps/backend
export PATH="/usr/local/go/bin:$PATH"
gofmt -l .
go build ./...
go vet ./...
go test ./...
golangci-lint run ./...
```

---

## 6. Reglas para el siguiente agente

1. **No hacer commit ni push** sin validación humana explícita.
2. Implementar **una tarea atómica a la vez**; no avanzar sin visto bueno.
3. **No tocar** los cambios preexistentes sin relación: `apps/pwa-client/Dockerfile`, `apps/pwa-client/src/app/t/[qrToken]/page.tsx`, `apps/backend/...` del legado, etc.
4. No reintroducir patrones del NestJS: wallets, `Int`, idempotencia con `Date.now()`, cascada stub, `prepaid_balance`, RLS ausente.
5. No usar Prometheus + Loki + Tempo; el stack es **VictoriaMetrics**.
6. Documentación en español; código, esquema y enums en inglés.
7. Dinero en `BIGINT` de unidad menor; sin `float`; sin conversión de moneda.
8. La plataforma **no custodia ni mueve dinero**; solo registra y concilia.

---

## 7. Archivos clave

| Tema | Archivo |
|---|---|
| Reglas y stack | `AGENTS.md` |
| Estado persistente | `docs/PROJECT_STATE.md` |
| Etapas y criterios | `docs/ROADMAP.md` |
| Backlog atómico | `docs/IMPLEMENTATION_PLAN.md` |
| Contratos REST/WS | `docs/API_SPEC.md` |
| Esquema de datos | `docs/DATABASE.md` |
| Ledger informativo | `docs/ACCOUNTING_MODEL.md` |
| Historias de usuario | `docs/USER_STORIES.md` |
| Código Go | `apps/backend/` |
| Legado congelado | `legacy/nestjs-backend/` |

---

## 8. Estado de Git

- Rama: `main`.
- Commits:
  - `refactor: move legacy NestJS backend to legacy/nestjs-backend`
  - `feat(backend): bootstrap Go backend and align docs for Stage 0`
  - `chore: stop tracking env files and legacy build artifacts`
- **Push a `origin/main` completado.**
- `.env` y `legacy/nestjs-backend/dist` ya no se trackean; las copias locales siguen en disco e ignoradas.
- Quedan cambios preexistentes sin commit en PWA, admin, `docker-compose.prod.yml` y el servicio InsForge del legado.
- No ejecutar `git reset --hard`, `git checkout .` ni limpiezas globales.

---

## 9. Prompt sugerido para el siguiente agente

```text
Lee AGENTS.md y docs/HANDOFF.md. Retoma NEXORED en la Etapa 0.
T0.1 está implementado pero pendiente de validación humana.
Si el humano confirma, marca T0.1 como completada y ejecuta T0.2:
crear apps/backend/api/openapi.yaml, validarlo con Spectral y generar
tipos con oapi-codegen. Trabaja una tarea atómica a la vez y no hagas
commit sin aprobación.
```
