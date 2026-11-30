# NEXORED — Guía de Contribución

> Flujo de trabajo, estándares y checklist de PR.

---

## 1. Antes de Empezar

1. Lee [`../AGENTS.md`](../AGENTS.md).
2. Lee [`README.md`](README.md) y el documento del área que vas a tocar.
3. Verifica el estado real del código; no confíes solo en la documentación.
4. Si la tarea cambia un contrato (API, enum, tabla, evento), actualiza el doc en el mismo PR.

---

## 2. Requisitos

| Herramienta | Versión |
|-------------|---------|
| Node.js | ≥ 20 |
| pnpm | 9 |
| Docker | 24+ |
| Flutter | 3.19+ (solo mobile) |

---

## 3. Ramas

| Tipo | Patrón | Ejemplo |
|------|--------|---------|
| Feature | `feat/{scope}-{desc}` | `feat/orders-dual-qr` |
| Fix | `fix/{scope}-{issue}` | `fix/wallet-hold-amount` |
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
|------|-----|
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
fix(wallet): prevent double hold on settlement
docs(api): correct refresh token header
test(wallet): cover dual-confirm settlement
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
   pnpm lint
   pnpm typecheck
   pnpm test
   ```
5. Actualizar documentación.
6. Abrir PR con la plantilla.
7. Revisión de al menos 1 persona.
8. Squash merge a `develop`.

---

## 6. Estándares de Código

### TypeScript

- `strict: true` es el objetivo; no agregues `any`.
- DTOs con `class-validator` o Zod; no tipos inline nuevos.
- Errores con `HttpException` y `code`.
- `Logger` de NestJS; no `console.log`.
- Guards en orden: `JwtAuthGuard`, `BusinessScopeGuard`, `RolesGuard`.
- Toda query SaaS filtra por `business_id`; transporte por `driver_id`.

### Dart

- Riverpod para estado.
- Drift para persistencia.
- `Result<T, E>` para errores de negocio.
- `flutter_hooks` + `go_router`.
- Tokens en `flutter_secure_storage`.

### SQL/Prisma

- `snake_case` en tablas/columnas.
- `Int` para dinero.
- Índices en FKs y rutas de consulta.
- Migraciones versionadas; nunca `db push` en producción.
- No `UPDATE`/`DELETE` en tablas financieras.

---

## 7. Checklist de PR

- [ ] El PR describe el cambio y su estado (`Implemented`/`Partial`/`Planned`).
- [ ] Incluye test que falla antes y pasa después.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` verdes.
- [ ] Sin secretos ni `.env`.
- [ ] Sin `console.log`.
- [ ] Sin `any` nuevo.
- [ ] Documentación actualizada (API, schema, enum, error).
- [ ] `AGENTS.md` §0 actualizado si cambia el estado del proyecto.
- [ ] Migración incluida si cambia el schema.
- [ ] Espejo Dart actualizado si cambia un enum compartido.

---

## 8. Revisión de Código

**El revisor verifica:**

1. ¿Respeta el aislamiento de tenant?
2. ¿Rompe la inmutabilidad financiera?
3. ¿Usa `Int` para dinero?
4. ¿Maneja errores con códigos?
5. ¿Tiene tests?
6. ¿Actualiza documentación?
7. ¿Introduce `any`, `console.log` u `origin: '*'`?
8. ¿El nombre de la rama y el commit siguen la convención?

**El autor responde** todos los comentarios o los resuelve.

---

## 9. Migraciones

```bash
# Crear
pnpm --filter @nexored/backend db:migrate

# Revisar SQL antes de commit
cat apps/backend/prisma/migrations/<timestamp>/migration.sql

# Aplicar en CI/producción
pnpm --filter @nexored/backend db:migrate:deploy
```

**Reglas:**

- Una migración por cambio lógico.
- No edites una migración ya aplicada; crea una nueva.
- Agrega índices en la misma migración que la columna.
- Prueba el rollback en staging.

---

## 10. Documentación

| Cambio | Documento |
|--------|-----------|
| Endpoint | `docs/API_SPEC.md` |
| Tabla/columna | `docs/DATABASE.md` |
| Enum/estado | `docs/DATABASE.md` + `docs/ARCHITECTURE.md` |
| Error nuevo | `docs/ERROR_CATALOG.md` |
| Decisión arquitectónica | `docs/adr/` |
| UI | `docs/UI_UX_DESIGN.md` |
| Proceso | `docs/CONTRIBUTING.md` |
| Estado del proyecto | `AGENTS.md` §0 |

---

## 11. Reporte de Bugs

Incluye:

1. Qué esperabas.
2. Qué pasó.
3. Pasos para reproducir.
4. Ambiente (local/staging/producción).
5. Logs relevantes (sin PII ni tokens).
6. `businessId`/`orderId` si aplica.

---

## 12. Seguridad

- No abras issues públicos con vulnerabilidades.
- Reporta a `security@nexored.app` (pendiente de configurar).
- No incluyas PII en capturas ni logs.
- Si encuentras un acceso cruzado, trátalo como P0.

---

## 13. Recursos

- [`../AGENTS.md`](../AGENTS.md)
- [`README.md`](README.md)
- [`ARCHITECTURE.md`](ARCHITECTURE.md)
- [`TESTING.md`](TESTING.md)
- [`ERROR_CATALOG.md`](ERROR_CATALOG.md)

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Principal Engineer — NEXORED
