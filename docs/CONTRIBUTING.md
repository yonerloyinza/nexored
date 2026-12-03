# NEXORED — Guía de Contribución

> Flujo de trabajo, estándares y checklist de PR para el backend Go y los clientes.

---

## 1. Antes de Empezar

1. Lee [`../AGENTS.md`](../AGENTS.md).
2. Lee [`README.md`](README.md) y el documento del área que vas a tocar.
3. Verifica el estado real del código; no confíes solo en la documentación.
4. Si la tarea cambia un contrato (API, enum, tabla, evento), actualiza el doc y `openapi.yaml` en el mismo PR.

---

## 2. Requisitos

| Herramienta | Versión |
|---|---|
| Go | ≥ 1.23 |
| golangci-lint | ≥ 1.61 |
| Docker | 24+ |
| Node.js | ≥ 20 |
| pnpm | 9 |
| Flutter | 3.19+ (solo mobile) |
| k6 | Solo pruebas de carga |

---

## 3. Ramas

| Tipo | Patrón | Ejemplo |
|---|---|---|
| Feature | `feat/{scope}-{desc}` | `feat/orders-dual-qr` |
| Fix | `fix/{scope}-{issue}` | `fix/ledger-double-entry` |
| Docs | `docs/{scope}-{desc}` | `docs/api-refresh` |
| Chore | `chore/{scope}-{desc}` | `chore/ci-postgis` |

- `main` = producción, protegida.
- `develop` = integración.
- Releases: `v{major}.{minor}.{patch}`.

---

## 4. Commits

Conventional Commits:

```
<type>(<scope>): <subject>

<body>

<footer>
```

| Tipo | Uso |
|---|---|
| `feat` | Nueva funcionalidad |
| `fix` | Corrección |
| `docs` | Documentación |
| `test` | Tests |
| `refactor` | Refactor sin cambio funcional |
| `perf` | Rendimiento |
| `chore` | Mantenimiento |
| `build` | Build/deps |
| `ci` | CI/CD |

Ejemplos:

```
feat(orders): add dual-qr delivery flow
fix(ledger): prevent double hold on payment confirmation
docs(api): correct refresh token header
test(commissions): cover three-level cascade
```

**Reglas:**

- Subject en imperativo, ≤ 72 chars.
- Un commit = un cambio lógico.
- No commitees `.env`, secretos ni `node_modules`.

---

## 5. Flujo de Desarrollo

1. Crear rama desde `develop`.
2. Escribir test que falle.
3. Implementar el mínimo para pasarlo.
4. Ejecutar:
   ```bash
   cd apps/backend
   go build ./...
   go test ./... -race -count=1
   golangci-lint run
   make openapi-lint
   ```
5. Actualizar documentación.
6. Abrir PR con la plantilla.
7. Revisión de al menos 1 persona.
8. Squash merge a `develop`.

---

## 6. Estándares de Código

### Go

- `context.Context` en todas las capas; timeouts explícitos.
- Inyección por constructor; sin singletons globales mutables.
- Errores tipados con `errors.Is/As` y `code` estable.
- GORM para CRUD; **SQL explícito** para ledger, reportes, locks y operaciones atómicas.
- Dinero en `int64` de unidad menor; nunca `float64`.
- Toda query SaaS filtra por `business_id`; transporte por `driver_id`.
- Sin `panic` fuera del arranque; sin `_ = err`.
- Logs JSON con `trace_id`, sin PII.

### TypeScript (PWA/Admin)

- `strict: true`; no agregues `any`.
- Tipos generados desde OpenAPI; no dupliques enums a mano.
- Errores con `code`; sin `console.log` en producción.

### Dart (Mobile)

- Riverpod para estado.
- Drift para persistencia.
- `Result<T, E>` para errores de negocio.
- `go_router` para navegación.
- Tokens en `flutter_secure_storage`.

### SQL

