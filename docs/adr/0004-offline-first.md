# ADR-0004 — Offline-first con Drift y Store & Forward

- **Estado:** Aceptado
- **Fecha:** 2026-11-29
- **Decisores:** Principal Engineer, Mobile Lead
- **Fase:** 3

---

## Contexto

Los operadores de transporte trabajan en carretera, con conectividad intermitente. Bloquear la venta o el abordaje por falta de red es inaceptable. La PWA también debe mostrar tickets sin conexión.

## Decisión

1. **Mobile:** Drift (SQLite) es la fuente de verdad local. La red es una mejora, no un requisito.
2. **PWA:** Service Worker + IndexedDB para tickets activos; `stale-while-revalidate` para assets.
3. **Escritura optimista:** la UI escribe local, encola en `sync_queue` y sincroniza en background.
4. **Dedup:** `client_sync_id` (UUID) obligatorio en eventos offline; unique en `bookings`, `parcels` y `trip_messages`.
5. **Autoridad:** el servidor gana en finanzas (`orders`, `wallets`, `settlements`, `commission_ledger`); last-write-wins solo en datos no financieros.
6. **BLE:** el chófer es Peripheral/GATT server; el pasajero es Central/scanner. La clave por viaje es `trips.ble_session_key`.

## Consecuencias

### Positivas

- Operación continua sin red.
- Sincronización idempotente.
- Menor pérdida de ventas.

### Negativas / riesgos

- Conflictos que requieren resolución explícita.
- Mayor complejidad de tests (offline→online).
- BLE varía por plataforma y requiere pruebas en dispositivos reales.
- `POST /sync/batch` no está implementado.

## Reglas derivadas

- Ningún evento offline se envía sin `client_sync_id`.
- El backend debe ser idempotente por `client_sync_id`.
- No se acepta last-write-wins en finanzas.
- La UI debe indicar el estado de sincronización (pendiente, enviado, fallido).

## Referencias

- `docs/SYNC_PROTOCOL.md`
- `docs/BLE_PROTOCOL.md`
- `apps/mobile-app/lib/core/database/app_database.dart`
