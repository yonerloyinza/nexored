# NEXORED — Especificación de API

> Contratos REST v1, autenticación y eventos Socket.io.
>
> **Estado:** los endpoints listados existen en `apps/backend/src/*/*.controller.ts`. Los marcados `Planned` están diseñados pero **no implementados**.

---

## 1. Convenciones

### 1.1 Base URL

| Entorno | URL |
|---------|-----|
| Local (sin Docker) | `http://localhost:3000/api/v1` |
| Docker Compose | `http://localhost:3010/api/v1` |
| Staging | `https://staging-api.nexored.app/api/v1` |
| Producción | `https://api.nexored.app/api/v1` |

El prefijo global es `api` (`app.setGlobalPrefix('api')`) y el versionado es por URI (`VersioningType.URI`, default `1`).

### 1.2 Formato de éxito

```json
{
  "data": {},
  "meta": {
    "cursor": "uuid|null",
    "hasMore": false
  }
}
```

`TransformInterceptor` envuelve las respuestas en `data`. `meta` solo aparece en listados paginados.

### 1.3 Formato de error

```json
{
  "error": {
    "code": "CONFLICT",
    "message": "Order is not in a valid state for this transition",
    "details": {}
  }
}
```

Códigos usados por `HttpExceptionFilter`:

| HTTP | `code` típico | Causa |
|------|---------------|-------|
| 400 | `VALIDATION_ERROR` | Query Prisma inválida o request malformado |
| 401 | `UNAUTHORIZED` | Token ausente/expirado |
| 403 | `FORBIDDEN` | Sin membresía o rol insuficiente |
| 404 | `NOT_FOUND` | Recurso inexistente |
| 409 | `CONFLICT` | Transición inválida, QR duplicado, unique constraint |
| 422 | `VALIDATION_ERROR` | DTO inválido (`ValidationPipe`) |
| 500 | `INTERNAL_ERROR` | Error no controlado |

### 1.4 Validación

`ValidationPipe` global:

```ts
new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
  transformOptions: { enableImplicitConversion: true },
  errorHttpStatusCode: 422,
})
```

- Campos desconocidos ⇒ **422**.
- Los DTOs de los controladores son tipos inline; **no** hay `class-validator` en todos los endpoints todavía. La validación profunda es deuda.

### 1.5 Autenticación

| Uso | Mecanismo |
|-----|-----------|
| Access token | `Authorization: Bearer <access_token>` (15 min) |
| Refresh (web) | Cookie `refresh_token` HttpOnly, `SameSite=Strict`, `Secure` en producción |
| Refresh (mobile) | Header `x-refresh-token` |
| OTP | `POST /auth/otp/request` + `POST /auth/otp/verify` |
| Magic link | Servicio interno; **endpoints HTTP pendientes** |

> **Importante:** `POST /auth/refresh` **no** acepta `Authorization: Bearer <refresh_token>`. Lee la cookie o `x-refresh-token`.

### 1.6 Idempotencia

El decorador `@IdempotencyKey()` lee el header `Idempotency-Key`, pero **no hay persistencia global ni deduplicación**. La única idempotencia real es `wallet_transactions.idempotency_key` (unique) en operaciones de wallet.

| Nivel | Estado |
|-------|--------|
| Header `Idempotency-Key` en endpoints mutantes | 🟡 Leído, no aplicado |
| `wallet_transactions.idempotency_key` | ✅ Unique constraint |
| Tabla global `idempotency_keys` | 🔲 No existe |

### 1.7 Paginación

Cursor-based:

```
GET /resource?take=20&cursor=<uuid>
```

El servidor devuelve `take + 1` para calcular `hasMore` y expone `meta.cursor`. No se usa `offset`.

---

## 2. Auth

### `POST /auth/login`

```json
{
  "identifier": "user@example.com",
  "password": "secret",
  "rememberMe": true
}
```

Respuesta:

