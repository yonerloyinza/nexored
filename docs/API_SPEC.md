# NEXORED — Especificación de API

> Contratos REST v1 y eventos WebSocket del backend Go.
>
> **Estado:** especificación objetivo. El backend Go no está implementado. La fuente de verdad definitiva será `apps/backend/api/openapi.yaml` (OpenAPI 3.1), que se crea en la Etapa 0.
>
> **Legado:** los contratos del NestJS en `apps/backend/src/*/*.controller.ts` sirven como referencia, no como especificación.

---

## 1. Convenciones

### 1.1 Base URL

| Entorno | URL |
|---|---|
| Local | `http://localhost:3000/api/v1` |
| Docker Compose | `http://localhost:3010/api/v1` |
| Staging | `https://staging-api.nexored.app/api/v1` |
| Producción | `https://api.nexored.app/api/v1` |

Prefijo global `/api/v1`. Versionado por URI. Los cambios incompatibles crean `/api/v2`.

### 1.2 Formato de éxito

```json
{
  "data": {},
  "meta": {
    "cursor": "uuid|null",
    "has_more": false
  }
}
```

`meta` solo aparece en listados paginados.

### 1.3 Formato de error

```json
{
  "error": {
    "code": "ORDER_INVALID_TRANSITION",
    "message": "Order is not in a valid state for this transition",
    "details": {},
    "request_id": "req_01H..."
  }
}
```

| HTTP | `code` típico | Causa |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Request malformado |
| 401 | `UNAUTHORIZED` | Token ausente/expirado |
| 403 | `FORBIDDEN` | Sin membresía, rol o scope |
| 404 | `NOT_FOUND` | Recurso inexistente |
| 409 | `CONFLICT` | Transición inválida, unique, idempotencia |
| 422 | `UNPROCESSABLE_ENTITY` | Regla de negocio violada |
| 429 | `RATE_LIMITED` | Límite excedido |
| 500 | `INTERNAL_ERROR` | Error no controlado |

Los `code` son estables y documentados en `docs/ERROR_CATALOG.md`.

### 1.4 Autenticación

| Uso | Mecanismo |
|---|---|
| Access token | `Authorization: Bearer <access_token>` (15 min) |
| Refresh web | Cookie `refresh_token` HttpOnly, `SameSite=Strict`, `Secure` |
| Refresh mobile | Header `x-refresh-token` |
| OTP | `POST /auth/otp/request` + `POST /auth/otp/verify` |
| Magic link | `POST /auth/magic-link/request` + `POST /auth/magic-link/verify` |
| Dispositivo | `X-Device-Id` en login y refresh |

**Regla:** `POST /auth/refresh` no acepta el refresh token como Bearer.

### 1.5 Idempotencia

Toda mutación acepta `Idempotency-Key`. El servidor persiste `(tenant, key)` y devuelve la misma respuesta en reintentos.

| Nivel | Estado objetivo |
|---|---|
| Header en mutaciones | Obligatorio en finanzas y órdenes |
| Tabla `idempotency_keys` | Global |
| Replay con body distinto | `409 IDEMPOTENCY_KEY_REUSED` |

### 1.6 Paginación

Cursor-based:

```
GET /resource?limit=20&cursor=<opaque>
```

El servidor devuelve `limit + 1` para calcular `has_more`. No se usa `offset` en listados grandes.

### 1.7 Filtros y orden

- `?status=active`
- `?from=2026-12-01&to=2026-12-31`
- `?currency=CUP`
- `?sort=-created_at`
- Campos permitidos por recurso; el resto devuelve `400`.

### 1.8 Fechas y moneda

- Fechas ISO 8601 UTC; la UI muestra `America/Havana`.
- Montos: entero en unidad menor (`amount_minor`) + `currency`.
- Nunca floats.

### 1.9 Tenancy

- El `business_id`/`driver_id` del path se valida contra el token.
- IDs en body/query **no autorizan**.
- Cross-tenant devuelve `404` (no `403`) para no filtrar existencia.

---

