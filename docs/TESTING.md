# NEXORED — Estrategia de Pruebas

> Pirámide, herramientas, casos obligatorios y criterios de aceptación para el backend Go y los clientes.
>
> **Estado:** estrategia objetivo. El backend Go no está implementado; el NestJS legado tiene 5 specs unitarios y 1 e2e, insuficientes y no representativos.

---

## 1. Principios

1. **Test que falla primero:** toda funcionalidad nueva nace con un test rojo.
2. **Crítico primero:** ledger, tenancy y state machines antes que UI.
3. **Rápido por defecto:** unitarios sin DB; integración con contenedores efímeros.
4. **Determinista:** sin `sleep`, sin red externa, sin reloj real (usar `Clock` inyectable).
5. **Legible:** el nombre del test describe el comportamiento, no la implementación.
6. **Sin tests frágiles:** nada de asserts sobre logs completos o timestamps absolutos.

---

## 2. Pirámide

| Nivel | Cantidad | Velocidad | Alcance |
|---|---|---|---|
| Unit | Muchos | < 1 s | Servicios, validadores, state machines, cálculos |
| Integración | Medio | < 15 s | Módulo + PostgreSQL/Redis reales |
| E2E HTTP | Pocos | < 60 s | Flujo completo por API |
| Contrato | Medio | < 5 s | OpenAPI vs handlers |
| Carga | Pocos | < 15 min | k6 sobre staging |
| Mobile widget | Medio | < 5 s | Pantallas y providers |
| Mobile integración | Pocos | < 60 s | Offline → online |
| PWA E2E | Pocos | < 60 s | Playwright |

---

## 3. Herramientas

| Área | Herramienta |
|---|---|
| Unit / integración Go | `testing` + `testify` |
| Mocks | `mockery` o interfaces fake escritas a mano |
| DB efímera | `testcontainers-go` (PostGIS + Redis) |
| HTTP | `net/http/httptest` + Gin |
| Contratos | `oapi-codegen` + validación de esquema |
| Carga | `k6` |
| Race detector | `go test -race` |
| Cobertura | `go test -coverprofile` + `go tool cover` |
| Flutter | `flutter test`, `integration_test`, `mocktail` |
| PWA | Playwright |
| Accesibilidad | axe-core (PWA) |

---

## 4. Backend — Unit

### 4.1 Reglas

- Sin DB, sin Redis, sin red.
- Table-driven tests para cálculos y state machines.
- `Clock` y `IDGenerator` inyectados.
- Errores comparados con `errors.Is` y `code`.

### 4.2 Objetivos de cobertura

| Área | Objetivo |
|---|---|
| `internal/ledger` | ≥ 95 % |
| `internal/payments` | ≥ 95 % |
| `internal/commissions` | ≥ 95 % |
| `internal/orders` (state machine) | ≥ 95 % |
| `internal/tenancy` (guards) | ≥ 90 % |
| `internal/auth` | ≥ 90 % |
| `internal/sync` | ≥ 90 % |
| `internal/transport` | ≥ 85 % |
| Global | ≥ 70 % (meta inicial) |

### 4.3 Casos obligatorios — Ledger

- `Σ débitos = Σ créditos` por transacción.
- Entry con `amount <= 0` es rechazado.
- `UPDATE`/`DELETE` de entry falla.
- Reverso crea transacción nueva y marca la original `reversed`.
- Reintento con misma `idempotency_key` devuelve la misma respuesta.
- Reintento con body distinto devuelve `409`.
- Monedas distintas no se mezclan.
- Período cerrado rechaza movimientos.
- Pago sin evidencia es rechazado.
- Confirmación sin emisor es rechazada.
- Cascada de 3 niveles suma exacto.
- Concurrencia: 100 pagos simultáneos no descuadran.

### 4.4 Casos obligatorios — Órdenes

- Cada transición válida actualiza estado y crea `order_event`.
- Cada transición inválida devuelve `409`.
- Rol incorrecto devuelve `403`.
- `pickup`/`delivery` condicionan transiciones.
- Scan duplicado es idempotente o `409` según diseño.
- Expiración TTL escribe evento válido.

### 4.5 Casos obligatorios — Tenancy

- Sin token ⇒ `401`.
- Usuario sin membresía ⇒ `404` (no filtrar existencia).
- `business_id` en body/query no autoriza.
- Rol insuficiente ⇒ `403`.
- Cross-tenant en lectura y escritura ⇒ bloqueado.
- RLS activo: sesión sin `SET LOCAL` no ve filas.

