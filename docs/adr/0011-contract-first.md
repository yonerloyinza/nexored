# ADR 0011 — Contratos primero con OpenAPI

- **Estado:** Aceptado
- **Fecha:** 2026-12-02
- **Decisores:** Arquitectura + Backend + Frontend

## Contexto

El NestJS define DTOs inline en los controladores, sin `class-validator` en todos los endpoints y sin un archivo OpenAPI versionado. Los frontends y la app móvil dependen de tipos compartidos manualmente, lo que genera deriva y errores.

## Decisión

- **OpenAPI 3.1** es la fuente de verdad de la API.
- El contrato vive en `apps/backend/api/openapi.yaml`.
- Los tipos y validadores se generan con `oapi-codegen`.
- El build falla si un handler no cumple el contrato.
- Los cambios incompatibles crean `/api/v2`; nunca se rompe `/v1`.
- `spectral` valida el contrato en CI.
- Los ejemplos del contrato se testean contra los esquemas.

## Consecuencias

**Positivas**

- Una sola definición para backend, PWA, admin y mobile.
- Detección temprana de breaking changes.
- Documentación viva y generada.
- Mejor experiencia para integraciones B2B.

**Negativas**

- Disciplina de actualizar el contrato antes del código.
- Curva de aprendizaje de `oapi-codegen`.
- El contrato puede volverse grande; requiere modularización por dominio.

## Reglas

1. Ningún endpoint se implementa sin contrato.
2. El contrato se actualiza en el mismo PR que el código.
3. Los errores y la paginación son esquemas compartidos.
4. Los enums se generan, no se duplican a mano.
5. `make openapi-lint` y `make openapi-generate` son obligatorios en CI.

## Referencias

- `docs/API_SPEC.md`
- `docs/IMPLEMENTATION_PLAN.md` T0.2
- `AGENTS.md` §11