## 2. Auth

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/auth/login` | Login email/teléfono + password |
| `POST` | `/auth/refresh` | Rotación de refresh token |
| `POST` | `/auth/logout` | Revoca sesión actual |
| `POST` | `/auth/logout-all` | Revoca todas las sesiones |
| `POST` | `/auth/otp/request` | Envía OTP |
| `POST` | `/auth/otp/verify` | Verifica OTP y crea sesión |
| `POST` | `/auth/magic-link/request` | Envía magic link |
| `POST` | `/auth/magic-link/verify` | Verifica magic link |
| `GET` | `/auth/me` | Usuario + scopes |
| `GET` | `/auth/sessions` | Sesiones activas |
| `DELETE` | `/auth/sessions/:id` | Revoca sesión |
| `POST` | `/auth/password/change` | Cambio de password |
| `POST` | `/auth/password/forgot` | Solicita reset |
| `POST` | `/auth/password/reset` | Confirma reset |

### `POST /auth/login`

```json
{
  "identifier": "user@example.com",
  "password": "secret",
  "device_id": "dev_01H...",
  "remember_me": true
}
```

Respuesta:

```json
{
  "data": {
    "access_token": "eyJ...",
    "expires_in": 900,
    "refresh_token": "rt_...",
    "user": { "id": "uuid", "full_name": "Ana", "primary_role": "owner" },
    "scopes": ["business:read", "business:write"]
  }
}
```

### `POST /auth/refresh`

- Lee cookie o `x-refresh-token`.
- Rota el token; el anterior queda inválido.
- Reuso detectado ⇒ revoca la familia y devuelve `401 REFRESH_TOKEN_REUSED`.

---

## 3. Tenancy

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/businesses` | Negocios del usuario |
| `POST` | `/businesses` | Crear negocio |
| `GET` | `/businesses/:id` | Detalle |
| `PATCH` | `/businesses/:id` | Actualizar |
| `GET` | `/businesses/:id/members` | Miembros |
| `POST` | `/businesses/:id/members` | Invitar |
| `PATCH` | `/businesses/:id/members/:memberId` | Rol/estado |
| `DELETE` | `/businesses/:id/members/:memberId` | Remover |
| `GET` | `/me/businesses` | Membresías |
| `GET` | `/me/scopes` | Scopes efectivos |

Roles canónicos: `owner`, `cashier`, `agent`, `courier`, `dispatcher`, `driver`, `platform`.

---

## 4. Ledger y Contabilidad

> Reglas completas: [`ACCOUNTING_MODEL.md`](ACCOUNTING_MODEL.md).

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/ledger/accounts` | Cuentas del actor |
| `GET` | `/ledger/accounts/:id` | Detalle + saldo |
| `GET` | `/ledger/accounts/:id/entries` | Movimientos |
| `GET` | `/ledger/accounts/:id/statements` | Estados de cuenta |
| `POST` | `/ledger/transactions` | Transacción manual autorizada |
| `GET` | `/ledger/transactions/:id` | Detalle |
| `POST` | `/ledger/transactions/:id/reverse` | Reverso |
| `POST` | `/payments` | Registrar pago externo |
| `GET` | `/payments` | Listar pagos |
| `GET` | `/payments/:id` | Detalle |
| `POST` | `/payments/:id/confirm` | Confirmar |
| `POST` | `/payments/:id/dispute` | Disputar |
| `POST` | `/payments/:id/void` | Anular |
| `POST` | `/discounts` | Crear descuento |
| `POST` | `/discounts/:id/reverse` | Reversar |
| `POST` | `/disputes` | Abrir disputa |
| `POST` | `/disputes/:id/resolve` | Resolver |
| `POST` | `/cash-closings` | Abrir corte |
| `POST` | `/cash-closings/:id/close` | Cerrar corte |
| `POST` | `/periods/:id/close` | Cerrar período |
| `POST` | `/periods/:id/reopen` | Reabrir |
| `GET` | `/reports/transparency` | Venta → comisión → liquidación |
| `GET` | `/reports/aging` | Aging por moneda |
| `GET` | `/reports/export` | CSV/PDF |

### `POST /payments`

```json
{
  "payer_account_id": "uuid",
  "payee_account_id": "uuid",
  "amount_minor": 10000,
  "currency": "CUP",
  "method": "transfer",
  "reference": "TRF-2026-000123",
  "evidence_url": "https://storage/.../receipt.jpg",
  "occurred_at": "2026-12-02T14:30:00Z"
}
```

Headers: `Idempotency-Key: <uuid>`.

Respuesta `201`:

```json
{
  "data": {
    "id": "uuid",
    "status": "recorded",
    "amount_minor": 10000,
    "currency": "CUP",
    "requires_confirmation_by": "uuid"
  }
}
```

### `POST /payments/:id/confirm`

```json
{
  "confirmed_at": "2026-12-02T15:00:00Z",
  "note": "Recibido en cuenta"
}
```

Crea la transacción `payment` en el ledger y devuelve `status: "confirmed"`.

### `GET /reports/transparency?order_id=uuid`

```json
{
  "data": {
    "order_id": "uuid",
    "currency": "CUP",
    "public_price_minor": 100000,
    "gestor_commission_minor": 10000,
    "saas_fee_minor": 3000,
    "provider_net_minor": 87000,
    "payments": [],
    "balance_minor": 87000
  }
}
```

---

## 5. Catálogo

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/businesses/:businessId/items` | Listar |
| `POST` | `/businesses/:businessId/items` | Crear |
| `GET` | `/businesses/:businessId/items/:id` | Detalle |
| `PATCH` | `/businesses/:businessId/items/:id` | Actualizar |
| `DELETE` | `/businesses/:businessId/items/:id` | Archivar |
| `POST` | `/businesses/:businessId/items/:id/stock` | Ajustar stock |
| `GET` | `/businesses/:businessId/items/:id/stock-events` | Historial |
| `POST` | `/businesses/:businessId/items/:id/publish` | Publicar |
| `POST` | `/businesses/:businessId/items/:id/unpublish` | Despublicar |

