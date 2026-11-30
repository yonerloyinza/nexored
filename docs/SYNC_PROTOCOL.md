# NEXORED — Protocolo de Sincronización Offline

> Store & Forward para operación sin conectividad.
>
> **Estado:** `Planned`. El backend no tiene `POST /sync/batch` ni tabla de outbox. El esquema solo incluye `client_sync_id` unique en `bookings`, `parcels` y `trip_messages`.

---

## 1. Principios

1. **Local-first:** la app escribe en Drift y responde de inmediato.
2. **Cola persistente:** todo cambio se guarda en `sync_queue` antes de intentar la red.
3. **Idempotencia:** cada evento lleva `client_sync_id` (UUID v4) único.
4. **Reintento con backoff:** exponencial con jitter.
5. **Autoridad:** el servidor gana en finanzas; last-write-wins en no financiero.
6. **Visibilidad:** la UI muestra pendiente/enviado/fallido.

---

## 2. Cola Local (`sync_queue`)

| Columna | Tipo | Notas |
|---------|------|-------|
| `id` | UUID | PK local |
| `client_sync_id` | UUID | Unique; se envía al backend |
| `entity_type` | text | `booking`, `parcel`, `trip_message`, `order` |
| `entity_id` | UUID | ID local/remoto |
| `operation` | text | `create`, `board`, `alight`, `deliver`, `ack` |
| `payload_json` | text | Snapshot del cambio |
| `status` | text | `pending`, `sending`, `synced`, `failed`, `conflict` |
| `retry_count` | int | |
| `last_error` | text | |
| `created_at` | datetime | |
| `synced_at` | datetime | |

> Esta tabla vive en Drift (mobile). **No existe en PostgreSQL.**

---

## 3. Endpoint

### `POST /api/v1/sync/batch`

```json
{
  "deviceId": "uuid",
  "appVersion": "1.4.0",
  "events": [
    {
      "clientSyncId": "uuid",
      "entityType": "booking",
      "entityId": "uuid",
      "operation": "board",
      "deviceTimestamp": "2026-11-29T12:00:00Z",
      "payload": {
        "ticketCode": "ABC123",
        "lat": 23.1136,
        "lng": -82.3666
      }
    }
  ]
}
```

### Respuesta

```json
{
  "data": {
    "accepted": ["uuid"],
    "duplicated": ["uuid"],
    "rejected": [
      { "clientSyncId": "uuid", "code": "CONFLICT", "message": "Booking already boarded" }
    ],
    "serverCursor": "2026-11-29T12:00:05Z"
  }
}
```

| Campo | Significado |
|-------|-------------|
| `accepted` | Aplicado |
| `duplicated` | Ya existía por `client_sync_id`; no se reaplicó |
| `rejected` | Conflicto o validación; requiere acción |
| `serverCursor` | Para pull incremental |

---

## 4. Flujo

```
UI
 │ 1. Escribe en Drift
 │ 2. Encola en sync_queue (pending)
 ▼
Sync Engine (isolate)
 │ 3. Toma lote (máx. 50)
 │ 4. POST /sync/batch
 │ 5. Procesa respuesta
 │    ├─ accepted → synced
 │    ├─ duplicated → synced
 │    └─ rejected → conflict/failed
 │ 6. Backoff si error de red
 ▼
Servidor
 │ 7. Valida JWT + scope
 │ 8. Dedup por client_sync_id
 │ 9. Aplica en transacción
 │10. Devuelve resultado
```

---

## 5. Deduplicación

- `client_sync_id` es unique en `bookings`, `parcels` y `trip_messages`.
- El backend hace `findUnique` antes de crear.
- Si existe, devuelve `duplicated` con el estado actual; **no** reaplica.
- Si el `client_sync_id` existe pero el payload difiere, devuelve `CONFLICT`.

---

## 6. Orden y Relojes

- Los eventos se aplican en el orden recibido.
- Si un evento depende de otro (booking antes de board), el cliente envía el lote ordenado.
- `deviceTimestamp` es informativo; el servidor usa `created_at` para auditoría.
- Desviación > 10 min se registra en `metadata.clock_skew` y no bloquea.
- El servidor devuelve `serverCursor` para que el cliente ajuste su reloj.

---

## 7. Resolución de Conflictos

| Entidad | Estrategia | Detalle |
|---------|------------|---------|
| `orders` | Server wins | El cliente no crea órdenes offline en v1 |
| `wallets` | Server wins | Nunca se edita offline |
| `settlements` | Server wins | Requiere online |
| `bookings` | Server valida estado | `RESERVED → BOARDED` es idempotente |
| `parcels` | Server valida estado | `in_custody → delivered` |
| `trip_messages` | Last-write-wins | Merge por `created_at` |
| `trip_reviews` | Server wins | Unique por target |

### 7.1 Conflicto típico: doble abordaje

```
Cliente A (offline): board ABC123
Cliente B (online):  board ABC123
```

- El servidor acepta el primero.
- El segundo recibe `409 CONFLICT`.
- El cliente B debe refrescar el manifiesto.
- No se duplica la comisión.

---

## 8. Reintentos

| Error | Acción |
|-------|--------|
| Sin red | Backoff exponencial: 1 s, 2 s, 4 s, 8 s, 16 s, 30 s (máx.) |
| 5xx | Reintentar con backoff |
| 401 | Refrescar token; si falla, pedir login |
| 403 | Marcar `failed`; requiere intervención |
| 409 | Marcar `conflict`; no reintentar automáticamente |
| 422 | Marcar `failed`; el payload es inválido |

- Máximo 10 reintentos; luego `failed`.
- El usuario puede forzar reintento manual.
- La cola sobrevive reinicios de la app.

---

## 9. Pull Incremental

Para mantener el manifiesto actualizado:

```
GET /api/v1/sync/changes?cursor=<serverCursor>
```

Respuesta:

```json
{
  "data": {
    "changes": [
      { "entityType": "booking", "entityId": "uuid", "status": "BOARDED", "updatedAt": "..." }
    ],
    "nextCursor": "..."
  }
}
```

> **No implementado.** El manifiesto se descarga completo antes de cada viaje.

---

## 10. Seguridad

- El lote se autentica con el access token.
- El servidor valida que cada `entityId` pertenezca al `driver_id`/`business_id` del usuario.
- No se confía en `payload.driverId` ni `payload.businessId`.
- Los `client_sync_id` se validan como UUID v4.
- Límite de lote: 50 eventos; tamaño máximo 256 KB.
- Rate limit por dispositivo.

---

## 11. Estado de Implementación

| Componente | Estado |
|------------|--------|
| `client_sync_id` en schema | ✅ |
| `sync_queue` en Drift | 🟡 Existe la DB, no la cola completa |
| `POST /sync/batch` | 🔲 |
| Dedup en backend | 🔲 |
| Pull incremental | 🔲 |
| Resolución de conflictos | 🔲 |
| Tests offline→online | 🔲 |

---

## 12. Plan de Pruebas

1. Unit: dedup, backoff, serialización.
2. Integración: 100 eventos, 10 duplicados, 1 conflicto.
3. Caos: cortar red a mitad de lote.
4. Concurrencia: dos dispositivos abordan el mismo ticket.
5. Recuperación: matar la app con cola pendiente.

---

**Última actualización**: 2026-11-29
**Versión**: 1.0.0 (diseño)
**Owner**: Mobile Lead — NEXORED
