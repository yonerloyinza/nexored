# NEXORED — Seguridad y Auditoría

> Modelo de amenazas, aislamiento multi-tenant, autenticación, RBAC, controles financieros y respuesta a incidentes.
>
> **Regla:** este documento describe el estado real. Lo marcado como `Pendiente` no debe asumirse implementado.

---

## 1. Activos y Modelo de Amenazas

### 1.1 Activos críticos

| Activo | Impacto si se compromete |
|--------|--------------------------|
| `orders` / `order_events` | Fraude financiero, pérdida de auditabilidad |
| `wallets` / `wallet_transactions` | Robo de saldo, inflación de comisiones |
| `settlements` | Pago duplicado o a beneficiario incorrecto |
| `commission_ledger` | Comisiones infladas o atribuidas a otro agente |
| PII de clientes/pasajeros | Exposición de teléfonos, documentos, direcciones |
| Tokens de sesión | Suplantación de identidad |
| `trips` / `bookings` | Exposición de ubicación y datos de pasajeros |

### 1.2 Amenazas principales

| # | Amenaza | Vector | Control |
|---|---------|--------|---------|
| T1 | Acceso cruzado entre negocios | `businessId` manipulado | Guard + filtro por `business_id`; RLS pendiente |
| T2 | Acceso cruzado entre operadores | `tripId`/`driverId` manipulado | Filtro por `driver_id`; módulo pendiente |
| T3 | Doble cobro / doble settlement | Reintentos, concurrencia | Idempotencia + transacción; locks pendientes |
| T4 | QR reutilizado | Replay de scan | Estado de la orden + `409` |
| T5 | Escalada de rol | `role` en body | Rol desde membresía, no desde body |
| T6 | Robo de token | XSS, logs, storage inseguro | Cookie HttpOnly / SecureStore; PWA usa `localStorage` (deuda) |
| T7 | Fuerza bruta OTP | Reintentos | 5/min + 5 intentos |
| T8 | Suplantación de tenant en WebSocket | Namespace manipulado | Validación de membresía; namespace literal (deuda) |
| T9 | Comisión inflada | `comm_value` manipulable | Ledger + auditoría; validación pendiente |
| T10 | Exposición de PII en transporte | Consultas sin jerarquía | `get_subordinate_agents()` pendiente |

---

## 2. Autenticación

### 2.1 Proveedor canónico: InsForge

- **InsForge Auth** es el proveedor primario: email/password, OTP, magic links y OAuth según configuración.
- **No se usa Ory Kratos.** Cualquier referencia a Kratos es obsoleta.
- El backend tiene un adaptador (`apps/backend/src/insforge/`) que habla con la API de InsForge.

### 2.2 Fallback local

`AuthService.login()` intenta InsForge primero. Si falla, usa `localLogin()`:

1. Busca `users` por email o teléfono.
2. Verifica `password_hash` con **Argon2id**.
3. Rechaza usuarios inactivos.
4. Genera tokens locales.

**Limitaciones reales:**

| Aspecto | Estado |
|---------|--------|
| Fallback de login | ✅ Implementado |
| Fallback de refresh | ❌ **No implementado**: `refresh()` solo llama a InsForge y lanza `401` si falla |
| Fallback de OTP | ✅ `generateLocalOtp` / `verifyLocalOtp` (solo desarrollo) |
| Registro de evento de seguridad del fallback | 🟡 Solo log; no escribe `security_events` |

> El fallback debe registrarse como evento de seguridad y no silenciarse. Hoy no se persiste.

### 2.3 Tokens

| Token | TTL | Almacenamiento | Estado |
|-------|-----|----------------|--------|
| Access JWT | 15 min (`JWT_ACCESS_TTL`) | Cliente en memoria / `localStorage` (PWA) | 🟡 |
| Refresh | 7 días (`JWT_REFRESH_TTL`) | Cookie HttpOnly (web) o SecureStore (mobile) | 🟡 |
| Refresh en DB | — | `refresh_tokens.token_hash` (Argon2) | ✅ |

**Hallazgos críticos:**

1. **El refresh token se firma con el mismo secreto que el access token.** `generateTokens()` usa `JwtModule` (secret `JWT_SECRET`) para ambos. `JWT_REFRESH_SECRET` está en `.env.example` pero **no se usa en el código**. Consecuencia: un refresh token robado es aceptado como access token válido por 7 días.
2. **El refresh token no se busca por hash.** `refresh()` revoca todos los tokens activos y emite uno nuevo, pero nunca compara el token presentado contra `token_hash`. La rotación no detecta reutilización.
3. **`JwtStrategy.validate()` exige que exista al menos un refresh token activo** en cada request. Esto agrega una query por request y acopla la validez del access token a la sesión de refresh.
4. **La cookie no se limpia en refresh fallido.** Si InsForge rechaza, la cookie vieja permanece.

