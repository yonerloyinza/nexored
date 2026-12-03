# NEXORED — Catálogo de Errores

> Códigos, causas y acciones. El formato de respuesta es:
>
> ```json
> { "error": { "code": "CONFLICT", "message": "...", "details": {} } }
> ```

---

## 1. Cómo se Genera el Código

El middleware de errores del backend Go:

1. Si el error es de dominio y trae `code`, lo usa.
2. Si es un error de validación de Gin/`oapi-codegen`, devuelve `VALIDATION_ERROR`.
3. Si es un error de PostgreSQL, se mapea (ver §4).
4. Si es un error de contexto (`deadline exceeded`), devuelve `TIMEOUT`.
5. Error desconocido → `INTERNAL_ERROR`.
6. Todo error incluye `request_id` y, si hay traza, `trace_id`.

---

## 2. Errores HTTP Generales

| HTTP | `code` | Cuándo | Acción del cliente |
|------|--------|--------|--------------------|
| 400 | `BAD_REQUEST` | Request malformado, archivo inválido | Corregir payload |
| 400 | `VALIDATION_ERROR` | Parámetros de query inválidos | Corregir parámetros |
| 401 | `UNAUTHORIZED` | Sin token, token expirado, refresh inválido | Re-login o refresh |
| 403 | `FORBIDDEN` | Sin membresía, rol o scope | No reintentar |
| 404 | `NOT_FOUND` | Recurso inexistente o cross-tenant | Verificar ID |
| 409 | `CONFLICT` | Transición inválida, unique, estado | Refrescar estado |
| 422 | `UNPROCESSABLE_ENTITY` | Regla de negocio violada | Corregir datos |
| 429 | `RATE_LIMITED` | Rate limit | Esperar |
| 500 | `INTERNAL_ERROR` | Error no controlado | Reintentar con backoff |
| 503 | `SERVICE_UNAVAILABLE` | DB/cache caídos | Reintentar |
| 504 | `TIMEOUT` | Contexto agotado | Reintentar |

---

## 3. Errores de Dominio

### 3.1 Auth

| `code` | HTTP | Mensaje típico | Causa |
|--------|------|----------------|-------|
| `UNAUTHORIZED` | 401 | `Invalid credentials` | Login fallido |
| `UNAUTHORIZED` | 401 | `Account is deactivated` | `is_active=false` |
| `UNAUTHORIZED` | 401 | `Refresh token not provided` | Sin cookie/header |
| `UNAUTHORIZED` | 401 | `Invalid or expired refresh token` | InsForge rechazó |
| `UNAUTHORIZED` | 401 | `Session expired` | Sin refresh activo |
| `BAD_REQUEST` | 400 | `Too many requests. Please wait before requesting another code.` | > 5 OTP/min |
| `UNAUTHORIZED` | 401 | `Invalid or expired OTP` | Código incorrecto |
| `UNAUTHORIZED` | 401 | `Invalid or expired magic link` | Token inválido |

### 3.2 Tenancy

| `code` | HTTP | Mensaje | Causa |
|--------|------|---------|-------|
| `FORBIDDEN` | 403 | `Business ID is required` | Falta `:businessId` |
| `FORBIDDEN` | 403 | `Not a member of this business` | Sin membresía activa |
| `FORBIDDEN` | 403 | `Not your business` | Recurso de otro tenant |
| `FORBIDDEN` | 403 | `Role not determined` | Guard sin rol |
| `FORBIDDEN` | 403 | `Not an agent of this business` | Agente sin vínculo |

### 3.3 Items