Tipos: `physical_product`, `ticket_passage`, `restaurant_promo`.

Validaciones por tipo:

- `physical_product`: variantes, stock, SKU.
- `ticket_passage`: cupos, formulario, salida.
- `restaurant_promo`: beneficio, cupo diario, comisión.

---

## 6. Órdenes

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/businesses/:businessId/orders` | Listar |
| `POST` | `/businesses/:businessId/orders` | Crear |
| `GET` | `/orders/:id` | Detalle |
| `POST` | `/orders/:id/scan` | Scan QR |
| `POST` | `/orders/:id/verify-pin` | Verificar PIN de recogida o cierre |
| `POST` | `/orders/:id/pay` | Registrar pago externo |
| `POST` | `/orders/:id/cancel` | Cancelar |
| `POST` | `/orders/:id/expire` | Expirar (system) |
| `GET` | `/orders/:id/events` | Audit trail |
| `GET` | `/public/tickets/:token` | Ticket público |
| `GET` | `/public/tickets/:token/pdf` | PDF |

### `POST /orders/:id/verify-pin`

```json
{ "pin_type": "pickup", "pin": "482913" }
```

- `pickup`: proveedor → mensajero.
- `closing`: mensajero → cliente.
- El PIN se compara contra el hash; nunca se devuelve.
- 5 intentos fallidos bloquean la orden y emiten `security_event`.

### `POST /businesses/:businessId/orders`

```json
{
  "item_id": "uuid",
  "quantity": 1,
  "delivery_type": "pickup",
  "customer": { "full_name": "Ana", "phone": "+5355..." },
  "payment_method": "cash",
  "notes": "Sin cebolla"
}
```

Respuesta `201`:

```json
{
  "data": {
    "id": "uuid",
    "status": "reserved",
    "public_price_minor": 100000,
    "currency": "CUP",
    "expires_at": "2026-12-02T16:00:00Z",
    "pickup_pin": "482913",
    "closing_pin": "917204",
    "qr_token": "signed-token",
    "ticket_url": "https://app.nexored.app/t/signed-token"
  }
}
```

> Los PIN se devuelven **una sola vez** en la creación, al rol autorizado. El servidor solo conserva el hash y nunca los expone en consultas posteriores.

### `POST /orders/:id/scan`

```json
{
  "scan_type": "pickup",
  "qr_token": "signed-token",
  "location": { "lat": 23.1136, "lng": -82.3666 }
}
```

Transiciones: `reserved → at_counter` (pickup) o `paid → in_transit` (delivery). Scan inválido ⇒ `409`.

---

## 7. Landings de Gestor

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/public/landings/:slug` | Landing pública |
| `GET` | `/public/landings/:slug/items/:itemSlug` | Oferta |
| `POST` | `/public/landings/:slug/appointments` | Reservar cita |
| `GET` | `/public/appointments/:id` | Estado de cita |
| `GET` | `/agent-landings/me` | Mis landings |
| `POST` | `/agent-landings` | Crear |
| `PATCH` | `/agent-landings/:id` | Editar |
| `DELETE` | `/agent-landings/:id` | Archivar |
| `POST` | `/agent-landings/:id/promote` | Promover ítem |
| `DELETE` | `/agent-landings/:id/promote/:itemId` | Quitar ítem |
| `GET` | `/agent-landings/appointments` | Citas |
| `POST` | `/agent-landings/appointments/:id/confirm` | Confirmar |
| `POST` | `/agent-landings/appointments/:id/cancel` | Cancelar |
| `POST` | `/agent-landings/appointments/:id/complete` | Completar |

