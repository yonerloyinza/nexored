# NEXORED — Seguridad y Auditoría

> Modelo de amenazas, aislamiento multi-tenant, autenticación, RBAC, controles financieros y respuesta a incidentes del **backend Go objetivo**.
>
> **Estado:** diseño vigente. El backend Go no está implementado. Los hallazgos del NestJS legado se conservan en §11 como referencia de lo que **no** se debe repetir.

---

## 1. Activos Críticos

| Activo | Impacto si se compromete |
|---|---|
| `ledger_entries` / `ledger_transactions` | Descuadre, fraude, pérdida de confianza |
| `payment_records` | Pago duplicado, evidencia falsa |
| `orders` / `order_events` | Fraude financiero, pérdida de auditabilidad |
| `commission_ledger` | Comisiones infladas o atribuidas a otro agente |
| PII de clientes/pasajeros | Exposición de teléfonos, documentos, direcciones |
| Tokens de sesión | Suplantación de identidad |
| `trips` / `bookings` | Exposición de ubicación y datos de pasajeros |
| Claves Ed25519 | Falsificación de QR offline |

---

## 2. Modelo de Amenazas

| # | Amenaza | Vector | Control |
|---|---|---|---|
| T1 | Acceso cruzado entre negocios | `business_id` manipulado | Guard + RLS + `SET LOCAL` |
| T2 | Acceso cruzado entre operadores | `trip_id`/`driver_id` manipulado | Scope derivado del token |
| T3 | Doble pago / doble asiento | Reintentos, concurrencia | Idempotencia + locks + unique |
| T4 | QR reutilizado | Replay de scan | Estado + `jti` + expiración |
| T5 | Escalada de rol | `role` en body | Rol desde membresía, no body |
| T6 | Robo de token | XSS, logs, storage inseguro | Cookie HttpOnly / SecureStore; CSP |
| T7 | Fuerza bruta OTP | Reintentos | Rate limit + intentos + TTL |
| T8 | Suplantación en WebSocket | Room manipulada | Validación de scope por room |
| T9 | Comisión inflada | `commission_value_minor`/`commission_bps` manipulable | Ledger + validación + auditoría |
| T10 | Exposición de PII en transporte | Consultas sin jerarquía | `get_subordinate_agents()` |
| T11 | Evento offline falso | Payload del cliente | Servidor autoritativo + firma |
| T12 | Evidencia de pago falsa | Upload manipulado | Validación MIME, antivirus, hash |

---

## 3. Autenticación

### 3.1 Proveedor

- **InsForge Auth** es el proveedor primario: email/password, OTP, magic links.
- Verificación de JWT por **JWKS** con caché y rotación.
- **Fallback local argon2id** solo en `APP_ENV=development`; prohibido en staging/producción.

### 3.2 Tokens

| Token | TTL | Almacenamiento | Regla |
|---|---|---|---|
| Access JWT | 15 min | Memoria / SecureStore | Nunca en `localStorage` en producción |
| Refresh | 30 días | Cookie HttpOnly (web) o SecureStore (mobile) | Rotación en cada uso |
| Refresh en DB | — | Hash (nunca claro) | Familia + detección de reuso |

**Reglas:**

1. Refresh firmado con secreto **distinto** al access.
2. Refresh nunca se acepta como Bearer.
3. Reuso ⇒ revocar familia + `security_event`.
4. `X-Device-Id` obligatorio en login y refresh mobile.
5. `logout-all` revoca todas las sesiones.

### 3.3 OTP y magic link

| Regla | Valor |
|---|---|
| Longitud OTP | 6 dígitos |
| Solicitudes | 5/min por identificador |
| Intentos | 5 por código |
| TTL OTP | 5 min |
| Hash | argon2id |
| Magic link | Un solo uso, 24 h |
| Rate limit | Por IP + identificador |

### 3.4 Sesiones y dispositivos

`device_sessions` registra `device_id`, IP, user-agent, familia, expiración y revocación. Permite:

- Cerrar sesión remota.
- Detectar viaje imposible.
- Bloquear dispositivos comprometidos.

---

## 4. Autorización

### 4.1 Roles

| Rol | Alcance |
|---|---|
| `owner` | CRUD negocio, miembros, catálogo, ledger, pagos, reportes |
| `cashier` | Órdenes: scan, cobro, cancelación; lectura de ítems |
| `agent` | Landings, referidos, órdenes propias, comisiones, chat |
| `courier` | Rutas, scan pickup/deliver, caja, chat |
| `driver` | Viajes, manifiesto, cupos, GPS |
| `dispatcher` | Alertas de pedidos, entrega a deliverys |
| `platform` | Admin, disputas, flags, auditoría; requiere MFA |