| `code` | HTTP | Mensaje | Causa |
|--------|------|---------|-------|
| `NOT_FOUND` | 404 | `Item not found` | ID inválido o inactivo |
| `BAD_REQUEST` | 400 | `physical_product requires variants array` | `details` incompleto |
| `BAD_REQUEST` | 400 | `ticket_passage requires required_fields array` | `details` incompleto |
| `BAD_REQUEST` | 400 | `restaurant_promo requires benefit_description, daily_cap, commission_type, commission_bps` | `details` incompleto |
| `BAD_REQUEST` | 400 | `Stock adjustments only for physical products` | Tipo incorrecto |
| `CONFLICT` | 409 | `Invalid stock adjustment` | Stock insuficiente |
| `BAD_REQUEST` | 400 | `Cannot change item type` | Update de `type` |
| `CONFLICT` | 409 | `Slug already taken` | Slug duplicado |
| `NOT_FOUND` | 404 | `Invalid referral code` | Código inexistente |

### 3.4 Orders

| `code` | HTTP | Mensaje | Causa |
|--------|------|---------|-------|
| `NOT_FOUND` | 404 | `Order not found` | ID inválido o de otro tenant |
| `CONFLICT` | 409 | `Order must be reserved for cashier pickup scan` | Estado incorrecto |
| `CONFLICT` | 409 | `Order must be paid for courier pickup scan` | Estado incorrecto |
| `CONFLICT` | 409 | `Order must be in_transit for delivery scan` | Estado incorrecto |
| `CONFLICT` | 409 | `Order must be at_counter or reserved (delivery) for payment` | Estado incorrecto |
| `CONFLICT` | 409 | `Order is not a pickup order` | `delivery_type` incorrecto |
| `CONFLICT` | 409 | `Order is not a delivery order` | `delivery_type` incorrecto |
| `CONFLICT` | 409 | `Invalid QR code` | Token no coincide |
| `CONFLICT` | 409 | `Amount received does not match final price` | Pago incorrecto |
| `FORBIDDEN` | 403 | `Invalid scan type for role` | Rol no puede escanear |
| `FORBIDDEN` | 403 | `Only cashiers can process payments` | Rol incorrecto |
| `FORBIDDEN` | 403 | `Only couriers can perform delivery scan` | Rol incorrecto |
| `FORBIDDEN` | 403 | `Not authorized to cancel this order` | Sin permiso |
| `FORBIDDEN` | 403 | `Cannot cancel another customer order` | Sin permiso |

### 3.5 Ledger y Pagos

| `code` | HTTP | Mensaje | Causa |
|--------|------|---------|-------|
| `LEDGER_ACCOUNT_NOT_FOUND` | 404 | `Ledger account not found` | Cuenta inexistente o de otro actor |
| `LEDGER_CURRENCY_MISMATCH` | 422 | `Currency mismatch` | Monedas distintas |
| `LEDGER_UNBALANCED` | 422 | `Transaction is not balanced` | Débitos ≠ créditos |
| `LEDGER_PERIOD_CLOSED` | 422 | `Period is closed` | Movimiento en período cerrado |
| `LEDGER_ENTRY_IMMUTABLE` | 409 | `Ledger entries are append-only` | Intento de UPDATE/DELETE |
| `LEDGER_REVERSAL_INVALID` | 409 | `Transaction cannot be reversed` | Ya reversada o estado inválido |
| `PAYMENT_EVIDENCE_REQUIRED` | 422 | `Payment evidence is required` | Sin comprobante |
| `PAYMENT_ALREADY_CONFIRMED` | 409 | `Payment is already confirmed` | Doble confirmación |
| `PAYMENT_NOT_CONFIRMABLE` | 409 | `Payment cannot be confirmed` | Estado incorrecto |
| `PAYMENT_PAYER_EQUALS_PAYEE` | 422 | `Payer and payee must differ` | Misma cuenta |
| `DISCOUNT_REASON_REQUIRED` | 422 | `Discount reason is required` | Sin motivo |
| `DISCOUNT_NOT_AUTHORIZED` | 403 | `Not authorized to grant discount` | Sin permiso |
| `PERIOD_REOPEN_FORBIDDEN` | 403 | `Only platform admins can reopen a period` | Sin rol |
| `CASH_CLOSING_ALREADY_CLOSED` | 409 | `Cash closing is already closed` | Doble cierre |