**Regla:** la landing oculta identidad, teléfono y ubicación real del proveedor.

---

## 8. Transporte

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/vehicles` | Flota del chofer |
| `POST` | `/vehicles` | Crear |
| `PATCH` | `/vehicles/:id` | Editar |
| `DELETE` | `/vehicles/:id` | Archivar |
| `GET` | `/trips` | Viajes |
| `POST` | `/trips` | Crear |
| `GET` | `/trips/:id` | Detalle |
| `PATCH` | `/trips/:id` | Editar |
| `POST` | `/trips/:id/publish` | Publicar |
| `POST` | `/trips/:id/start-boarding` | Iniciar abordaje |
| `POST` | `/trips/:id/depart` | Salir |
| `POST` | `/trips/:id/arrive` | Llegar a terminal |
| `POST` | `/trips/:id/finish` | Finalizar |
| `POST` | `/trips/:id/cancel` | Cancelar |
| `POST` | `/trips/:id/breakdown` | Reportar rotura |
| `POST` | `/trips/:id/transfer` | Transbordo |
| `GET` | `/trips/:id/stops` | Paradas |
| `POST` | `/trips/:id/stops` | Agregar parada |
| `GET` | `/trips/:id/capacity` | Cupos |
| `GET` | `/trips/:id/manifest` | Manifiesto |
| `GET` | `/trips/:id/events` | Incidencias |

Estados: `scheduled → boarding → in_transit → terminal_stop → finished`; laterales `delayed`, `breakdown`, `transferred`, `cancelled`.

---

## 9. Bookings

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/trips/:tripId/bookings` | Listar |
| `POST` | `/trips/:tripId/bookings` | Vender cupo |
| `GET` | `/bookings/:id` | Detalle |
| `POST` | `/bookings/:id/board` | Abordar |
| `POST` | `/bookings/:id/alight` | Bajar |
| `POST` | `/bookings/:id/no-show` | No show |
| `POST` | `/bookings/:id/cancel` | Cancelar |
| `POST` | `/bookings/:id/transfer` | Transferir |
| `GET` | `/bookings/:id/ticket` | Boleto PDF |

### `POST /trips/:tripId/bookings`

```json
{
  "passenger": { "full_name": "Luis", "phone": "+5355...", "id_number": "..." },
  "origin_stop_id": "uuid",
  "destination_stop_id": "uuid",
  "amount_collected_minor": 50000,
  "currency": "CUP",
  "payment_method": "cash",
  "sold_by_user_id": "uuid"
}
```

**Regla:** `sold_by_user_id` se valida contra el token y la red de agentes; nunca se confía ciegamente.

---