**Fix requerido:** firmar refresh con `JWT_REFRESH_SECRET`, verificar hash, detectar reutilización (revocar familia), y separar la validación de access de la existencia de refresh.

### 2.4 Refresh

`POST /api/v1/auth/refresh`:

- Lee `req.cookies.refresh_token` o `req.headers['x-refresh-token']`.
- **No** acepta `Authorization: Bearer`.
- Rota el token y setea cookie nueva.

> **CORS:** `main.ts` permite `Content-Type`, `Authorization`, `Idempotency-Key`, pero **no** `x-refresh-token`. Un cliente web que use el header será bloqueado por el navegador; debe usar la cookie. Corregir la allowlist.

### 2.5 OTP

| Regla | Valor | Implementación |
|-------|-------|----------------|
| Longitud | 4 dígitos | `generateLocalOtp` |
| Solicitudes | 5/min por identificador | `otp_verifications.count` |
| Intentos | 5 por código | `max_attempts` |
| TTL | 5 min (InsForge) | `expiresIn` |
| Hash | Argon2 | `code_hash` |
| Propósitos | `login`, `history_access`, `phone_change` | Enum en DTO |

- InsForge entrega SMS/email. `requestOtp` fuerza `channel: 'sms'` incluso si el identificador es email; es deuda.
- El fallback local genera el código y lo devuelve en logs de desarrollo; **nunca** debe usarse en producción.

### 2.6 Magic link

- `AuthService.requestMagicLink(email)` y `verifyMagicLink(token)` existen.
- **No hay endpoints HTTP** para solicitarlo o verificarlo.
- El magic link de órdenes (`orders.magic_link_token`) tiene TTL (`magic_link_expires`) y se consume vía `GET /public/tickets/:qrToken`.
- TTL documentado: 24 h, un solo uso por orden. La unicidad la garantiza el estado de la orden, no una tabla de consumos.

---

## 3. Autorización

### 3.1 RBAC

| Rol | Alcance |
|-----|---------|
| `OWNER` | CRUD negocio, miembros, catálogo, wallets, settlements, broadcast |
| `CASHIER` | Órdenes: scan, cobro, cancelación; lectura de ítems |
| `AGENT` | Marketplace, referrals, órdenes propias, wallet comisión, chat, landings |
| `COURIER` | Rutas, scan pickup/deliver, wallet cash, chat |

- El rol se resuelve **por negocio** (`business_members.role`).
- `CUSTOMER` y `SYSTEM` **no** son roles Prisma. No los uses en `@Roles(...)` ni en `business_members`.

### 3.2 Orden de guards

```ts
@UseGuards(JwtAuthGuard, BusinessScopeGuard, RolesGuard)
```

1. `JwtAuthGuard`: valida el access token y carga el usuario con membresías.
2. `BusinessScopeGuard`: valida que el usuario pertenezca al `:businessId` del path y setea `request.businessId`, `request.userRole`, `request.businessMembership`.
3. `RolesGuard`: evalúa `@Roles(...)` contra `request.userRole`.

**Deuda en `BusinessScopeGuard`:**

- Lee `businessId` de `request.params`, `request.body` y `request.query`. La fuente correcta es **solo** el path.
- Usa `console.log("GUARD: businessId=...")` en producción.
- Llama a `prismaExtension.setBusinessId(businessId)`, que es un singleton (race conditions).

### 3.3 Matriz de endpoints sensibles

| Endpoint | Roles | Validación adicional |
|----------|-------|----------------------|
| `POST /businesses/:id/items` | `OWNER` | Membresía |
| `POST /businesses/:id/orders` | `AGENT`, `OWNER` | Stock, referido |
| `POST /orders/:id/scan` | `CASHIER`, `COURIER` | QR + estado + delivery type |
| `POST /orders/:id/pay` | `CASHIER` | Estado |
| `POST /orders/:id/deliver` | `COURIER` | QR + estado |
| `POST /wallets/settlements` | `AGENT`, `COURIER` | Saldo disponible |
| `POST /settlements/:id/mark-paid` | `OWNER` | Estado `REQUESTED` |
| `POST /settlements/:id/confirm` | `AGENT`, `COURIER` | Ser el solicitante |
| `POST /chat/broadcast` | `OWNER` | Membresía |