> **Equivalencias de negocio:** `admin_negocio` = `owner`; `chofer` = `driver`; `despachador` = `dispatcher`; `mensajero` = `courier`. El código y el esquema usan los nombres canónicos en inglés.

### 4.2 Scopes

| Scope | Resolución |
|---|---|
| `business:read/write` | Membresía activa |
| `orders:read/write` | Rol + negocio |
| `ledger:read` | Propietario del recurso o admin |
| `ledger:write` | Servicio interno / owner autorizado |
| `transport:read/write` | `driver_id` o permiso de viaje |
| `admin:*` | Rol `platform` + MFA |

### 4.3 Orden de guards

```
1. Auth middleware (JWT)
2. Rate limit
3. RBAC (rol + scope)
4. Tenant guard (business_id / driver_id / trip_id)
5. RLS (SET LOCAL)
6. Regla de dominio (state machine, ledger)
7. Auditoría
```

**Regla:** `business_id`/`driver_id` en body o query **nunca** autoriza.

### 4.4 Matriz de endpoints sensibles

| Endpoint | Roles | Validación adicional |
|---|---|---|
| `POST /businesses/:id/items` | `owner` | Membresía |
| `POST /businesses/:id/orders` | `agent`, `owner` | Stock, referido |
| `POST /orders/:id/scan` | `cashier`, `courier` | QR + estado + delivery type |
| `POST /orders/:id/pay` | `cashier` | Estado + evidencia |
| `POST /payments` | `owner`, `agent` | Evidencia + idempotencia |
| `POST /payments/:id/confirm` | Acreedor | Ser el beneficiario |
| `POST /ledger/transactions` | `owner` / interno | Balance + período abierto |
| `POST /ledger/transactions/:id/reverse` | `owner` / interno | Motivo + auditoría |
| `POST /periods/:id/close` | `owner` | Sin movimientos pendientes |
| `POST /periods/:id/reopen` | `platform` | Motivo + auditoría |
| `POST /chat/broadcast` | `owner` | Membresía |
| `POST /admin/*` | `platform` | MFA |

---

## 5. Aislamiento Multi-Tenant

### 5.1 Capas

1. **Path/Token:** el scope se deriva del token y del path.
2. **Guard:** membresía o permiso de viaje.
3. **Servicio:** toda query incluye `tenant_id`.
4. **RLS:** política por tabla.
5. **Tests:** acceso cruzado ⇒ 0 filas.

### 5.2 RLS

```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON orders
  USING (business_id = current_setting('app.current_business_id')::uuid);
```

Requisitos:

1. Rol de aplicación sin `BYPASSRLS`.
2. `SET LOCAL app.current_business_id` dentro de la transacción.
3. `FORCE ROW LEVEL SECURITY` si el owner es el mismo usuario.
4. Tests de aislamiento en CI.

### 5.3 Transporte

- `trips.driver_id` es el tenant.
- Agentes: `agent_network_links` + `trip_agent_permissions`.
- `get_subordinate_agents(trip_id, user_id)` para jerarquía.
- El agente no ve finanzas del chofer.

---

## 6. Controles Financieros

### 6.1 Ledger

- **Append-only:** triggers bloquean `UPDATE`/`DELETE` en `ledger_entries`.
- **Balance:** constraint diferido `Σ débitos = Σ créditos`.
- **Reverso:** transacción nueva; la original queda `reversed`.
- **Período cerrado:** rechaza movimientos.
- **Sin conversión:** una moneda por cuenta y transacción.

### 6.2 Dinero

- `BIGINT` en unidad menor.
- Sin `float`/`Decimal` para dinero.
- Validación de overflow en la app y en la DB.
- Redondeo único al final, documentado.

### 6.3 Concurrencia

- `SELECT ... FOR UPDATE` para cupos y saldos.
- `UPDATE ... WHERE available >= amount` atómico.
- Constraints de no-negatividad donde aplique.
- Tests con `-race` y 100 goroutines.

### 6.4 Idempotencia

- `idempotency_keys` global por tenant.
- `request_hash` para detectar body distinto.
- Unique en `ledger_transactions` y `payment_records`.
- Reintento devuelve la misma respuesta.

### 6.5 Evidencia

- Todo pago externo exige comprobante.
- Validación de MIME, tamaño y antivirus.
- Hash del archivo para detectar reemplazo.
- Signed URLs con expiración corta.
- Retención 5 años.