```json
{
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "phone": null,
      "full_name": "Ana Pérez",
      "businessMemberships": []
    },
    "tokens": {
      "accessToken": "eyJ...",
      "refreshToken": "uuid.opaque"
    }
  }
}
```

- Intenta **InsForge Auth** primero (`InsforgeAuthService.signIn`).
- Si InsForge falla, usa el fallback local (`users.password_hash` con Argon2id).
- Setea cookie `refresh_token` (HttpOnly, 7 días).
- El fallback debe registrarse como evento de seguridad; hoy solo se loguea.

### `POST /auth/refresh`

Sin body. Lee `cookie.refresh_token` o `x-refresh-token`.

```json
{ "data": { "accessToken": "eyJ..." } }
```

- Rota el refresh token y vuelve a setear la cookie.
- Si el token no existe ⇒ `401 UNAUTHORIZED`.

### `POST /auth/logout`

Requiere `Authorization: Bearer <access>`.

- Revoca el refresh token (`revoked_at`).
- Limpia la cookie.
- Responde `{ "data": { "message": "Logged out successfully" } }`.

### `POST /auth/otp/request`

```json
{
  "phone": "user@example.com",
  "purpose": "history_access"
}
```

- `purpose`: `login`, `history_access`, `phone_change`.
- `phone` acepta teléfono o email según configuración de InsForge.
- Rate limit: **5 solicitudes por minuto** por identificador (consulta `otp_verifications`).
- Respuesta: `{ "expiresIn": 300 }`.
- InsForge entrega SMS/email; si falla, `generateLocalOtp` solo para desarrollo.

### `POST /auth/otp/verify`

```json
{
  "phone": "user@example.com",
  "code": "1234",
  "purpose": "history_access"
}
```

- Código de **4 dígitos**.
- Máximo **5 intentos** (`otp_verifications.max_attempts`).
- Respuesta: `{ "accessToken": "...", "user": { ... } }`.

### `GET /auth/me`

Requiere access token. Devuelve el usuario y sus membresías activas.

### Magic link — `Planned`

`AuthService.requestMagicLink(email)` y `verifyMagicLink(token)` existen, pero **no hay rutas HTTP**. El magic link de órdenes (`Order.magic_link_token`) se consume vía `GET /public/tickets/:qrToken`.

---

## 3. Businesses

Todas las rutas requieren `Authorization: Bearer`.

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| `GET` | `/businesses` | autenticado | Negocios del usuario |
| `POST` | `/businesses` | autenticado | Crear negocio (el creador queda `OWNER`) |
| `GET` | `/businesses/:businessId` | miembro | Detalle |
| `PATCH` | `/businesses/:businessId` | `OWNER` | Configuración |
| `GET` | `/businesses/:businessId/members` | `OWNER` | Miembros |
| `POST` | `/businesses/:businessId/members` | `OWNER` | Invitar por email + rol |
| `PATCH` | `/businesses/:businessId/members/:userId` | `OWNER` | Cambiar rol/estado |
| `DELETE` | `/businesses/:businessId/members/:userId` | `OWNER` | Remover |

**Crear negocio:**

```json
{
  "name": "Bodega Central",
  "slug": "bodega-central",
  "currencyList": ["CUP", "USD"],
  "defaultTtlMinutes": 120,
  "guaranteeDays": 7
}
```

**Invitar miembro:**

```json
{ "email": "agente@example.com", "role": "AGENT" }
```

> `BusinessScopeGuard` valida la membresía. Hoy también acepta `businessId` de body/query (deuda); la fuente correcta es el path.

---

## 4. Items

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| `GET` | `/businesses/:businessId/items` | miembro | Listar (`type`, `isActive`, `take`, `cursor`) |
| `GET` | `/businesses/:businessId/items/:itemId` | miembro | Detalle |
| `POST` | `/businesses/:businessId/items` | `OWNER` | Crear |
| `PATCH` | `/businesses/:businessId/items/:itemId` | `OWNER` | Actualizar |
| `DELETE` | `/businesses/:businessId/items/:itemId` | `OWNER` | Soft delete (`is_active=false`) |
| `POST` | `/businesses/:businessId/items/:itemId/stock` | `OWNER` | Ajustar stock |
| `GET` | `/businesses/:businessId/items/:itemId/referral` | `AGENT` | Link de referido |