### 3.6 Chat

| `code` | HTTP | Mensaje | Causa |
|--------|------|---------|-------|
| `NOT_FOUND` | 404 | `Chat thread not found` | Hilo inexistente |
| `FORBIDDEN` | 403 | `Not a participant in this chat` | Sin acceso |
| `FORBIDDEN` | 403 | `Only owners can send broadcasts` | Rol incorrecto |

### 3.7 Agent Landings

| `code` | HTTP | Mensaje | Causa |
|--------|------|---------|-------|
| `NOT_FOUND` | 404 | `Landing not found` | Slug inválido |
| `NOT_FOUND` | 404 | `Landing page not found` | Slug inválido |
| `NOT_FOUND` | 404 | `Appointment not found` | ID inválido |
| `FORBIDDEN` | 403 | `Not your landing` | Landing de otro agente |
| `CONFLICT` | 409 | `Appointment is not pending` | Estado incorrecto |
| `CONFLICT` | 409 | `Appointment cannot be cancelled` | Estado incorrecto |

### 3.8 Storage

| `code` | HTTP | Mensaje | Causa |
|--------|------|---------|-------|
| `BAD_REQUEST` | 400 | `No file provided` | Falta `file` |
| `BAD_REQUEST` | 400 | `Invalid image format. Allowed: JPEG, PNG, WebP, GIF` | MIME no permitido |
| `BAD_REQUEST` | 400 | `Invalid document format. Allowed: PDF, JPEG, PNG, WebP` | MIME no permitido |

---

## 4. Errores de PostgreSQL

| SQLSTATE | `code` | HTTP | Significado |
|----------|--------|------|-------------|
| `23505` | `CONFLICT` | 409 | Unique constraint |
| `23503` | `CONFLICT` | 409 | FK inexistente o en uso |
| `23514` | `VALIDATION_ERROR` | 400 | Check constraint |
| `40001` | `CONFLICT` | 409 | Serialization failure; reintentar |
| `40P01` | `CONFLICT` | 409 | Deadlock; reintentar |
| `57014` | `TIMEOUT` | 504 | Query cancelada |
| Otro | `DATABASE_ERROR` | 500 | Error de base de datos |

> No expongas el SQLSTATE ni el nombre de la tabla al cliente. El `code` público es el de esta tabla.

---

## 5. Errores de Validación (422)

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": {
      "customer_phone": ["customer_phone must be a string"],
      "items": ["items should not be empty"]
    },
    "request_id": "req_01H..."
  }
}
```

- `details` es un mapa campo → lista de mensajes.
- No incluyas el valor recibido (puede ser PII).
- El cliente debe resaltar los campos.

---

## 6. Errores de WebSocket

El hub WebSocket no usa el middleware HTTP. Convención:

```json
{
  "event": "error",
  "data": { "code": "FORBIDDEN", "message": "Not a participant in this chat" }
}
```

| `code` | Causa |
|--------|-------|
| `UNAUTHORIZED` | Token ausente/inválido en handshake |
| `FORBIDDEN` | Sin membresía en el negocio |
| `NOT_FOUND` | Hilo/orden inexistente |
| `VALIDATION_ERROR` | Payload inválido |

---

## 7. Reglas de Mensajes

- Español para el usuario final; inglés para logs internos.
- No expongas stack traces, SQL ni nombres de tablas.
- No incluyas PII en el mensaje.
- Un error debe decir **qué pasó** y **qué hacer**.
- Los códigos son estables; los mensajes pueden cambiar.

---

## 8. Agregar un Código

1. Define el `code` en `packages/shared-types` si el cliente lo consume.
2. Créalo como error tipado en `internal/platform/errors`.
3. Agrégalo a este catálogo.
4. Agrega un test que verifique el `code`.
5. Actualiza el cliente si necesita un mensaje específico.

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Backend Lead — NEXORED