> El controlador de settlements valida el rol, pero la verificación de que el `confirmer` sea el `requester` está en `SettlementService`. Debe cubrirse con tests.

---

## 4. Aislamiento Multi-Tenant

### 4.1 SaaS (`business_id`)

Capas:

1. **Path**: `:businessId` es la única fuente de verdad.
2. **Guard**: membresía activa.
3. **Servicio**: toda query incluye `business_id`.
4. **Extensión Prisma**: diseñada para inyectar el filtro. **No operativa** porque `PrismaService` ignora el retorno de `$extends`.
5. **RLS**: **no implementada**.

**Estado real:**

| Capa | Estado |
|------|--------|
| Filtro en servicios | ✅ |
| Guard de membresía | ✅ (con deuda) |
| Extensión Prisma | 🔴 Ignorada |
| Contexto por request | 🔴 Singleton con race condition |
| RLS PostgreSQL | 🔲 No existe |

### 4.2 Transporte (`driver_id`)

- Las tablas de transporte **no tienen `business_id`**.
- El scope se resuelve por `trips.driver_id` y, para agentes, por `agent_network_links` / `trip_agent_permissions`.
- **No hay módulo REST** que aplique este filtro todavía. Cuando se implemente, el guard debe validar `driver_id` o la relación agente↔chofer.

### 4.3 RLS objetivo

No hay políticas en `prisma/migrations`. El diseño objetivo:

```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON orders
  USING (business_id = current_setting('app.current_business_id')::uuid);
```

Requisitos para que funcione:

1. Rol de aplicación sin `BYPASSRLS`.
2. `SET LOCAL app.current_business_id = '<uuid>'` dentro de la transacción.
3. `FORCE ROW LEVEL SECURITY` si el owner de las tablas es el mismo usuario de la app.
4. Tests que intenten acceso cruzado y esperen 0 filas.

> **No se ha ejecutado `REVOKE`, no hay triggers de inmutabilidad y no hay `FORCE ROW LEVEL SECURITY`.** Son controles pendientes, no implementados.

---

## 5. Controles Financieros

### 5.1 Inmutabilidad

- `orders`, `order_events`, `wallets`, `wallet_transactions`, `settlements`, `commission_ledger`: **sin UPDATE/DELETE**.
- Los cambios de estado pasan por `OrderStateMachine` y generan `OrderEvent`.
- **No hay triggers** que bloqueen UPDATE/DELETE a nivel de base de datos. La regla es de aplicación.

### 5.2 Dinero

- Todos los montos son `Int` en **unidades menores**. No se usa `bigint` ni `Decimal`.
- `Int` de PostgreSQL es 32 bits: el máximo es ~2.147 millones en unidades menores (≈ 21.474,83 en una divisa con 2 decimales). Para montos mayores se requiere migrar a `BigInt`. **No hay validación de overflow** en los servicios.
- Prohibido `Float`/`Decimal` para dinero. `ReputationScore` usa `float` porque son tasas, no montos.

### 5.3 Concurrencia

- `OrdersService`, `OrderStateMachine`, `ItemsService`, `WalletService` y `SettlementService` usan `prisma.$transaction`.
- **No hay `SELECT ... FOR UPDATE` ni `pessimistic_write`.** La verificación de saldo/stock es check-then-update bajo `READ COMMITTED`, por lo que dos requests concurrentes pueden pasar la validación y sobre-girar.
- **Fix requerido:** lock pesimista (`SELECT ... FOR UPDATE`) o `UPDATE ... WHERE balance >= amount` atómico, más constraint de saldo no negativo.

### 5.4 Idempotencia

- `wallet_transactions.idempotency_key` es unique: evita duplicar movimientos de wallet.
- `bookings.client_sync_id`, `parcels.client_sync_id`, `trip_messages.client_sync_id`: unique para sync offline.
- **No hay** tabla global `idempotency_keys` ni deduplicación de `Idempotency-Key` en órdenes, pagos o settlements.
- Un reintento de `POST /orders` puede crear dos órdenes.

### 5.5 Settlements

- Dual confirmation: `REQUESTED → MARKED_PAID → CONFIRMED`.
- `mark-paid` solo `OWNER`; `confirm` solo `AGENT`/`COURIER`.
- `dispute` deja el monto retenido hasta resolución.
- Cada transición escribe `security_events`.
- **Deuda:** `holdAmount` mueve `balance` y `held_balance` a la vez; ver `AGENTS.md` §11.