## 10. Encomiendas

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/parcels` | Listar |
| `POST` | `/parcels` | Registrar |
| `GET` | `/parcels/:id` | Detalle |
| `GET` | `/parcels/track/:code` | Tracking público |
| `POST` | `/parcels/:id/pickup` | Recoger |
| `POST` | `/parcels/:id/deliver` | Entregar |
| `POST` | `/parcels/:id/cancel` | Cancelar |
| `POST` | `/parcels/:id/pay` | Registrar pago externo |

Estados: `registered → in_transit → arrived → delivered`; laterales `cancelled`, `lost`, `returned`.

---

## 11. Agentes y Comisiones

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/agents/links` | Crear vínculo |
| `GET` | `/agents/links` | Listar |
| `GET` | `/agents/links/me` | Mi vínculo |
| `PATCH` | `/agents/links/:id` | Editar |
| `DELETE` | `/agents/links/:id` | Revocar |
| `POST` | `/trips/:tripId/agents` | Asignar agente |
| `GET` | `/trips/:tripId/agents` | Agentes del viaje |
| `PATCH` | `/trips/:tripId/agents/:id` | Permisos |
| `DELETE` | `/trips/:tripId/agents/:id` | Remover |
| `GET` | `/agents/me/trips` | Mis viajes |
| `GET` | `/agents/trips/:tripId/subordinates/:userId` | Subordinados |
| `GET` | `/commissions` | Comisiones |
| `GET` | `/commissions/summary` | Resumen |
| `POST` | `/trips/:tripId/settle` | Liquidar cascada |
| `GET` | `/commissions/ledger` | Detalle por beneficiario |

**Regla:** una fila por beneficiario y nivel; `Σ net_retained = comisión total`; asiento en ledger.

---

## 12. Mensajería y Realtime

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/businesses/:businessId/chat/threads` | Hilos |
| `POST` | `/businesses/:businessId/chat/threads` | Crear |
| `GET` | `/chat/threads/:id/messages` | Mensajes |
| `POST` | `/chat/threads/:id/messages` | Enviar |
| `GET` | `/trips/:tripId/messages` | Mensajes del viaje |
| `POST` | `/trips/:tripId/messages` | Enviar |
| `POST` | `/trips/:tripId/messages/:id/ack` | ACK |
| `GET` | `/terminal-alerts` | Alertas |
| `POST` | `/terminal-alerts/:id/ack` | Confirmar |

WebSocket: `wss://api.nexored.app/ws?token=<access_token>`.

Rooms: `business:{id}`, `business:{id}:{role}`, `user:{id}`, `order:{id}`, `trip:{id}`, `thread:{id}`.

Eventos: ver [`ARCHITECTURE.md`](ARCHITECTURE.md) §10.

---

## 13. Notificaciones

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/notifications` | Listar |
| `POST` | `/notifications/:id/read` | Marcar leída |
| `POST` | `/notifications/read-all` | Marcar todas |
| `GET` | `/notifications/preferences` | Preferencias |
| `PATCH` | `/notifications/preferences` | Actualizar |
| `POST` | `/notifications/devices` | Registrar push token |
| `DELETE` | `/notifications/devices/:id` | Eliminar |

Canales: `push`, `sms`, `whatsapp`, `email`, `in_app`.

---

## 14. GPS y Tracking

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/gps/pings` | Enviar ping |
| `POST` | `/gps/pings/batch` | Batch offline |
| `GET` | `/gps/trips/:tripId/live` | Posición actual |
| `GET` | `/gps/trips/:tripId/history` | Historial |
| `GET` | `/gps/nearby` | Unidades cercanas |
| `GET` | `/track/:token` | Tracking público |

**Regla:** el ping se acepta con timestamp del servidor; el del cliente solo se guarda como referencia.

---

## 15. Sync Offline

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/sync/batch` | Enviar lote |
| `GET` | `/sync/changes` | Cambios desde cursor |
| `GET` | `/sync/status` | Estado de sync |
| `GET` | `/offline-pack` | Paquete offline |

### `POST /sync/batch`

```json
{
  "device_id": "dev_01H...",
  "events": [
    {
      "client_sync_id": "uuid",
      "entity_type": "booking",
      "entity_id": "uuid",
      "operation": "create",
      "payload": {},
      "device_timestamp": "2026-12-02T14:00:00Z"
    }
  ]
}
```

Respuesta:

```json
{
  "data": {
    "accepted": ["uuid"],
    "duplicates": ["uuid"],
    "rejected": [
      { "client_sync_id": "uuid", "code": "FORBIDDEN_SCOPE", "message": "..." }
    ],
    "server_cursor": "opaque"
  }
}
```

**Reglas:** dedup por `client_sync_id`; tenancy derivada del token; finanzas solo como intención.

---

## 16. Reviews

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/reviews` | Crear rating |
| `GET` | `/reviews/me` | Mis ratings |
| `GET` | `/reviews/target/:type/:id` | Ratings de un objetivo |
| `GET` | `/reviews/summary/:type/:id` | Resumen |