---

## 7. Offline y Sync

- QR firmado **Ed25519**; clave privada solo en servidor.
- `kid` para rotación.
- `jti` y `exp` para replay protection.
- El cliente **nunca** es autoridad de tenancy, precio o comisión.
- Sync dedup por `client_sync_id`.
- Operaciones financieras offline solo como intención.
- Conflictos financieros: servidor gana.

---

## 8. WebSocket

- JWT en handshake.
- Rooms validadas contra scope.
- CORS allowlist.
- Rate limit por conexión y usuario.
- Límite de tamaño y backpressure.
- Sin PII innecesaria en eventos.

---

## 9. Storage y PII

- Bucket privado; acceso solo por signed URL.
- Validación de MIME real (magic bytes), no solo extensión.
- Antivirus en uploads.
- Imágenes a WebP con límite de dimensiones.
- PII cifrada en reposo y backups.
- Logs sin PII.
- Borrado por solicitud con anonimización.

Detalle: [`DATA_CLASSIFICATION.md`](DATA_CLASSIFICATION.md).

---

## 10. Auditoría

| Evento | Tabla | Retención |
|---|---|---|
| Login, logout, refresh reuse | `security_events` | 1 año |
| Scope denegado | `security_events` | 1 año |
| Acción admin | `security_events` | 1 año |
| Cambio de entidad | `change_log` | 90 días |
| Movimiento financiero | `ledger_transactions` | Permanente |
| Pago externo | `payment_records` | 5 años |
| Cierre/reapertura | `period_closes` | Permanente |

**Regla:** la auditoría es append-only y no se puede editar desde la app.

---

## 11. Hallazgos del NestJS Legado (No Repetir)

| # | Hallazgo | Severidad | Regla en Go |
|---|---|---|---|
| 1 | Refresh firmado con secreto de access | P0 | Secreto separado + rotación |
| 2 | Refresh no se compara por hash | P0 | Hash + familia + reuso |
| 3 | Extensión multi-tenant ignorada | P0 | RLS + `SET LOCAL` |
| 4 | Contexto de tenant singleton | P0 | Contexto por request |
| 5 | `holdAmount` descuenta dos veces | P0 | Un solo asiento |
| 6 | Idempotencia con `Date.now()` | P1 | `idempotency_key` persistida |
| 7 | Montos `Int` | P1 | `BIGINT` |
| 8 | Sin locks en saldo/stock | P1 | `FOR UPDATE` / update atómico |
| 9 | `sync` confía en el cliente | P1 | Servidor autoritativo |
| 10 | CORS `*` y namespace literal | P1 | Allowlist + rooms |
| 11 | PWA usa `localStorage` | P2 | Cookie HttpOnly / SecureStore |
| 12 | Sin triggers de inmutabilidad | P2 | Triggers en ledger |
| 13 | OTP de 4 dígitos | P2 | 6 dígitos |
| 14 | Sin `security_events` del fallback | P2 | Auditoría obligatoria |

---

## 12. Respuesta a Incidentes

| Severidad | Ejemplo | Acción |
|---|---|---|
| **P0** | Acceso cruzado, ledger descuadrado, robo de token | Contención inmediata; post-mortem 48 h |
| **P1** | Fuga de PII, pago duplicado | Contención; notificación legal |
| **P2** | Fuerza bruta, intento de escalada | Bloqueo + revisión |
| **P3** | Bug funcional sin impacto financiero | Ticket normal |

**Protocolo P0:**

1. Revocar sesiones afectadas.
2. Rotar secretos y claves.
3. Aislar el servicio si es necesario.
4. Preservar evidencia (logs, trazas).
5. Notificar a negocio y legal.
6. Post-mortem sin culpa.

Detalle operativo: [`RUNBOOK.md`](RUNBOOK.md) §6.

---

## 13. Checklist de Seguridad

- [ ] RLS activa y testeada.
- [ ] Refresh con secreto separado y rotación.
- [ ] Detección de reuso.
- [ ] `device_sessions` operativo.
- [ ] Idempotencia global.
- [ ] Ledger append-only con triggers.
- [ ] Balance diferido activo.
- [ ] Locks en cupos y saldos.
- [ ] Evidencia obligatoria en pagos.
- [ ] QR Ed25519 con `kid` y `jti`.
- [ ] CORS allowlist.
- [ ] Rate limit.
- [ ] Sin PII en logs.
- [ ] Backups cifrados y restore probado.
- [ ] Alertas de seguridad en VictoriaMetrics.

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Security Lead — NEXORED
