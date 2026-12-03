# ADR 0009 — Offline con QR firmado

- **Estado:** Aceptado
- **Fecha:** 2026-12-02
- **Decisores:** Arquitectura + Operaciones + Producto

## Contexto

La operación en carretera y en zonas con conectividad intermitente exige validar abordajes y ventas sin red. El NestJS no implementa sync offline real y confía en datos del cliente (`tripId`, `soldByUserId`), lo que permite fraude y cruce de tenants.

## Decisión

- **QR firmado Ed25519** con payload mínimo: `trip_id`, `booking_id`, `passenger_hash`, `issued_at`, `exp`, `jti`, `kid`.
- Clave pública embebida en la app; clave privada solo en el servidor.
- Validación offline en el dispositivo: firma, expiración y `jti` no usado.
- **Sync store & forward:** SQLite/Drift → `sync_outbox` → `POST /sync/batch`.
- Dedup por `client_sync_id`.
- El servidor deriva tenancy y vendedor del token, **nunca** del payload.
- Operaciones financieras offline solo se encolan como **intención**; el servidor las acepta o rechaza.
- `GET /sync/changes?since=<cursor>` para delta con ETag.

## Consecuencias

**Positivas**

- Abordaje y venta sin red.
- Resistencia a replay y fraude.
- Reconciliación determinista al recuperar conexión.

**Negativas**

- Gestión de claves y rotación (`kid`).
- Complejidad de conflictos y cola local.
- Requiere tests de caos offline.

## Reglas

1. Sin red no se confirma dinero; solo se encola.
2. El cliente no es autoridad de tenancy, precio ni comisión.
3. `client_sync_id` único por tenant.
4. QR expirado o `jti` usado ⇒ rechazo.
5. Conflictos financieros: servidor gana.
6. Conflictos de chat/perfil: LWW.

## Referencias

- `docs/SYNC_PROTOCOL.md`
- `docs/BLE_PROTOCOL.md`
- `docs/ARCHITECTURE.md` §9
- `AGENTS.md` §6 y §10