### 4.6 Casos obligatorios — Comisiones

- `fixed`, `percentage`, `tiered`, `hybrid`.
- Una fila por beneficiario y nivel.
- `Σ net_retained = comisión total`.
- Un nivel no puede retener más que su comisión.
- Sin beneficiarios duplicados.
- Transbordo conserva referencia al viaje original.

### 4.7 Casos obligatorios — Sync

- `client_sync_id` duplicado no aplica dos veces.
- `trip_id` del payload no autoriza; se deriva del token.
- Evento fuera de scope ⇒ `403`.
- Conflicto financiero: servidor gana.
- Conflicto de chat: LWW.
- Lote parcialmente válido: aceptados + rechazados.
- Cursor monotónico y sin huecos.

---

## 5. Backend — Integración

### 5.1 Infraestructura

- `testcontainers-go` con `postgis/postgis:16-3.4-alpine` y `redis:7-alpine`.
- Migraciones aplicadas antes de la suite.
- Seed idempotente por suite.
- Limpieza por transacción o truncado controlado.

### 5.2 Casos

| # | Caso | Assert |
|---|---|---|
| 1 | Venta → asiento → estado de cuenta | Saldos correctos |
| 2 | Pago externo → confirmación | Ledger balanceado |
| 3 | Reverso | Original intacto, nuevo asiento |
| 4 | Idempotencia | Sin duplicados |
| 5 | Período cerrado | Rechazo |
| 6 | RLS | Aislamiento cross-tenant |
| 7 | Concurrencia de abordaje | Capacidad no negativa |
| 8 | Cascada de comisiones | Suma exacta |
| 9 | Outbox | Evento publicado una vez |
| 10 | Job TTL | Orden expira y libera stock |

---

## 6. Backend — E2E HTTP

### 6.1 Herramientas

- `httptest.NewServer` con el router real.
- DB y Redis de testcontainers.
- Token de prueba firmado por el mismo verificador.
- Seed mínimo.

### 6.2 Flujos críticos

| # | Flujo | Assert |
|---|---|---|
| 1 | Login → refresh → logout | Tokens válidos/revocados |
| 2 | Reuso de refresh | Familia revocada |
| 3 | Orden PICKUP | `reserved → at_counter → paid → completed` |
| 4 | Orden DELIVERY | `reserved → paid → in_transit → completed` |
| 5 | Doble QR | Scan #1 y #2; inválido ⇒ `409` |
| 6 | Pago externo | `recorded → confirmed`; ledger |
| 7 | Disputa | Bloqueo y resolución |
| 8 | Aislamiento multi-tenant | A no ve B |
| 9 | Rol insuficiente | `403` |
| 10 | Sync batch | Dedup y rechazos |
| 11 | Reporte de transparencia | Números coinciden |
| 12 | Export CSV | Formato y moneda |

---

## 7. Contratos

- `openapi.yaml` validado con `spectral` o `vacuum`.
- `oapi-codegen` genera tipos; el build falla si el handler no cumple.
- Test que compara rutas registradas en Gin contra el contrato.
- Test de ejemplos de request/response contra esquemas.
- Versionado: cambio incompatible ⇒ `/v2`, nunca romper `/v1`.

---

## 8. Carga y Resiliencia

| Prueba | Herramienta | Objetivo |
|---|---|---|
| Login/refresh | k6 | p95 < 200 ms, 0 errores |
| Listado de órdenes | k6 | p95 < 300 ms |
| Creación de orden | k6 | p95 < 400 ms, sin sobreventa |
| Pago externo | k6 | idempotencia bajo concurrencia |
| Sync batch | k6 | 1.000 eventos, sin duplicados |
| Caos offline | script | reconexión y reconciliación |
| DB caída | toxiproxy | degradación controlada |

**SLOs:** p95 API < 300 ms, error rate < 1 %, disponibilidad 99.5 % mensual.

---

## 9. Mobile (Flutter)

### 9.1 Widget tests

- Login y OTP (validación, error, loading).
- Scanner (permiso denegado, código manual).
- Órdenes (lista, detalle, timeline).
- Estado de cuenta (saldos, movimientos, filtros por moneda).
- Chat (envío, error, vacío).
- Manifiesto y abordaje.

