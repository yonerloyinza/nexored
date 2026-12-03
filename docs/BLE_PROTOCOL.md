# NEXORED — Protocolo BLE

> Validación de abordaje offline entre chófer y pasajero.
>
> **Estado:** `Planificado` para la Etapa 4/5. No hay implementación en `apps/mobile-app/`. Este documento define el contrato objetivo.

---

## 1. Objetivo

Permitir que un pasajero aborde un ómnibus **sin conectividad** y que el chófer valide su boleto localmente, sin confiar en un servidor remoto.

---

## 2. Roles

| Rol | Dispositivo | Responsabilidad |
|-----|-------------|-----------------|
| **Peripheral / GATT server** | Teléfono del chófer | Anuncia el viaje, acepta validaciones, devuelve ACK |
| **Central / GATT client** | Teléfono del pasajero | Escanea, conecta, envía `ticket_code`, recibe ACK |

> El chófer debe tener el manifiesto del viaje descargado en Drift antes de salir. Sin manifiesto local, no puede validar offline.

---

## 3. Identificadores

| Elemento | UUID / valor |
|----------|--------------|
| Service | `6e6f7265-6400-4000-8000-000000000001` |
| Characteristic `session` | `...0002` (read) |
| Characteristic `validate` | `...0003` (write) |
| Characteristic `ack` | `...0004` (notify) |
| Characteristic `alert` | `...0005` (notify) |

Los UUID son fijos y versionados. Un cambio incompatible requiere un nuevo Service UUID.

---

## 4. Advertising

El chófer anuncia:

```
Flags: LE General Discoverable
Complete Local Name: NXR-<tripShort>
Service UUIDs: 6e6f7265-6400-4000-8000-000000000001
Manufacturer Data:
  companyId: 0xFFFF (test)
  payload:
    version: 1 byte (0x01)
    tripHash: 8 bytes (SHA-256(trip_id)[0..8])
    occupancy: 1 byte (0-255, 255 = unknown)
    flags: 1 byte (bit0 = boarding_open)
```

- **No** se anuncia el `trip_id` en claro ni datos del pasajero.
- `tripHash` permite al pasajero confirmar que es el viaje correcto.
- `occupancy` es informativo; la verdad está en el manifiesto del chófer.

---

## 5. Sesión

Al comprar el boleto, el backend entrega por HTTPS:

```json
{
  "ticket_code": "ABC123",
  "trip_id": "uuid",
  "ble_session_key": "base64-32-bytes",
  "ble_expires_at": "2026-12-01T12:00:00Z"
}
```

- `ble_session_key` se almacena cifrada en el servidor y se entrega solo al pasajero con boleto válido.
- La clave es por viaje y rota al iniciar `boarding`.
- El pasajero la guarda en `flutter_secure_storage`; nunca en logs.

---

## 6. Cifrado

- Algoritmo: **AES-256-GCM**.
- Clave: `ble_session_key` (32 bytes).
- Nonce: 12 bytes = `random(4) || counter(8)`. El counter es por sesión y monótono.
- AAD: `tripHash || ticketCode`.
- El mensaje incluye un tag de 16 bytes.

```
validatePayload = AES-GCM(
  key = ble_session_key,
  nonce = random4 || counter8,
  aad = tripHash || ticketCode,
  plaintext = {
    ticket_code,
    device_timestamp,
    passenger_name_hash
  }
)
```

- El chófer rechaza un `counter` menor o igual al último visto (anti-replay).
- El chófer rechaza timestamps con desviación > 10 minutos.

---

## 7. Flujo

```
PASajero (Central)                     CHÓFER (Peripheral)
      │                                       │
      │ 1. Escanea advertising                │
      │◀──────── tripHash, flags ─────────────│
      │                                       │
      │ 2. Conecta y lee `session`            │
      │──────────────────────────────────────▶│
      │◀──── sessionId, expiresAt ────────────│
      │                                       │
      │ 3. Cifra y escribe `validate`         │
      │──────────────────────────────────────▶│
      │                                       │ 4. Descifra
      │                                       │ 5. Busca ticket en manifiesto local
      │                                       │ 6. Verifica estado reserved
      │                                       │ 7. Marca boarded local
      │◀──── ACK cifrado (ok/denied) ─────────│
      │                                       │
      │ 8. Guarda ACK para sync               │ 8. Encola evento para sync
```

