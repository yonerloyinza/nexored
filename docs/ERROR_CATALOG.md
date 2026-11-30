# NEXORED — Catálogo de Errores

> Códigos, causas y acciones. El formato de respuesta es:
>
> ```json
> { "error": { "code": "CONFLICT", "message": "...", "details": {} } }
> ```

---

## 1. Cómo se Genera el Código

`HttpExceptionFilter`:

1. Si la excepción trae `code` en el response, lo usa.
2. Si no, usa el nombre de la excepción sin `Exception`, en mayúsculas:
   - `ForbiddenException` → `FORBIDDEN`
   - `NotFoundException` → `NOT_FOUND`
   - `ConflictException` → `CONFLICT`
   - `UnauthorizedException` → `UNAUTHORIZED`
   - `BadRequestException` → `BAD_REQUEST`
3. Errores Prisma se mapean (ver §4).
4. `ZodError` → `VALIDATION_ERROR` con `details` por campo.
5. Error desconocido → `INTERNAL_ERROR`.

---

## 2. Errores HTTP Generales

| HTTP | `code` | Cuándo | Acción del cliente |
|------|--------|--------|--------------------|
| 400 | `BAD_REQUEST` | Request malformado, archivo inválido | Corregir payload |
| 400 | `VALIDATION_ERROR` | Query Prisma inválida | Corregir parámetros |
| 401 | `UNAUTHORIZED` | Sin token, token expirado, refresh inválido | Re-login o refresh |
| 403 | `FORBIDDEN` | Sin membresía o rol | No reintentar |
| 404 | `NOT_FOUND` | Recurso inexistente | Verificar ID |
| 409 | `CONFLICT` | Transición inválida, unique, estado | Refrescar estado |
| 422 | `VALIDATION_ERROR` | DTO inválido (`ValidationPipe`) | Corregir campos marcados |
| 429 | `THROTTLER` | Rate limit | Esperar |
| 500 | `INTERNAL_ERROR` | Error no controlado | Reintentar con backoff |
| 503 | `SERVICE_UNAVAILABLE` | DB/cache caídos | Reintentar |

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
| `BAD_REQUEST` | 400 | `PHYSICAL_PRODUCT requires variants array` | `details` incompleto |
| `BAD_REQUEST` | 400 | `TICKET_PASSAGE requires required_fields array` | `details` incompleto |
| `BAD_REQUEST` | 400 | `RESTAURANT_PROMO requires benefit_description, daily_cap, commission_type, commission_value` | `details` incompleto |
| `BAD_REQUEST` | 400 | `Stock adjustments only for physical products` | Tipo incorrecto |
| `CONFLICT` | 409 | `Invalid stock adjustment` | Stock insuficiente |
| `BAD_REQUEST` | 400 | `Cannot change item type` | Update de `type` |
| `CONFLICT` | 409 | `Slug already taken` | Slug duplicado |
| `NOT_FOUND` | 404 | `Invalid referral code` | Código inexistente |

### 3.4 Orders

| `code` | HTTP | Mensaje | Causa |
|--------|------|---------|-------|
| `NOT_FOUND` | 404 | `Order not found` | ID inválido o de otro tenant |
| `CONFLICT` | 409 | `Order must be RESERVED for cashier pickup scan` | Estado incorrecto |
| `CONFLICT` | 409 | `Order must be PAID for courier pickup scan` | Estado incorrecto |
| `CONFLICT` | 409 | `Order must be IN_TRANSIT for delivery scan` | Estado incorrecto |
| `CONFLICT` | 409 | `Order must be AT_COUNTER or RESERVED (delivery) for payment` | Estado incorrecto |
| `CONFLICT` | 409 | `Order is not a pickup order` | `delivery_type` incorrecto |
| `CONFLICT` | 409 | `Order is not a delivery order` | `delivery_type` incorrecto |
| `CONFLICT` | 409 | `Invalid QR code` | Token no coincide |
| `CONFLICT` | 409 | `Amount received does not match final price` | Pago incorrecto |
| `FORBIDDEN` | 403 | `Invalid scan type for role` | Rol no puede escanear |
| `FORBIDDEN` | 403 | `Only cashiers can process payments` | Rol incorrecto |
| `FORBIDDEN` | 403 | `Only couriers can perform delivery scan` | Rol incorrecto |
| `FORBIDDEN` | 403 | `Not authorized to cancel this order` | Sin permiso |
| `FORBIDDEN` | 403 | `Cannot cancel another customer order` | Sin permiso |

### 3.5 Wallet y Settlements

| `code` | HTTP | Mensaje | Causa |
|--------|------|---------|-------|
| `NOT_FOUND` | 404 | `Wallet not found` | Sin wallet para la divisa |
| `FORBIDDEN` | 403 | `Not your wallet` | Wallet de otro usuario |
| `FORBIDDEN` | 403 | `Wallet not in this business` | Tenant incorrecto |
| `CONFLICT` | 409 | `Insufficient wallet balance` | Saldo total insuficiente |
| `CONFLICT` | 409 | `Insufficient available balance` | `balance - held` insuficiente |
| `CONFLICT` | 409 | `Insufficient held balance` | Retenido insuficiente |
| `BAD_REQUEST` | 400 | `Invalid wallet type for settlement` | Tipo incorrecto |
| `FORBIDDEN` | 403 | `Not your settlement` | Settlement de otro |
| `FORBIDDEN` | 403 | `Only owners can mark settlements as paid` | Rol incorrecto |
| `CONFLICT` | 409 | `Settlement is not in REQUESTED status` | Estado incorrecto |
| `CONFLICT` | 409 | `Settlement is not in MARKED_PAID status` | Estado incorrecto |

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

## 4. Errores Prisma

| Prisma | `code` | HTTP | Significado |
|--------|--------|------|-------------|
| `P2002` | `CONFLICT` | 409 | Unique constraint |
| `P2003` | `NOT_FOUND` | 404 | FK inexistente |
| `P2025` | `NOT_FOUND` | 404 | Registro no encontrado |
| `P2000` | `VALIDATION_ERROR` | 400 | Valor demasiado largo |
| Otro | `DATABASE_ERROR` | 500 | Error de base de datos |

> El mapeo de `P2003` a 404 es discutible (podría ser 409). No cambies el contrato sin actualizar a los clientes.

---

## 5. Errores de Validación (422)

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": {
      "customerPhone": ["customerPhone must be a string"],
      "items": ["items should not be empty"]
    }
  }
}
```

- `details` es un mapa campo → lista de mensajes.
- No incluyas el valor recibido (puede ser PII).
- El cliente debe resaltar los campos.

---

## 6. Errores de WebSocket

El gateway no usa el filtro HTTP. Convención propuesta (no implementada):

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
2. Lánzalo con `new HttpException({ code, message }, status)`.
3. Agrégalo a este catálogo.
4. Agrega un test que verifique el `code`.
5. Actualiza el cliente si necesita un mensaje específico.

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Backend Lead — NEXORED
