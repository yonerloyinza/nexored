# NEXORED — Clasificación y Protección de Datos

> Qué datos se recogen, dónde viven, cuánto se retienen y cómo se protegen.
>
> **Estado:** la clasificación es normativa. La implementación de cifrado en reposo y borrado automatizado está **pendiente**.

---

## 1. Niveles de Clasificación

| Nivel | Definición | Ejemplos |
|-------|------------|----------|
| **P0 — Crítico** | Compromiso causa fraude o daño legal | Tokens, `password_hash`, documentos de identidad |
| **P1 — PII** | Identifica a una persona | Teléfono, email, nombre, dirección, GPS |
| **P2 — Financiero** | Montos y movimientos | `orders`, `wallet_transactions`, `commission_ledger` |
| **P3 — Operativo** | Datos de negocio no sensibles | Catálogo, stock, estados |
| **P4 — Público** | Diseñado para exponerse | Landing del agente, ticket público (con token) |

---

## 2. Inventario de Datos

| Dato | Tabla / campo | Nivel | Cifrado en reposo | Retención |
|------|---------------|-------|-------------------|-----------|
| Email | `users.email` | P1 | No | Mientras la cuenta exista |
| Teléfono | `users.phone` | P1 | No | Mientras la cuenta exista |
| Password hash | `users.password_hash` | P0 | Argon2id (hash) | Mientras la cuenta exista |
| Nombre | `users.full_name` | P1 | No | Mientras la cuenta exista |
| Avatar | `users.avatar_url` | P1 | No | Mientras la cuenta exista |
| Teléfono del cliente | `orders.customer_phone` | P1 | No | 5 años (fiscal) |
| Dirección de entrega | `orders.delivery_address` | P1 | No | 5 años |
| Coordenadas de entrega | `orders.delivery_lat/lng` | P1 | No | 2 años |
| Datos de pasajero | `order_items.passenger_data` | P1 | No | 2 años |
| Documento de identidad | `order_items.passenger_data.document_id` | P0 | No | 1 año |
| Teléfono de pasajero | `bookings.passenger_phone` | P1 | No | 2 años |
| GPS del viaje | `trips.current_lat/lng`, `trip_events` | P1 | No | 90 días |
| Evidencia de settlement | `settlements.evidence_url` | P2 | Signed URL | 5 años |
| Refresh token | `refresh_tokens.token_hash` | P0 | Argon2id (hash) | 7 días + revocación |
| Código OTP | `otp_verifications.code_hash` | P0 | Argon2id (hash) | 24 h |
| Mensajes de chat | `chat_messages.content` | P1 | No | 1 año |
| Imágenes de chat | `chat_messages.media_url` | P1 | Signed URL | 1 año |
| Logs de acceso | `security_events` | P1 | No | 1 año |
| Montos | `orders`, `wallets`, `commission_ledger` | P2 | No | 5 años |
| Catálogo | `items` | P3 | No | Mientras esté activo |
| Landing pública | `agent_landings` | P4 | No | Mientras esté activa |

> **No hay cifrado a nivel de columna (pgcrypto).** Los datos P0 se protegen con hash (tokens, passwords) o con control de acceso (documentos). El cifrado en reposo depende del proveedor de infraestructura (volumen cifrado).

---

## 3. Dónde Viven los Datos

| Componente | Datos |
|------------|-------|
| PostgreSQL | Todo el modelo relacional |
| Redis | Cache; no debe contener PII persistente |
| RustFS / R2 | Imágenes, PDFs, evidencias |
| InsForge | Identidades, sesiones, OTP |
| Logs | Metadatos; nunca tokens ni PII completa |
| Mobile (Drift) | Manifiesto, cola de sync, perfil |
| PWA (IndexedDB) | Tickets activos |

---

## 4. Control de Acceso

| Nivel | Quién accede |
|-------|--------------|
| P0 | Servicio de auth; nunca un usuario final |
| P1 | Dueño del dato, `OWNER` del negocio, el propio usuario |
| P2 | `OWNER`, el titular de la wallet, auditoría |
| P3 | Miembros del negocio |
| P4 | Público (con token o slug) |