### Respuestas del ACK

| Código | Significado | Acción del pasajero |
|--------|-------------|---------------------|
| `OK` | Abordaje registrado | Mostrar confirmación |
| `ALREADY_BOARDED` | Ya estaba abordado | Mostrar “Ya abordaste” |
| `NOT_FOUND` | Ticket no está en el manifiesto | Contactar al vendedor |
| `WRONG_TRIP` | Ticket de otro viaje | Verificar viaje |
| `cancelled` | Boleto cancelado | Contactar al vendedor |
| `expired` | Sesión BLE vencida | Pedir nuevo QR |
| `REPLAY` | Counter repetido | Reintentar conexión |

---

## 8. Manifiesto Local

Antes de salir, el chófer descarga:

```json
{
  "trip_id": "uuid",
  "ticket_codes": ["ABC123", "DEF456"],
  "bookings": [
    {
      "ticket_code": "ABC123",
      "passenger_name": "Ana P.",
      "boarding_stop_id": "uuid",
      "alighting_stop_id": "uuid",
      "status": "reserved"
    }
  ],
  "synced_at": "2026-12-01T07:55:00Z"
}
```

- Se guarda en Drift.
- El chófer puede validar sin red.
- Los cambios locales se encolan con `client_sync_id`.

---

## 9. Seguridad

| Riesgo | Mitigación |
|--------|------------|
| Suplantación de viaje | `tripHash` en advertising + `ble_session_key` |
| Replay de validación | Counter monótono + timestamp |
| Eavesdropping | AES-GCM; sin clave no se lee |
| Ticket compartido | Un `ticket_code` solo pasa a `boarded` una vez |
| Chófer falso | El pasajero verifica `tripHash` y `ticketCode` |
| Fuerza bruta de códigos | Códigos de 12 chars + rate limit de conexión |

**Limitaciones:**

- BLE no prueba posesión física del boleto, solo proximidad.
- Un pasajero puede compartir su clave BLE; el `ticket_code` sigue siendo único.
- iOS limita advertising en background; el chófer debe mantener la app en primer plano.

---

## 10. Permisos

### Android

- `BLUETOOTH_SCAN`, `BLUETOOTH_CONNECT`, `BLUETOOTH_ADVERTISE` (API 31+).
- `ACCESS_FINE_LOCATION` solo para API < 31.
- Solicitar en contexto, no al iniciar la app.

### iOS

- `NSBluetoothAlwaysUsageDescription`.
- El peripheral en background requiere `bluetooth-peripheral` background mode.

---

## 11. Estado de Implementación

| Componente | Estado |
|---|---|
| `ble_session_key` cifrada en servidor | 🔲 Etapa 4 |
| Entrega de clave por HTTPS | 🔲 Etapa 4 |
| GATT server (Flutter) | 🔲 Etapa 4 |
| GATT client (Flutter) | 🔲 Etapa 4 |
| Manifiesto local en Drift | 🔲 Etapa 5 |
| Cifrado AES-GCM | 🔲 Etapa 4 |
| Tests en dispositivos | 🔲 Etapa 7 |

---

## 12. Plan de Pruebas

1. Unit: cifrado/descifrado, nonce, replay.
2. Integración: dos dispositivos reales, sin red.
3. Caos: matar la app del chófer a mitad de validación.
4. Seguridad: intento de validar con clave de otro viaje.
5. Regresión: sync posterior reconcilia `boarded`.

---

**Última actualización**: 2026-12-02
**Versión**: 2.0.0 (diseño)
**Owner**: Mobile Lead — NEXORED
