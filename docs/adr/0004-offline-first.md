# ADR 0004 — Offline-first con Drift y Store & Forward

- **Estado:** Aceptado (revisado para backend Go)
- **Fecha:** 2026-11-29 · **Revisión:** 2026-12-02
- **Decisores:** Principal Engineer, Mobile Lead
- **Etapa:** 5

---

## Contexto

Los operadores de transporte trabajan en carretera, con conectividad intermitente. Bloquear la venta o el abordaje por falta de red es inaceptable. La PWA también debe mostrar tickets sin conexión.

## Decisión

1. **Mobile:** Drift (SQLite) es la fuente de verdad local. La red es una mejora, no un requisito.
2. **PWA:** Service Worker + IndexedDB para tickets activos; `stale-while-revalidate` para assets.
3. **Escritura optimista:** la UI escribe local, encola en `sync_outbox` y sincroniza en background.
4. **Dedup:** `client_sync_id` (UUID v7) obligatorio en eventos offline; unique por tenant en el servidor.
5. **Autoridad:** el servidor gana en finanzas (`orders`, `ledger_transactions`, `payment_records`, `commission_ledger`); last-write-wins solo en datos no financieros.
6. **BLE:** el chófer es Peripheral/GATT server; el pasajero es Central/scanner. La clave por viaje se entrega por HTTPS.
7. **QR offline:** firmado **Ed25519** con `kid`, `jti` y `exp`; validable sin red.

## Consecuencias

### Positivas

- Operación continua sin red.
- Sincronización idempotente y auditable.
- Menor pérdida de ventas.

### Negativas / riesgos

- Conflictos que requieren resolución explícita.
- Mayor complejidad de tests (offline→online, caos).
- BLE varía por plataforma y requiere pruebas en dispositivos reales.
- `POST /sync/batch` pertenece a la Etapa 5; no existe todavía.

## Reglas derivadas

- Ningún evento offline se envía sin `client_sync_id`.
- El backend es idempotente por `client_sync_id`.
- No se acepta last-write-wins en finanzas.
- Una confirmación financiera nunca se acepta offline: solo la intención.
- La UI debe indicar el estado de sincronización (pendiente, enviado, fallido).

## Referencias

- `docs/SYNC_PROTOCOL.md`
- `docs/BLE_PROTOCOL.md`
- `docs/adr/0009-offline-signed-qr.md`
- `docs/ARCHITECTURE.md` §9