**Crear ítem:**

```json
{
  "type": "PHYSICAL_PRODUCT",
  "name": "Café 500g",
  "description": "Tueste medio",
  "basePrice": 1250,
  "currency": "CUP",
  "stockQuantity": 40,
  "ttlMinutes": 120,
  "visibility": "PUBLIC",
  "details": {
    "variants": [{ "sku": "CAF-500", "name": "500g", "stock": 40 }]
  },
  "marketingImages": ["https://cdn.example.com/cafe.webp"]
}
```

> `basePrice` va en **unidades menores**. `stockQuantity: 0` significa **sin stock**, no ilimitado.

**Ajustar stock:**

```json
{ "change": -2, "reason": "sale", "referenceId": "order-uuid" }
```

---

## 5. Orders

Todas las rutas: `/businesses/:businessId/orders`.

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| `POST` | `/` | `AGENT`, `OWNER` | Crear orden (`RESERVED`) |
| `GET` | `/` | miembro | Listar con `status`, `take`, `cursor` |
| `GET` | `/:orderId` | miembro | Detalle |
| `GET` | `/:orderId/events` | miembro | Timeline |
| `POST` | `/:orderId/scan` | `CASHIER`, `COURIER` | Scan #1 |
| `POST` | `/:orderId/deliver` | `COURIER` | Scan #2 |
| `POST` | `/:orderId/pay` | `CASHIER` | Cobro en mostrador |
| `POST` | `/:orderId/cancel` | `CASHIER`, `AGENT`, `OWNER` | Cancelar |
| `POST` | `/:orderId/ticket/pdf` | miembro | Generar PDF |

**Crear orden:**

```json
{
  "items": [{ "itemId": "uuid", "quantity": 1, "variantSku": "CAF-500" }],
  "deliveryType": "PICKUP",
  "customerPhone": "+5355555555",
  "customerName": "Ana Pérez",
  "deliveryAddress": null,
  "notes": "Entregar después de las 5pm",
  "referralCode": "AG-7F3A"
}
```

Respuesta: orden con `status: "RESERVED"`, `qrToken`, `magicLinkToken`, `expiresAt`, precios congelados.

**Scan #1:**

```json
{ "qrToken": "qr_abc123", "location": { "lat": 23.1136, "lng": -82.3666 } }
```

- `CASHIER` + `PICKUP`: `RESERVED → AT_COUNTER`.
- `COURIER` + `DELIVERY`: `PAID → IN_TRANSIT`.
- QR inválido o transición no permitida ⇒ `409 CONFLICT`.