### 9.2 Drift

- DAOs con base in-memory.
- Migraciones de esquema local.
- `sync_outbox`: encolar, reintentar, marcar synced.
- Conflicto y rollback local.

### 9.3 Integración

- `integration_test` o Patrol.
- Escenario: vender offline → recuperar red → sync → estado remoto.
- Escenario: abordar offline → sync → no duplicar comisión.
- Escenario: QR offline válido/expirado.

---

## 10. PWA y Admin

### 10.1 Playwright

| Flujo | Assert |
|---|---|
| Ticket público | QR visible, estado correcto |
| Ticket expirado | Sello y CTA |
| Historial OTP | Código válido/incorrecto/expirado |
| Landing de gestor | Ítems y formulario de cita |
| Estado de cuenta | Saldo y movimientos por moneda |
| Pago externo | Evidencia y confirmación |
| Admin disputa | Resolución y auditoría |
| Instalación PWA | Manifest y service worker |

### 10.2 Lighthouse

- PWA ≥ 90.
- Performance ≥ 80 en 4G simulada.
- Accesibilidad ≥ 90.

---

## 11. Observabilidad en Tests

- Todo test de integración verifica que se emite un span (no vacío).
- Los logs de test no contienen PII.
- Métricas clave expuestas en `/metrics`:
  - `http_requests_total`
  - `http_request_duration_seconds`
  - `ledger_transactions_total`
  - `ledger_imbalance_total` (debe ser 0)
  - `asynq_queue_latency_seconds`
- Test de alerta: `vmalert` dispara con métrica simulada.

---

## 12. Comandos

```bash
# Backend
cd apps/backend
go build ./...
go test ./... -race -count=1
go test ./... -coverprofile=coverage.out
go tool cover -func=coverage.out
golangci-lint run

# Integración (testcontainers)
go test ./test/integration/... -tags=integration -count=1

# Contratos
make openapi-lint
make openapi-generate

# Carga
k6 run test/load/login.js
k6 run test/load/orders.js

# Mobile
cd apps/mobile-app
flutter test
flutter test integration_test/
flutter analyze

# PWA / Admin
pnpm --filter @nexored/pwa-client test
pnpm --filter @nexored/admin-panel test
pnpm --filter @nexored/pwa-client exec playwright test
```

---

## 13. CI

Pipeline objetivo (`.github/workflows/ci.yml`):

1. `lint` → `golangci-lint` + `go vet` + `spectral`.
2. `test-unit` → `go test ./... -race` + cobertura.
3. `test-integration` → PostGIS + Redis + migraciones + `-tags=integration`.
4. `test-contract` → OpenAPI + rutas.
5. `build` → `go build` + Docker.
6. `security` → `govulncheck` + Trivy.
7. `e2e` → suite HTTP.
8. `load` (solo nightly o pre-release).

**Reglas:**

- Un PR no mergea con tests rojos.
- Cobertura de módulos críticos no baja.
- `-race` obligatorio en unit e integración.
- Sin `t.Skip` sin issue asociado.

---

## 14. Datos de Prueba

- Seed idempotente: 2 negocios, 4 usuarios (uno por rol), 3 ítems (uno por tipo), 1 orden por estado.
- Ledger: cuentas para proveedor, gestor y plataforma en CUP y USD.
- Montos límite: `0`, `1`, `9_223_372_036_854_775_807` (validar rechazo de overflow).
- Nunca datos reales de producción.
- Tests E2E crean y limpian sus propios datos.

---

## 15. Regla de PR

- [ ] Test que falla antes del cambio.
- [ ] Test pasa después del cambio.
- [ ] Sin tests skipped sin justificación.
- [ ] Sin `fmt.Println` ni `log.Print` en tests.
- [ ] Sin `time.Sleep` para sincronizar.
- [ ] Si no se puede automatizar, el PR incluye plan manual y justificación.
- [ ] Cobertura de módulos críticos mantenida o mejorada.

---

## 16. Métricas

| Métrica | Objetivo |
|---|---|
| Cobertura ledger/payments/commissions | ≥ 95 % |
| Cobertura backend global | ≥ 70 % |
| Tests E2E verdes | 100 % |
| Tiempo suite unitaria | < 60 s |
| Tiempo suite integración | < 5 min |
| Flaky tests | < 1 % |
| Descuadre de ledger en tests | 0 |

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: QA Lead — NEXORED