---

## 6. Validación de Entrada

| Control | Estado |
|---------|--------|
| `ValidationPipe` global (`whitelist`, `forbidNonWhitelisted`, `transform`) | ✅ |
| Errores de validación → 422 | ✅ |
| DTOs con `class-validator` | 🔴 Tipos inline, sin decoradores |
| Zod en `packages/shared-types` | 🟡 Existe, no se usa en todos los controllers |
| Validación de `details` JSON por tipo de ítem | 🔲 |
| Sanitización de HTML en chat | 🔲 |
| Límite de tamaño de body | 🟡 `express.json` por defecto (100 kb) |
| Validación de `take` máximo | 🔲 Sin tope |

---

## 7. CORS, Headers y Rate Limiting

### 7.1 CORS

```ts
app.enableCors({
  origin: [frontendUrl, 'http://localhost:3001', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Idempotency-Key'],
});
```

- Allowlist explícita: **no** hay `origin: '*'` en HTTP.
- **Falta `x-refresh-token`** en `allowedHeaders`.
- En producción, `frontendUrl` debe ser el dominio real; no agregues comodines.

### 7.2 WebSocket

- `ChatGateway` y `RealtimeGateway` usan `cors: { origin: '*', credentials: true }`.
- **Esto es inválido e inseguro en producción.** Los navegadores rechazan `credentials: true` con `*`; y si se relaja, permite cualquier origen.
- Fix: allowlist explícita y namespace/room validado.

### 7.3 Headers

- `helmet` habilitado.
- CSP deshabilitada en desarrollo; en producción usa la configuración por defecto.
- `crossOriginEmbedderPolicy: false` para permitir assets.

### 7.4 Rate limiting

- `ThrottlerModule` global: **100 requests/minuto** por IP.
- OTP: 5/min adicional en el servicio.
- WebSocket: sin límite.
- Nginx: límites adicionales en el reverse proxy (ver `nginx.conf`).

---

## 8. Almacenamiento y PII

### 8.1 Storage

- RustFS (S3-compatible) por defecto; Cloudflare R2 opcional.
- Imágenes se convierten a WebP con Sharp.
- Documentos: PDF/imagen, máximo 10 MB.
- URLs firmadas con TTL de 1 h para documentos sensibles.

### 8.2 PII

| Dato | Dónde vive | Protección |
|------|------------|------------|
| Teléfono/email | `users`, `orders.customer_phone`, `bookings.passenger_phone` | Sin cifrar en DB; acceso por rol |
| Documentos de pasajero | `order_items.passenger_data` (JSON) | Sin cifrar; storage con signed URL |
| Dirección de entrega | `orders.delivery_address` | Sin cifrar |
| Ubicación GPS | `trips.current_lat/lng`, `trip_events` | Sin cifrar |
| Tokens | `refresh_tokens.token_hash` | Argon2 |
| Evidencia de settlement | `settlements.evidence_url` | Signed URL |

> **No hay cifrado a nivel de columna (pgcrypto) implementado.** La clasificación y retención están en [`DATA_CLASSIFICATION.md`](DATA_CLASSIFICATION.md).

### 8.3 Logs

- `console.log` está prohibido en producción; `BusinessScopeGuard` lo usa (deuda).
- No loguees tokens, códigos OTP, `password_hash` ni PII completa.
- El `HttpExceptionFilter` loguea stack traces de errores no controlados; no los expone al cliente.

---

## 9. Auditoría

### 9.1 `order_events`

- Registra cada transición: `from_status`, `to_status`, `actor_id`, `actor_role`, `metadata`, `device_timestamp`.
- **No es actualizable por diseño**, pero no hay trigger que lo impida.
- La expiración TTL usa un actor inválido (`'system'`), lo que rompe la FK lógica y el tipo UUID.

### 9.2 `security_events`

Se escriben desde `SettlementService`:

- `settlement_requested`
- `settlement_marked_paid`
- `settlement_confirmed`
- `settlement_disputed`
- `settlement_cancelled`

**No se escriben** para:

- Login fallido / fallback local
- Cambios de rol
- Accesos denegados por guard
- Rotación de refresh token
- Intentos de acceso cruzado

### 9.3 `stock_events`

Registra `change`, `reason`, `previous_qty`, `new_qty`, `reference_id`. Se usa en reservas, ventas, liberaciones y ajustes manuales.

### 9.4 `commission_ledger`