**Reglas:**

- El `COURIER` ve la dirección de entrega solo de sus órdenes asignadas.
- El `AGENT` ve el teléfono del cliente solo de sus órdenes.
- En transporte, solo el chofer, el vendedor y sus subordinados ven datos completos del pasajero. `get_subordinate_agents()` **no está migrada**.
- El ticket público no expone el teléfono del negocio ni datos de otros clientes.

---

## 5. Retención y Borrado

### 5.1 Política

| Categoría | Retención | Acción |
|-----------|-----------|--------|
| Cuenta activa | Indefinida | — |
| Cuenta eliminada | 30 días | Anonimizar PII, conservar finanzas |
| Órdenes | 5 años | Conservar por obligación fiscal |
| Chats | 1 año | Borrar contenido, conservar metadata |
| GPS | 90 días | Agregar/anonimizar |
| OTP | 24 h | Borrar |
| Refresh tokens | 7 días | Borrar revocados |
| Logs de seguridad | 1 año | Archivar |
| Archivos de storage | Según entidad | Borrar con la entidad |

### 5.2 Derecho del titular

- **Acceso:** el usuario puede ver su perfil e historial.
- **Rectificación:** perfil editable.
- **Borrado:** solicitud manual; se anonimiza PII y se conservan finanzas.
- **Portabilidad:** export CSV/JSON (pendiente).

> No hay job de retención implementado. La política es manual hasta que exista un worker.

---

## 6. Cifrado

| Capa | Estado |
|------|--------|
| TLS en tránsito | ✅ Nginx/Helmet |
| Hash de passwords | ✅ Argon2id |
| Hash de refresh tokens | ✅ Argon2id |
| Hash de OTP | ✅ Argon2id |
| Cifrado de columnas PII | 🔲 No implementado |
| Cifrado de backups | 🟡 Depende del proveedor |
| Cifrado de storage | 🟡 Depende de RustFS/R2 |
| Signed URLs | ✅ TTL 1 h |

**Recomendación:** para documentos de identidad, usar pgcrypto o mover el dato a storage con signed URL y borrar la columna.

---

## 7. Logs y Telemetría

**Permitido:**

- `userId`, `businessId`, `orderId` (UUIDs).
- Código de error, ruta, método, latencia.
- IP y user-agent en eventos de seguridad.

**Prohibido:**

- Tokens (access, refresh, magic link).
- Códigos OTP.
- `password_hash`.
- Número de documento completo.
- Contenido de chat.
- Coordenadas exactas en logs de aplicación.

**Enmascaramiento:**

- Teléfono: `+53****1234`.
- Email: `a***@example.com`.
- Documento: `****6789`.

---

## 8. Terceros

| Proveedor | Datos | DPA |
|-----------|-------|-----|
| InsForge | Identidad, sesiones | Pendiente de revisar |
| RustFS (self-hosted) | Archivos | N/A |
| Cloudflare R2 (opcional) | Archivos | Pendiente |
| FCM / Web Push (planificado) | Token de dispositivo | Pendiente |

> No se envían datos PII a servicios de analítica.

---

## 9. Incidentes de Datos

1. **Detectar:** alerta de acceso anómalo o reporte.
2. **Contener:** revocar sesiones, bloquear endpoint.
3. **Evaluar:** qué datos, cuántos titulares, ventana temporal.
4. **Notificar:** según obligación legal aplicable.
5. **Remediar:** corregir causa, rotar secretos.
6. **Documentar:** post-mortem en 48 h.

Ver [`SECURITY_AND_AUDIT.md`](SECURITY_AND_AUDIT.md) §11.

---

## 10. Checklist por Feature

- [ ] ¿Qué datos PII nuevos introduce?
- [ ] ¿Están clasificados?
- [ ] ¿Quién puede acceder?
- [ ] ¿Cuánto se retienen?
- [ ] ¿Se registran en logs? ¿Están enmascarados?
- [ ] ¿Se cifran o se sirven por signed URL?
- [ ] ¿Se incluyen en el borrado/export?
- [ ] ¿Se actualizó este documento?

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Security Lead — NEXORED
