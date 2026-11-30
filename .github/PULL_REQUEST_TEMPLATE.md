## Descripción

<!-- Qué cambia y por qué. Una o dos frases. -->

## Tipo de cambio

- [ ] `feat` — Nueva funcionalidad
- [ ] `fix` — Corrección de bug
- [ ] `docs` — Documentación
- [ ] `test` — Tests
- [ ] `refactor` — Refactor sin cambio funcional
- [ ] `perf` — Rendimiento
- [ ] `chore` / `build` / `ci` — Mantenimiento

## Estado de la funcionalidad

- [ ] `Implemented` — Funciona end-to-end
- [ ] `Partial` — Funciona con limitaciones (describir abajo)
- [ ] `Planned` — Solo diseño/esquema

## Área afectada

- [ ] Backend (`apps/backend`)
- [ ] PWA (`apps/pwa-client`)
- [ ] Mobile (`apps/mobile-app`)
- [ ] Base de datos (`prisma/`)
- [ ] Documentación (`docs/`)
- [ ] CI/CD (`.github/`)

## Cómo probar

<!-- Pasos concretos para verificar el cambio. -->

1.
2.
3.

## Checklist

- [ ] Test que falla antes del cambio y pasa después
- [ ] `pnpm lint` pasa
- [ ] `pnpm typecheck` pasa
- [ ] `pnpm test` pasa
- [ ] Sin secretos, tokens ni PII en el diff
- [ ] Sin `console.log` nuevo
- [ ] Sin `any` nuevo
- [ ] Sin `origin: '*'` nuevo
- [ ] Documentación actualizada (API, schema, enum, error)
- [ ] `AGENTS.md` §0 actualizado si cambió el estado del proyecto
- [ ] Migración incluida si cambió el schema
- [ ] Espejo Dart actualizado si cambió un enum compartido

## Impacto en tenancy

- [ ] Toda query SaaS filtra por `business_id`
- [ ] Toda query de transporte filtra por `driver_id`
- [ ] No se acepta `businessId` desde body/query como fuente de verdad
- [ ] No aplica

## Impacto financiero

- [ ] No se modifican tablas inmutables (`orders`, `order_events`, `wallets`, `wallet_transactions`, `settlements`, `commission_ledger`)
- [ ] Los montos son `Int` en unidades menores
- [ ] La operación es idempotente
- [ ] No aplica

## Breaking changes

<!-- Si aplica, describe el cambio y la migración para clientes. -->

## Notas para el revisor

<!-- Contexto adicional, decisiones, dudas. -->

## Issues relacionados

Closes #