Ledger separado para transporte. Registra `gross_commission`, `ceded_to_subagents`, `net_retained`, `settlement_status`. **No se mezcla con `wallet_transactions`.**

---

## 10. Escenarios de Fraude y Controles

| Escenario | Control actual | Gap |
|-----------|----------------|-----|
| Agente crea orden y se auto-comisiona | `commission_amount` congelado; wallet separada | Sin validación de referido en todos los casos |
| Cajero marca pagada una orden sin cobrar | Estado + evento | Sin conciliación de caja |
| Courier entrega sin QR | `deliver` exige QR válido | PIN no validado |
| Settlement duplicado | `idempotency_key` en wallet tx | Sin idempotencia en el endpoint |
| Owner marca pagado y no paga | Dual confirmation | Disputa manual |
| Agente infla comisión | Ledger + `trip_agent_permissions` | Validación de límites pendiente |
| Pasajero vende cupo a otro | `ticket_code` unique | Sin verificación de identidad |
| Replay de scan | Estado de orden | Sin nonce por scan |

---

## 11. Respuesta a Incidentes

### 11.1 Severidades

| Nivel | Ejemplo | SLA |
|-------|---------|-----|
| **P0** | Acceso cruzado entre tenants, fuga de PII, robo de wallet | Contención inmediata; post-mortem en 48 h |
| **P1** | Settlement duplicado, comisión inflada, caída de auth | < 4 h |
| **P2** | Rate limit bypass, error de validación | < 24 h |
| **P3** | Log ruidoso, deuda de documentación | Sprint |

### 11.2 Playbook P0 (acceso cruzado)

1. **Contener:** revocar sesiones (`refresh_tokens.revoked_at`), deshabilitar el endpoint afectado.
2. **Evaluar:** identificar `business_id`/`driver_id` afectados y el rango temporal.
3. **Erradicar:** corregir el filtro/guard; agregar test de regresión.
4. **Recuperar:** restaurar datos si hubo escritura cruzada; notificar a los afectados.
5. **Post-mortem:** causa raíz, acción correctiva, actualización de este documento.

### 11.3 Playbook P0 (token comprometido)

1. Revocar todos los refresh tokens del usuario.
2. Forzar re-login.
3. Revisar `security_events` y logs de acceso.
4. Rotar `JWT_SECRET` si el alcance es global (invalida todas las sesiones).

---

## 12. Checklist de Seguridad por Release

- [ ] Todo endpoint nuevo tiene `JwtAuthGuard` + `BusinessScopeGuard` + `RolesGuard`.
- [ ] Toda query SaaS filtra por `business_id`; toda query de transporte por `driver_id`.
- [ ] Ningún `businessId` se toma del body como fuente de verdad.
- [ ] Los montos son `Int` en unidades menores.
- [ ] Las transiciones de orden pasan por la state machine.
- [ ] Los endpoints mutantes tienen idempotencia (o justificación).
- [ ] No se agregó `console.log`.
- [ ] No se agregó `origin: '*'`.
- [ ] Los tests cubren acceso cruzado y transición inválida.
- [ ] Se actualizó `docs/ERROR_CATALOG.md` si hay códigos nuevos.

---

## 13. Deuda de Seguridad Priorizada

| Prioridad | Problema | Referencia |
|-----------|----------|------------|
| **P0** | Refresh token firmado con el mismo secreto que el access token | §2.3 |
| **P0** | Extensión Prisma multi-tenant ignorada + singleton | §4.1 |
| **P0** | Sin RLS ni triggers de inmutabilidad | §4.3, §5.1 |
| **P1** | `BusinessScopeGuard` acepta `businessId` de body/query | §3.2 |
| **P1** | WebSocket con CORS `*` y namespace literal | §7.2 |
| **P1** | PWA guarda tokens en `localStorage` | §2.3 |
| **P1** | Sin locks en operaciones de saldo/stock | §5.3 |
| **P1** | Sin idempotencia global | §5.4 |
| **P2** | `holdAmount` mueve `balance` y `held_balance` | §5.5 |
| **P2** | `security_events` incompleto | §9.2 |
| **P2** | CORS sin `x-refresh-token` | §7.1 |
| **P2** | `Int` 32 bits sin validación de overflow | §5.2 |
| **P3** | `console.log` en guard | §3.2 |

Plan de corrección: [`AGENTS.md`](../AGENTS.md) §11 y [`ROADMAP.md`](ROADMAP.md).

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Principal Engineer — NEXORED
