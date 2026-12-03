# ADR 0005 — Backend en Go

- **Estado:** Aceptado
- **Fecha:** 2026-12-02
- **Decisores:** Arquitectura + Producto

## Contexto

El backend actual está en NestJS/TypeScript con Prisma: 23 módulos, ~130 rutas, 11.319 líneas, 5 specs unitarios y 1 e2e. Presenta defectos estructurales (cascada de comisiones stub, `sync` que confía en el cliente, wallets con `Int`, RLS ausente, refresh token con secreto compartido). El equipo decidió migrar a Go.

## Decisión

Reescribir el backend en **Go** como monolito modular:

- **Gin** para HTTP.
- **GORM** para CRUD; **SQL explícito** para ledger, reportes y concurrencia.
- **Asynq** para jobs.
- **Gorilla WebSocket** para realtime.
- **PostgreSQL 16 + PostGIS**.
- **Redis 7**.
- **OpenAPI 3.1 + `oapi-codegen`**.

`apps/backend/` se reemplaza por el nuevo backend Go. El NestJS queda congelado como referencia de contratos y dominio; no se le agregan features ni se porta su código tal cual.

## Consecuencias

**Positivas**

- Binario único, menor consumo, despliegue simple.
- Tipado fuerte y concurrencia nativa.
- Mejor control de transacciones y SQL para el ledger.
- Ecosistema de observabilidad OpenTelemetry maduro.

**Negativas**

- Reescritura completa: no hay reutilización directa de NestJS.
- El equipo debe dominar Go.
- Hay que reconstruir auth, tenancy, ledger y transporte.

## Alternativas consideradas

1. **Strangler sobre NestJS:** dos backends, dos auth, dos ledgers; riesgo alto.
2. **Port módulo a módulo:** duplica deuda y bugs.
3. **Permanecer en NestJS:** no resuelve los defectos estructurales.

## Referencias

- `AGENTS.md` §11–12
- `docs/ROADMAP.md`
- `docs/IMPLEMENTATION_PLAN.md`