**Deliver (scan #2):**

```json
{
  "qrToken": "qr_abc123",
  "pin": "4821",
  "collectedAmount": 1250,
  "location": { "lat": 23.12, "lng": -82.38 }
}
```

- `IN_TRANSIT → COMPLETED`.
- El `pin` se acepta en el DTO pero **la validación contra un PIN del cliente no está implementada**; hoy se valida el QR.

**Pay:**

```json
{ "paymentMethod": "CASH", "amountReceived": 2000 }
```

**Cancel:**

```json
{ "reason": "Cliente no se presentó" }
```

**Transiciones válidas:** ver [`ARCHITECTURE.md`](ARCHITECTURE.md) §3.3. Un intento inválido devuelve `409`.

---

## 6. Public Tickets

### `GET /public/tickets/:qrToken`

Sin autenticación. Devuelve la orden, ítems, estado y datos de tracking permitidos.

- No expone PII sensible del negocio.
- Si la orden expiró, devuelve el estado `EXPIRED` (no 404).

> El parámetro se llama `qrToken` pero también acepta el `magic_link_token` en el flujo de la PWA.

---

## 7. Wallets y Settlements

Todas las rutas: `/businesses/:businessId/wallets`.

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| `GET` | `/` | miembro | Mis wallets |
| `GET` | `/:walletId` | miembro | Detalle |
| `GET` | `/:walletId/transactions` | miembro | Extracto |
| `POST` | `/settlements` | `AGENT`, `COURIER` | Solicitar retiro |
| `GET` | `/settlements` | miembro | Listar |
| `GET` | `/settlements/:settlementId` | miembro | Detalle |
| `POST` | `/settlements/:settlementId/mark-paid` | `OWNER` | Paso 1 |
| `POST` | `/settlements/:settlementId/confirm` | `AGENT`, `COURIER` | Paso 2 |
| `POST` | `/settlements/:settlementId/dispute` | `AGENT`, `COURIER`, `OWNER` | Disputar |
| `POST` | `/settlements/:settlementId/cancel` | `AGENT`, `COURIER` | Cancelar |

**Solicitar settlement:**

```json
{
  "walletId": "uuid",
  "amount": 5000,
  "method": "TRANSFER",
  "evidenceUrl": null
}
```

**Respuesta de wallet:**

```json
{
  "id": "uuid",
  "type": "COMMISSION",
  "currency": "CUP",
  "balance": 12000,
  "heldBalance": 5000,
  "availableBalance": 7000
}
```

**Máquina de estados:**

```
REQUESTED ──mark-paid(OWNER)──▶ MARKED_PAID ──confirm(AGENT/COURIER)──▶ CONFIRMED
     │                                │
     │                                └──dispute──▶ DISPUTED
     └──cancel──▶ CANCELLED
```

> `availableBalance = balance - held_balance`. Hoy `holdAmount` también resta de `balance`; ver deuda en `AGENTS.md` §11.

---

## 8. Chat

Todas las rutas: `/businesses/:businessId/chat`.

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| `GET` | `/orders/:orderId` | miembro | Hilo de la orden |
| `GET` | `/threads/:threadId` | participante | Hilo |
| `GET` | `/threads/:threadId/messages` | participante | Mensajes |
| `POST` | `/threads/:threadId/messages` | participante | Enviar |
| `PATCH` | `/threads/:threadId/read` | participante | Marcar leído |
| `POST` | `/broadcast` | `OWNER` | Broadcast |
| `GET` | `/broadcast` | miembro | Broadcasts |

**Enviar mensaje:**

```json
{ "content": "Voy en camino", "mediaUrl": null, "mediaType": null }
```

> `mediaUrl` debe venir de `POST /storage/upload-chat-image`.

---

## 9. Storage

Todas las rutas: `/businesses/:businessId/storage`. `multipart/form-data`, campo `file`.

| Método | Ruta | Rol | Límite | Formatos |
|--------|------|-----|--------|----------|
| `POST` | `/upload-image` | `OWNER`, `AGENT` | 5 MB | JPEG, PNG, WebP, GIF → WebP |
| `POST` | `/upload-document` | `OWNER`, `AGENT` | 10 MB | PDF, JPEG, PNG, WebP |
| `POST` | `/upload-chat-image` | miembro | 5 MB | JPEG, PNG, WebP, GIF |

Respuesta: `{ "data": { "url": "https://..." } }`.

> El storage es RustFS (S3-compatible) o R2. Las URLs de documentos pueden firmarse con TTL de 1 h.

---

## 10. Agent Landings y Citas

### 10.1 Público (sin auth)

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/agent-landings/public/:slug` | Landing publicada |
| `POST` | `/agent-landings/public/:slug/appointments` | Solicitar cita |
| `GET` | `/agent-landings/public/appointments/:appointmentId` | Estado de cita |

**Solicitar cita:**

```json
{
  "customerName": "Ana Pérez",
  "customerPhone": "+5355555555",
  "customerEmail": "ana@example.com",
  "customerNotes": "Prefiero por la mañana",
  "type": "SERVICE",
  "title": "Consulta",
  "scheduledAt": "2026-12-01T14:00:00Z",
  "durationMinutes": 60,
  "details": {}
}
```

### 10.2 Privado (auth)

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| `POST` | `/agent-landings` | `AGENT`, `OWNER` | Crear landing |
| `GET` | `/agent-landings/me` | autenticado | Mi landing |
| `PATCH` | `/agent-landings/:landingId` | dueño | Actualizar |
| `DELETE` | `/agent-landings/:landingId` | dueño | Desactivar |
| `POST` | `/agent-landings/:landingId/promote` | dueño | Promocionar ítem |
| `DELETE` | `/agent-landings/:landingId/promote/:promotedItemId` | dueño | Quitar ítem |
| `GET` | `/agent-landings/appointments` | `AGENT`, `OWNER` | Listar citas |
| `GET` | `/agent-landings/appointments/:appointmentId` | `AGENT`, `OWNER` | Detalle |
| `POST` | `/agent-landings/appointments/:appointmentId/confirm` | `AGENT`, `OWNER` | Confirmar |
| `POST` | `/agent-landings/appointments/:appointmentId/cancel` | `AGENT`, `OWNER` | Cancelar |
| `POST` | `/agent-landings/appointments/:appointmentId/complete` | `AGENT`, `OWNER` | Completar |

> Las rutas `public/*` están declaradas antes de `:landingId` en el controlador para evitar colisiones. No muevas el orden sin tests.

---

## 11. Health

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/health` | Estado general |
| `GET` | `/health/ready` | Readiness (DB) |
| `GET` | `/health/live` | Liveness |

Respuesta típica de `@nestjs/terminus`:

```json
{
  "status": "ok",
  "info": { "database": { "status": "up" } },
  "error": {},
  "details": { "database": { "status": "up" } }
}
```

---

## 12. Transporte — `Planned`

> **No implementado.** Solo existe el esquema Prisma (`trips`, `bookings`, `parcels`, etc.). Los endpoints siguientes son el contrato objetivo y **no deben asumirse disponibles**.

### 12.1 Operador

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/trips` | Publicar viaje |
| `GET` | `/trips` | Viajes del operador |
| `PATCH` | `/trips/:tripId/status` | Cambiar estado |
| `POST` | `/trips/:tripId/stops` | Agregar paradas |
| `GET` | `/trips/:tripId/manifest` | Manifiesto |
| `POST` | `/trips/:tripId/events` | Incidencia |
| `POST` | `/trips/:tripId/transfer` | Transbordo |

### 12.2 Agentes

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/trips/available` | Viajes vendibles |
| `POST` | `/trips/:tripId/bookings` | Vender cupo |
| `POST` | `/bookings/:bookingId/board` | Abordar |
| `POST` | `/bookings/:bookingId/alight` | Descender |
| `GET` | `/bookings/:bookingId` | Detalle |
| `POST` | `/parcels` | Registrar encomienda |
| `GET` | `/commissions` | Comisiones propias |

### 12.3 Pasajero

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/public/trips/:tripId` | Info pública |
| `GET` | `/public/bookings/:ticketCode` | Boleto |
| `POST` | `/public/bookings/:ticketCode/ack` | Confirmar alerta |

**Regla de privacidad:** solo el chofer, el vendedor y sus subordinados ven datos completos del pasajero. El resto ve `OCCUPIED` + parada origen/destino. La función `get_subordinate_agents()` **no está migrada**.

---

## 13. Sync Offline — `Planned`

### `POST /api/v1/sync/batch`

```json
{
  "deviceId": "uuid",
  "events": [
    {
      "clientSyncId": "uuid",
      "entityType": "booking",
      "entityId": "uuid",
      "operation": "board",
      "deviceTimestamp": "2026-11-29T12:00:00Z",
      "payload": { "ticketCode": "ABC123", "lat": 23.1, "lng": -82.3 }
    }
  ]
}
```

Respuesta:

```json
{
  "data": {
    "accepted": ["uuid"],
    "rejected": [{ "clientSyncId": "uuid", "reason": "CONFLICT" }],
    "serverCursor": "2026-11-29T12:00:05Z"
  }
}
```

- Dedup por `client_sync_id` (unique en `bookings`, `parcels`, `trip_messages`).
- Autoridad del servidor en finanzas.
- **No implementado.**

---

## 14. Socket.io

### 14.1 Conexión

```js
const socket = io('http://localhost:3010/business/:businessId', {
  auth: { token: accessToken },
  transports: ['websocket', 'polling'],
});
```

### 14.2 Estado real

- Namespace declarado: `namespace: '/business/:businessId'`. Socket.io lo trata como **literal**, no como parámetro. El gateway extrae `businessId` con `client.nsp.name.replace('/business/', '')`, que devuelve `":businessId"`, por lo que la validación de membresía falla salvo que exista un negocio con ese ID literal.
- **Fix requerido:** namespace dinámico validado o rooms por negocio con conexión al namespace raíz.
- CORS: `origin: '*'` en `ChatGateway` y `RealtimeGateway`. Producción requiere allowlist.
- Autenticación: JWT en `handshake.auth.token` o `Authorization: Bearer`.
- Se une a: `business:{businessId}`, `business:{businessId}:{role}`, `user:{userId}`.
- **No** se une a `order:{orderId}` ni `thread:{threadId}` automáticamente; los emisores usan esas rooms pero el cliente no las join. Deuda.

### 14.3 Eventos servidor → cliente

| Evento | Payload |
|--------|---------|
| `order:created` | `{ orderId, itemRef, customerPhone, expiresAt }` |
| `order:status_changed` | `{ orderId, fromStatus, toStatus, actorId, actorRole }` |
| `order:scan` | `{ orderId, scanType, actorId, location? }` |
| `order:scan_acked` | `{ orderId, scanType, ackBy }` |
| `wallet:updated` | `{ walletId, currency, balance, heldBalance, delta, reason }` |
| `chat:message` | `{ threadId, messageId, senderId, senderRole, content }` |
| `notification:new` | `{ userId, type, title, body, deepLink }` |
| `settlement:status` | `{ settlementId, status, amount, currency }` |
| `broadcast:new` | `{ broadcastId, title, content, sentAt }` |

### 14.4 Eventos cliente → servidor

| Evento | Payload |
|--------|---------|
| `chat:send` | `{ threadId, content, mediaUrl? }` |
| `order:ack_scan` | `{ orderId, scanType, qrToken }` |
| `presence:heartbeat` | `{}` |

> No hay rate limit por conexión ni validación de payload con Zod en el gateway. Es deuda.

---

## 15. Límites y Cuotas

| Recurso | Límite | Estado |
|---------|--------|--------|
| Upload imagen | 5 MB | ✅ |
| Upload documento | 10 MB | ✅ |
| OTP solicitudes | 5/min por identificador | ✅ |
| OTP intentos | 5 por código | ✅ |
| Access token | 15 min | ✅ |
| Refresh token | 7 días | ✅ |
| Rate limit HTTP global | `@nestjs/throttler` | 🟡 Configurado, revisar umbrales |
| Rate limit WebSocket | — | 🔲 No implementado |
| Paginación máxima | `take` sin tope explícito | 🟡 Deuda |

---

## 16. Endpoints que **no** existen

| Endpoint | Estado |
|----------|--------|
| `POST /auth/magic-link` | 🔲 Servicio existe, ruta no |
| `GET /auth/magic-link/verify` | 🔲 |
| `POST /sync/batch` | 🔲 Diseño |
| `/trips/*`, `/bookings/*`, `/parcels/*`, `/commissions/*` | 🔲 Solo esquema |
| `POST /payments` | ❌ No planificado; el pago va en `orders` |
| `GET /notifications` | ❌ No existe; se usa Socket.io |
| `POST /orders/:id/refund` | ❌ No existe; se usa cancelación |

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Principal Engineer — NEXORED