- `snake_case` en tablas y columnas.
- `bigint` para dinero.
- `timestamptz` para fechas.
- Índices en FKs y rutas de consulta.
- Migraciones versionadas; nunca `AutoMigrate` en producción.
- No `UPDATE`/`DELETE` en `ledger_entries` ni `order_events`.

---

## 7. Checklist de PR

- [ ] El PR describe el cambio y su estado (`Implementado`/`Parcial`/`Planificado`).
- [ ] Incluye test que falla antes y pasa después.
- [ ] `go build ./...`, `go test ./... -race` y `golangci-lint run` verdes.
- [ ] `make openapi-lint` verde y contrato actualizado.
- [ ] Sin secretos ni `.env`.
- [ ] Sin `fmt.Println` ni `log.Print` en código de producción.
- [ ] Sin `float` para dinero.
- [ ] Documentación actualizada (API, esquema, error).
- [ ] `docs/PROJECT_STATE.md` actualizado si cambia el estado del proyecto.
- [ ] Migración incluida si cambia el esquema, con rollback.
- [ ] Tipos de PWA/Flutter regenerados si cambia un enum compartido.

---

## 8. Revisión de Código

**El revisor verifica:**

1. ¿Respeta el aislamiento de tenant (guard + RLS)?
2. ¿Rompe la inmutabilidad del ledger?
3. ¿Usa `float` o `int` de 32 bits para dinero?
4. ¿Maneja errores con códigos estables?
5. ¿Tiene tests, incluidos los de concurrencia?
6. ¿Actualiza contrato y documentación?
7. ¿Introduce `any`, `console.log` u `origin: '*'`?
8. ¿El nombre de la rama y el commit siguen la convención?

**El autor responde** todos los comentarios o los resuelve.

---

## 9. Migraciones

```bash
cd apps/backend

# Crear una migración nueva
make migrate-create NAME=add_ledger_tables

# Aplicar en local
make migrate-up

# Ver estado
make migrate-status

# Rollback de la última
make migrate-down
```

**Reglas:**

- Una migración por cambio lógico.
- No edites una migración ya aplicada; crea una nueva.
- Agrega índices en la misma migración que la columna.
- Prueba el rollback en staging.
- Nunca `AutoMigrate` de GORM en producción.

---

## 10. Documentación

| Cambio | Documento |
|---|---|
| Endpoint | `apps/backend/api/openapi.yaml` + `docs/API_SPEC.md` |
| Tabla/columna | `docs/DATABASE.md` + migración |
| Enum/estado | `docs/DATABASE.md` + `docs/ARCHITECTURE.md` |
| Regla contable | `docs/ACCOUNTING_MODEL.md` |
| Error nuevo | `docs/ERROR_CATALOG.md` |
| Decisión arquitectónica | `docs/adr/` |
| UI | `docs/UI_UX_DESIGN.md` |
| Proceso | `docs/CONTRIBUTING.md` |
| Estado del proyecto | `docs/PROJECT_STATE.md` |

---

## 11. Reporte de Bugs

Incluye:

1. Qué esperabas.
2. Qué pasó.
3. Pasos para reproducir.
4. Ambiente (local/staging/producción).
5. Logs relevantes (sin PII ni tokens) y `trace_id`.
6. `business_id`/`order_id`/`trip_id` si aplica.

---

## 12. Seguridad

- No abras issues públicos con vulnerabilidades.
- Reporta a `security@nexored.app` (pendiente de configurar).
- No incluyas PII en capturas ni logs.
- Si encuentras un acceso cruzado o un descuadre de ledger, trátalo como P0.

---

## 13. Recursos

- [`../AGENTS.md`](../AGENTS.md)
- [`README.md`](README.md)
- [`ARCHITECTURE.md`](ARCHITECTURE.md)
- [`ACCOUNTING_MODEL.md`](ACCOUNTING_MODEL.md)
- [`TESTING.md`](TESTING.md)
- [`ERROR_CATALOG.md`](ERROR_CATALOG.md)

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Principal Engineer — NEXORED