Solo califica quien abordó. Ventana 48 h. Unique por `(trip, reviewer, target_type, target_id)`.

---

## 17. Storage y PDF

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/storage/uploads` | URL firmada de subida |
| `GET` | `/storage/files/:id` | URL firmada de descarga |
| `DELETE` | `/storage/files/:id` | Eliminar |
| `GET` | `/pdf/tickets/:bookingId` | Boleto |
| `GET` | `/pdf/orders/:orderId` | Orden |
| `GET` | `/pdf/statements/:statementId` | Estado de cuenta |

Validaciones: MIME, tamaño, extensión, antivirus, WebP para imágenes.

---

## 18. Reportes y Admin

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/reports/dashboard` | KPIs |
| `GET` | `/reports/sales` | Ventas |
| `GET` | `/reports/commissions` | Comisiones |
| `GET` | `/reports/occupancy` | Ocupación |
| `GET` | `/reports/cash` | Caja |
| `GET` | `/reports/export` | CSV/PDF |
| `GET` | `/admin/disputes` | Disputas |
| `POST` | `/admin/disputes/:id/resolve` | Resolver |
| `GET` | `/admin/flags` | Feature flags |
| `PATCH` | `/admin/flags/:key` | Cambiar flag |
| `GET` | `/admin/audit` | Auditoría |
| `GET` | `/admin/health` | Salud operativa |

**Regla:** admin requiere rol `platform` + MFA.

---

## 19. Feature Flags

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/flags` | Flags efectivos |
| `GET` | `/flags/:key` | Detalle |
| `PATCH` | `/admin/flags/:key` | Actualizar |

---

## 20. Plataforma

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/health/live` | Liveness |
| `GET` | `/health/ready` | Readiness (DB, Redis, storage) |
| `GET` | `/health/startup` | Startup |
| `GET` | `/version` | Versión y commit |
| `GET` | `/metrics` | Métricas en formato Prometheus (interno, scrapeado por vmagent) |

`/metrics` no se expone públicamente; solo a la red de observabilidad.

---

## 21. Matriz de Errores de Dominio

| `code` | HTTP | Significado |
|---|---|---|
| `AUTH_INVALID_CREDENTIALS` | 401 | Login fallido |
| `AUTH_TOKEN_EXPIRED` | 401 | Access token expirado |
| `REFRESH_TOKEN_REUSED` | 401 | Reuso detectado |
| `TENANT_FORBIDDEN` | 403 | Sin membresía |
| `SCOPE_FORBIDDEN` | 403 | Scope insuficiente |
| `RESOURCE_NOT_FOUND` | 404 | No existe o cross-tenant |
| `ORDER_INVALID_TRANSITION` | 409 | State machine |
| `ORDER_QR_INVALID` | 409 | QR inválido/expirado |
| `IDEMPOTENCY_KEY_REUSED` | 409 | Body distinto |
| `LEDGER_UNBALANCED` | 422 | Débitos ≠ créditos |
| `LEDGER_PERIOD_CLOSED` | 422 | Período cerrado |
| `PAYMENT_EVIDENCE_REQUIRED` | 422 | Sin comprobante |
| `PAYMENT_ALREADY_CONFIRMED` | 409 | Doble confirmación |
| `CURRENCY_MISMATCH` | 422 | Monedas distintas |
| `SYNC_DUPLICATE` | 200 | Duplicado aceptado como no-op |
| `SYNC_FORBIDDEN_SCOPE` | 403 | Evento fuera de scope |
| `RATE_LIMITED` | 429 | Límite |

---

## 22. Pendientes de Contrato

- `openapi.yaml` v1 completo (Etapa 0).
- Webhooks salientes para integraciones B2B (Etapa 6).
- USSD gateway (fase posterior).
- Endpoints de copilot (P3).
- Contratos de exportación contable (Etapa 6).

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Principal Engineer — NEXORED
