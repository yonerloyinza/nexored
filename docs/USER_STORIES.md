# NEXORED — Catálogo de Historias de Usuario

> Backlog funcional completo del proyecto, organizado por épicas y etapas.
>
> **Versión:** 1.0.0 | **Fecha:** 2026-12-03 | **Estado:** propuesta para priorización humana.
>
> **Fuentes de verdad:** [`ROADMAP.md`](ROADMAP.md), [`ACCOUNTING_MODEL.md`](ACCOUNTING_MODEL.md), [`API_SPEC.md`](API_SPEC.md), [`DATABASE.md`](DATABASE.md) y [`SECURITY_AND_AUDIT.md`](SECURITY_AND_AUDIT.md).
>
> **Regla:** una historia no se implementa si contradice el modelo contable, el aislamiento de tenant o la regla de “sin custodia de dinero”.

---

## 1. Convenciones

### 1.1 Formato

Cada historia usa:

> **Como** \<actor\> **quiero** \<acción\> **para** \<beneficio\>.

Los criterios de aceptación son verificables y se escriben en positivo, salvo las reglas de rechazo.

### 1.2 Identificadores

`US-<ÁREA>-<NNN>`, por ejemplo `US-AUTH-001`.

### 1.3 Prioridad

| Valor | Significado |
|---|---|
| **Must** | Sin esto la etapa no se considera terminada |
| **Should** | Importante, pero puede entrar después del flujo principal |
| **Could** | Mejora deseable, no bloquea la etapa |
| **Won't** | Fuera de alcance por decisión explícita (ver §6) |

### 1.4 Etapa

La etapa remite a [`ROADMAP.md`](ROADMAP.md): 0 contratos, 1 fundación, 2 ledger, 3 comercio, 4 transporte, 5 offline/caja, 6 admin/reportes, 7 hardening.

### 1.5 Reglas transversales

Aplican a **todas** las historias y no se repiten en cada fila:

1. **Servidor autoritativo:** `business_id`, `driver_id`, precios, comisiones y saldos se derivan del token y de la base, nunca del payload.
2. **Dinero:** `BIGINT` en unidad menor, sin `float`, sin mezclar monedas, un solo redondeo al final.
3. **Idempotencia:** toda mutación financiera o de sync acepta `Idempotency-Key` o `client_sync_id`.
4. **Aislamiento:** RBAC + RLS con `SET LOCAL`; un tenant no ve datos de otro.
5. **Auditoría:** acciones sensibles generan `security_event` o `audit_log` sin PII innecesaria.
6. **Sin custodia:** NEXORED no procesa, retiene, paga ni devuelve dinero. Solo registra y concilia.
7. **Offline:** solo se encola la intención; ninguna confirmación financiera se acepta sin conexión.
8. **Observabilidad:** logs JSON con `trace_id`, métricas RED y trazas OTel en endpoints críticos.
9. **Idioma:** UI y documentación en español; código, esquema y enums en inglés.
10. **Zona horaria:** `America/Havana` por defecto; persistencia en UTC.

### 1.6 Definición de Terminado

Una historia se cierra solo si cumple el DoD de [`../AGENTS.md`](../AGENTS.md) §13: contrato actualizado, migración reversible, tests, `go build`, `go test`, `golangci-lint`, observabilidad, sin PII en logs, documentación y validación humana.

---

## 2. Actores

| Actor | Descripción |
|---|---|
| **Visitante** | Persona sin cuenta que abre un magic link o una landing. |
| **`customer`** | Cliente final registrado o identificado por teléfono. |
| **`passenger`** | Pasajero de transporte con booking. |
| **`owner`** | Dueño del negocio; equivale a `admin_negocio`. |
| **`cashier`** | Cajero; cobra, escanea y despacha. |
| **`agent`** | Gestor/afiliado; vende en su landing y gana comisión. |
| **`courier`** | Mensajero; recoge, entrega y rinde caja. |
| **`driver`** | Chofer/operador de transporte. |
| **`dispatcher`** | Despachador; alertas de cocina/origen y asignación de mensajeros. |
| **`platform`** | Administrador de la plataforma; requiere MFA. |
| **Contador externo** | Tercero con acceso de solo lectura/exportación al ledger. |
| **Sistema** | Jobs Asynq, outbox, expiraciones, sync y reconciliación. |

---

## 3. Mapa de Épicas

| Épica | Área | Historias | Etapa |
|---|---|---|---|
| E01 | Identidad y sesiones | 12 | 1 |
| E02 | Tenancy y membresías | 9 | 1/3 |
| E03 | Seguridad, auditoría y cumplimiento | 8 | 1/7 |
| E04 | Ledger informativo | 14 | 2 |
| E05 | Pagos externos y conciliación | 10 | 2 |
| E06 | Descuentos, disputas y cierres | 13 | 2/5 |
| E07 | Catálogo y stock | 12 | 3 |
| E08 | Landings de gestor y citas | 12 | 3 |
| E09 | Órdenes, QR y doble PIN | 20 | 3 |
| E10 | Notificaciones | 9 | 3/5 |
| E11 | Transporte: flota y viajes | 16 | 4 |
| E12 | Bookings y abordaje | 12 | 4 |
| E13 | Encomiendas | 9 | 4 |
| E14 | Red de agentes | 7 | 4 |
| E15 | Comisiones en cascada | 10 | 4 |
| E16 | GPS, tracking y guía offline | 11 | 4/5 |
| E17 | Sync offline y PWA | 12 | 5 |
| E18 | Realtime y chat | 8 | 4 |
| E19 | Ratings y reputación | 7 | 4 |
| E20 | Reportes y contabilidad externa | 13 | 6 |
| E21 | Administración de plataforma | 12 | 6 |
| E22 | Suscripciones SaaS y growth | 11 | 6 |
| E23 | Observabilidad y operaciones | 9 | 1/7 |
| E24 | Habilitadores técnicos | 9 | 0/1 |

**Total:** 265 historias.

---

## 4. Historias por Épica

### E01 — Identidad y sesiones · Etapa 1

**Actores:** visitante, `customer`, todos los roles internos, `platform`.
**Reglas:** InsForge Auth es el proveedor primario; el fallback local argon2id solo existe en desarrollo. Refresh con secreto separado y rotación.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-AUTH-001 | Como visitante quiero registrarme con email y contraseña para acceder a la plataforma. | Email único y verificado; contraseña mínimo 12 caracteres; `201` sin devolver hash; evento de registro auditado. | Must | 1 |
| US-AUTH-002 | Como usuario quiero iniciar sesión con email y contraseña para entrar a mi panel. | Credenciales válidas devuelven access token y refresh seguro; inválidas devuelven `401` sin revelar si el email existe; 5 fallos en 15 min bloquean temporalmente. | Must | 1 |
| US-AUTH-003 | Como cliente quiero iniciar sesión con mi teléfono y un OTP para no recordar contraseñas. | OTP de 6 dígitos, TTL 10 min, máximo 5 intentos, reenvío cada 60 s; el código se guarda hasheado. | Must | 1 |
| US-AUTH-004 | Como visitante quiero abrir un magic link para ver mi ticket sin crear cuenta. | Token de un solo uso, TTL definido, ligado a la orden; token inválido o expirado devuelve `410`; no expone datos de otros clientes. | Must | 1 |
| US-AUTH-005 | Como usuario quiero que mi sesión se renueve de forma segura para no volver a entrar cada 15 minutos. | Refresh de 30 días con rotación; reuso de un refresh revocado invalida toda la familia; secreto distinto al access token. | Must | 1 |
| US-AUTH-006 | Como usuario quiero cerrar sesión en un dispositivo o en todos para proteger mi cuenta. | Logout invalida el refresh actual; “cerrar todas” revoca todas las sesiones; el access vigente expira en máximo 15 min. | Must | 1 |
| US-AUTH-007 | Como usuario quiero ver y revocar mis dispositivos activos para detectar accesos extraños. | Lista con dispositivo, última actividad e IP aproximada; revocar uno invalida su refresh; el evento queda auditado. | Should | 1 |
| US-AUTH-008 | Como usuario quiero recuperar mi contraseña sin perder mi cuenta. | Email con token de un solo uso y TTL; cambio de contraseña revoca sesiones previas; no revela si el email existe. | Must | 1 |
| US-AUTH-009 | Como usuario quiero verificar mi email para habilitar funciones sensibles. | Email verificado por token; reenvío con rate limit; cuentas no verificadas no pueden operar ledger ni invitar miembros. | Should | 1 |
| US-AUTH-010 | Como administrador de plataforma quiero usar MFA para proteger acciones críticas. | TOTP obligatorio para rol `platform`; códigos de recuperación de un solo uso; acción sin MFA devuelve `403 MFA_REQUIRED`. | Must | 1 |
| US-AUTH-011 | Como usuario quiero editar mi nombre, teléfono y avatar para mantener mi perfil actualizado. | Cambios validados; teléfono nuevo requiere OTP; avatar subido por signed URL; sin PII en logs. | Should | 1 |
| US-AUTH-012 | Como usuario quiero eliminar mi cuenta para ejercer control sobre mis datos. | PII anonimizada; movimientos financieros y evidencias se conservan por retención legal; sesiones revocadas; operación auditada. | Should | 7 |

---

### E02 — Tenancy y membresías · Etapa 1/3

**Actores:** `owner`, `platform`, miembros invitados.
**Reglas:** todo negocio tiene un `owner`; no se puede quedar sin owner; el tenant se resuelve del token y la membresía, nunca del body.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-TEN-001 | Como `owner` quiero crear mi negocio para empezar a vender. | Nombre, slug único, moneda base y zona horaria `America/Havana`; se crea membresía `owner`; slug duplicado devuelve `409`. | Must | 3 |
| US-TEN-002 | Como `owner` quiero editar el perfil y horario de mi negocio para mantener la información correcta. | Cambios de nombre, descripción, contacto y horario; el slug solo cambia con confirmación; evento auditado. | Should | 3 |
| US-TEN-003 | Como `owner` quiero invitar a un miembro con un rol para delegar operaciones. | Invitación por email o teléfono con rol válido; expira en 7 días; no se puede invitar un rol superior al propio; auditado. | Must | 3 |
| US-TEN-004 | Como invitado quiero aceptar la invitación para unirme al negocio. | Token de un solo uso; si el email/teléfono no coincide, `403`; al aceptar se crea `business_member` activo. | Must | 3 |
| US-TEN-005 | Como `owner` quiero cambiar el rol o desactivar a un miembro para ajustar permisos. | No se puede degradar/eliminar al último `owner`; cambio de rol aplica en el siguiente request; auditado. | Must | 3 |
| US-TEN-006 | Como `owner` quiero listar los miembros y su estado para saber quién tiene acceso. | Lista paginada con rol, estado y última actividad; solo visible para `owner` y `platform`. | Should | 3 |
| US-TEN-007 | Como `owner` quiero definir si mi catálogo es público o privado para controlar qué gestores lo ven. | `catalog_visibility` `public` o `private_group`; en privado solo agentes autorizados; el cambio se audita. | Must | 3 |
| US-TEN-008 | Como `owner` quiero configurar mi límite de crédito operativo y monedas aceptadas para operar sin prepago. | Límite en unidad menor; monedas separadas `CUP`, `MLC`, `USD`, `EUR`; no se permite conversión automática. | Must | 2 |
| US-TEN-009 | Como `platform` quiero suspender o reactivar un negocio para detener operaciones riesgosas. | Suspensión oculta ítems de landings y bloquea nuevas órdenes; reactivación exige motivo y queda auditada. | Should | 6 |

---

### E03 — Seguridad, auditoría y cumplimiento · Etapa 1/7

**Actores:** `owner`, `platform`, usuario, auditor.
**Reglas:** los logs no contienen PII ni secretos; el audit log es append-only.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-SEC-001 | Como `owner` quiero ver el historial de acciones sensibles de mi negocio para investigar incidentes. | Filtros por actor, fecha y tipo; solo lectura; no expone tokens ni datos de pago completos. | Must | 1 |
| US-SEC-002 | Como auditor quiero exportar el audit log para revisarlo fuera de la plataforma. | Exportación CSV/JSON por rango de fechas; incluye `trace_id` y actor; descarga firmada con TTL. | Should | 6 |
| US-SEC-003 | Como `platform` quiero ver eventos de seguridad para detectar fraude o accesos cruzados. | Eventos de login fallido, reuso de refresh, PIN fallido, RLS denegado y cambios de rol; alertas para patrones críticos. | Must | 1 |
| US-SEC-004 | Como `platform` quiero bloquear un usuario o dispositivo para contener un incidente. | Bloqueo revoca sesiones y refresh; el usuario recibe `403 ACCOUNT_BLOCKED`; la acción exige motivo y auditoría. | Should | 7 |
| US-SEC-005 | Como usuario quiero aceptar los términos y el aviso de no custodia para usar el servicio con claridad. | Aceptación versionada y registrada; la UI muestra que NEXORED no custodia ni procesa dinero; no se puede operar sin aceptar. | Must | 3 |
| US-SEC-006 | Como usuario quiero otorgar o retirar consentimiento de datos para controlar mi información. | Consentimiento por finalidad; retiro no borra obligaciones financieras; evento auditado. | Should | 7 |
| US-SEC-007 | Como usuario quiero reportar un incidente de seguridad para que la plataforma actúe. | Formulario con categoría, evidencia y contacto; genera ticket interno; no expone datos a otros tenants. | Could | 7 |
| US-SEC-008 | Como `platform` quiero verificar la integridad del ledger para detectar descuadres. | Job que valida `Σ débitos = Σ créditos` por transacción y ausencia de mutaciones; reporte con transaction IDs inconsistente. | Must | 2 |

---

### E04 — Ledger informativo · Etapa 2

**Actores:** `owner`, `agent`, `courier`, `driver`, contador, `platform`.
**Reglas:** doble entrada, append-only, sin conversión de moneda, sin custodia. Un saldo es informativo, no retirable.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-LED-001 | Como actor quiero ver mis cuentas corrientes separadas por moneda para saber cuánto me deben o debo. | Una cuenta por actor y moneda; saldo calculado desde movimientos; nunca se suman monedas distintas. | Must | 2 |
| US-LED-002 | Como actor quiero ver mi saldo informativo para conocer mi posición actual. | Saldo deudor/acreedor según `normal_side`; etiqueta “informativo, no custodial”; sin acción de retiro. | Must | 2 |
| US-LED-003 | Como actor quiero ver mi estado de cuenta con movimientos paginados para auditar mi historial. | Cursor pagination; fecha, tipo, referencia, débito, crédito y saldo acumulado; orden cronológico estable. | Must | 2 |
| US-LED-004 | Como actor quiero filtrar movimientos por fecha, tipo o referencia para encontrar un caso concreto. | Filtros combinables; rango máximo razonable; resultados respetan tenant y moneda. | Should | 2 |
| US-LED-005 | Como actor quiero abrir el detalle de una transacción para entender el asiento completo. | Muestra todas las entries, cuentas, direcciones, montos y referencia; suma cero visible. | Must | 2 |
| US-LED-006 | Como actor quiero descargar mi estado de cuenta en PDF para compartirlo con mi contador. | PDF con período, moneda, saldo inicial/final y aging; generado server-side; descarga firmada. | Should | 2 |
| US-LED-007 | Como contador quiero exportar movimientos en CSV para conciliarlos externamente. | CSV por moneda y período; columnas estables; sin PII innecesaria; totales de control. | Must | 6 |
| US-LED-008 | Como `platform` quiero registrar una transacción manual autorizada para corregir una situación aprobada. | Requiere motivo, referencia, actor y `Idempotency-Key`; doble control; nunca edita entries existentes. | Should | 2 |
| US-LED-009 | Como `owner` quiero reversar una transacción con motivo para corregir un error sin borrar historia. | Crea transacción `reversal` con referencia a la original; la original pasa a `reversed`; suma cero. | Must | 2 |
| US-LED-010 | Como actor quiero ver el aging de mi saldo para priorizar cobros o pagos. | Buckets corriente, 1–30, 31–60, 61–90 y 90+; por moneda; exportable. | Should | 2 |
| US-LED-011 | Como actor quiero ver el reporte de transparencia de una venta para entender comisión, fee y neto. | Desglose venta → comisión gestor → fee SaaS → neto proveedor; cuadra con las entries; sin mezclar monedas. | Must | 2 |
| US-LED-012 | Como `owner` quiero cerrar un período contable para bloquear movimientos del rango. | Período `open → closed`; rechaza movimientos nuevos; genera statement; auditado. | Must | 2 |
| US-LED-013 | Como `platform` quiero reabrir un período con autorización para corregir un cierre erróneo. | Exige motivo, MFA y auditoría; el período vuelve a `open`; notifica a afectados. | Should | 2 |
| US-LED-014 | Como actor quiero buscar un movimiento por orden, viaje, booking, encomienda o pago para rastrear su origen. | Búsqueda por `reference_type` + `reference_id`; devuelve transacción y entries; respeta permisos. | Should | 2 |

---

### E05 — Pagos externos y conciliación · Etapa 2

**Actores:** `owner`, `agent`, `courier`, `driver`, `platform`.
**Reglas:** el dinero se mueve fuera; el pago se registra con evidencia y se confirma por la contraparte.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-PAY-001 | Como deudor quiero registrar un pago externo con método, referencia y fecha para dejar constancia. | Método `cash`, `transfer`, `mobile`, `other`; monto en unidad menor; moneda única; `Idempotency-Key`; estado `recorded`. | Must | 2 |
| US-PAY-002 | Como deudor quiero adjuntar el comprobante del pago para respaldar la operación. | Upload por signed URL; tipo y tamaño validados; evidencia obligatoria; URL con TTL. | Must | 2 |
| US-PAY-003 | Como acreedor quiero confirmar un pago recibido para cerrar la obligación. | Solo la contraparte confirma; `recorded → confirmed`; postea asiento `payment`; auditado. | Must | 2 |
| US-PAY-004 | Como acreedor quiero disputar un pago que no reconozco para proteger mi saldo. | `recorded → disputed` con motivo y evidencia; bloquea conciliación; notifica al deudor. | Must | 2 |
| US-PAY-005 | Como deudor quiero anular un pago no confirmado para corregir un error. | Solo `recorded → voided`; si estaba confirmado exige reverso; auditado. | Should | 2 |
| US-PAY-006 | Como acreedor quiero ver los pagos pendientes de confirmación para no dejar saldos abiertos. | Lista filtrada por contraparte y moneda; muestra antigüedad y evidencia; exportable. | Must | 2 |
| US-PAY-007 | Como sistema quiero recordar al acreedor que tiene pagos pendientes para acelerar la conciliación. | Job Asynq a las 48 h y 7 días; máximo 2 recordatorios; respeta preferencias. | Could | 2 |
| US-PAY-008 | Como deudor quiero registrar un pago parcial para reflejar un abono real. | Monto menor al saldo; deja saldo remanente; se permiten varios pagos contra la misma obligación. | Should | 2 |
| US-PAY-009 | Como sistema quiero rechazar pagos que mezclan monedas para evitar descuadres. | `currency` del pago debe coincidir con la cuenta; si no, `422 CURRENCY_MISMATCH`. | Must | 2 |
| US-PAY-010 | Como actor quiero ver la conciliación esperado vs registrado vs confirmado para detectar diferencias. | Totales por moneda y contraparte; diferencias visibles; exportable; nunca suma monedas distintas. | Must | 2 |

---

### E06 — Descuentos, disputas y cierres · Etapa 2/5

**Actores:** `owner`, `cashier`, `courier`, `platform`.
**Reglas:** todo descuento tiene motivo y autorizador; toda diferencia de caja es visible.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-ADJ-001 | Como `owner` quiero otorgar un descuento con motivo para resolver una negociación. | Tipo `promotional`, `early_payment`, `forgiveness` o `adjustment`; monto y moneda; postea asiento; auditado. | Must | 2 |
| US-ADJ-002 | Como `owner` quiero aprobar descuentos sobre un umbral para mantener control. | Umbral configurable; sobre el umbral exige segundo autorizador; sin aprobación `403`. | Should | 2 |
| US-ADJ-003 | Como `owner` quiero reversar un descuento para corregir un error. | Crea transacción de reverso; no borra el descuento original; motivo obligatorio. | Should | 2 |
| US-ADJ-004 | Como actor quiero abrir una disputa sobre un movimiento o pago para bloquear su conciliación. | Referencia obligatoria; estado `open`; evidencia; notifica a la contraparte. | Must | 2 |
| US-ADJ-005 | Como `platform` quiero resolver una disputa con evidencia para cerrar el caso. | `open → resolved` o `rejected`; motivo y actor; si aplica, genera ajuste o reverso; auditado. | Must | 2 |
| US-ADJ-006 | Como actor quiero ver mis disputas abiertas y su antigüedad para hacer seguimiento. | Lista por estado y fecha; muestra contraparte, monto y evidencia; sin datos de otros tenants. | Should | 2 |
| US-ADJ-007 | Como `cashier` quiero abrir un corte de caja al iniciar mi turno para separar responsabilidades. | Registra actor, moneda y monto inicial; estado `open`; no se permiten dos cortes abiertos del mismo actor. | Must | 5 |
| US-ADJ-008 | Como `cashier` quiero cerrar el corte con el efectivo contado para comparar contra lo esperado. | Esperado calculado por el servidor; contado declarado; diferencia visible; estado `balanced`, `shortage` u `overage`. | Must | 5 |
| US-ADJ-009 | Como `cashier` quiero justificar una diferencia de caja para que quede auditada. | Motivo obligatorio si diferencia ≠ 0; adjunta evidencia; no permite editar un corte cerrado. | Must | 5 |
| US-ADJ-010 | Como `owner` quiero ver el historial de cortes de caja para controlar el efectivo. | Filtros por actor, fecha y estado; totales por moneda; exportable. | Should | 5 |
| US-ADJ-011 | Como `owner` quiero configurar el freno por deuda para limitar el riesgo operativo. | `credit_limit_minor` y días de corte; al superar, `businesses.status = paused_debt`; ítems ocultos. | Must | 2 |
| US-ADJ-012 | Como `owner` quiero reactivar mi negocio después de registrar y confirmar el pago para volver a vender. | La reactivación exige pago confirmado o override de `platform`; queda auditada; notifica a agentes. | Must | 2 |
| US-ADJ-013 | Como `platform` quiero aplicar un override auditado del freno por deuda para casos excepcionales. | MFA, motivo, vigencia y auditoría; el override expira solo; no borra la deuda. | Should | 6 |

---

### E07 — Catálogo y stock · Etapa 3

**Actores:** `owner`, `cashier`, `agent` (lectura), `platform`.
**Reglas:** `details` se valida por tipo; cambiar `type` está prohibido; el stock se descuenta de forma atómica.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-CAT-001 | Como `owner` quiero crear un producto físico con variantes para venderlo en mi landing. | `type = physical_product`; variantes con SKU único; stock inicial; `details` validado; `422 ITEM_DETAILS_INVALID` si falla. | Must | 3 |
| US-CAT-002 | Como `owner` quiero crear un pasaje con formulario dinámico para capturar datos del pasajero. | `type = ticket_passage`; `required_fields`; plantilla PDF; capacidad finita. | Must | 3 |
| US-CAT-003 | Como `owner` quiero crear una promo de restaurante con cupo diario para atraer clientes. | `type = restaurant_promo`; beneficio, `daily_cap`, comisión fija o en bps; validación por día. | Must | 3 |
| US-CAT-004 | Como `owner` quiero editar un ítem sin cambiar su tipo para mantener consistencia. | `type` inmutable; cambios de precio/comisión solo si no hay órdenes activas; auditado. | Must | 3 |
| US-CAT-005 | Como `owner` quiero publicar o archivar un ítem para controlar su visibilidad. | Publicado aparece en landings autorizadas; archivado no acepta órdenes nuevas; órdenes existentes continúan. | Must | 3 |
| US-CAT-006 | Como `owner` quiero ajustar stock manualmente con motivo para corregir inventario. | Delta entero; motivo obligatorio; genera `stock_event`; no permite stock negativo salvo `unlimited_stock`. | Must | 3 |
| US-CAT-007 | Como `owner` quiero ver el historial de stock para auditar pérdidas o ajustes. | Lista por ítem con delta, motivo, actor y fecha; exportable. | Should | 3 |
| US-CAT-008 | Como `owner` quiero marcar un ítem como ilimitado para vender servicios digitales. | `unlimited_stock = true`; no descuenta stock; no usa `stock_quantity = 0` como sinónimo. | Must | 3 |
| US-CAT-009 | Como `owner` quiero definir precio público y comisión para calcular el fee SaaS. | `base_price_minor` y `commission_minor`; `saas_fee_minor = commission_minor * 30 / 100`; un solo redondeo. | Must | 3 |
| US-CAT-010 | Como sistema quiero validar `details` según el tipo para impedir datos inconsistentes. | Esquema distinto por tipo; campos obligatorios; error `422` con `code` estable; no acepta JSON libre. | Must | 3 |
| US-CAT-011 | Como `owner` quiero subir imágenes del ítem para mostrarlo en la landing. | Signed URL; formatos y tamaño permitidos; imagen principal; sin binarios en la API. | Should | 3 |
| US-CAT-012 | Como `owner` quiero buscar y filtrar mi catálogo para gestionarlo rápido. | Filtros por tipo, estado, stock y texto; paginación por cursor; solo del tenant. | Should | 3 |

---

### E08 — Landings de gestor y citas · Etapa 3

**Actores:** `agent`, `owner`, visitante, `platform`.
**Reglas:** no hay catálogo público global; el cliente solo entra por la landing de un gestor; la identidad del proveedor permanece oculta; máximo 2 niveles.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-LAND-001 | Como `agent` quiero crear mi landing con un slug único para tener mi propio escaparate. | Slug validado y único; estado `draft`; se crea `agent_landing`; auditado. | Must | 3 |
| US-LAND-002 | Como `agent` quiero personalizar logo, colores y bio para diferenciar mi marca. | Campos validados; imágenes por signed URL; no permite ocultar el aviso de no custodia. | Should | 3 |
| US-LAND-003 | Como `agent` quiero publicar o despublicar mi landing para controlar cuándo vendo. | `draft ↔ published`; despublicada devuelve `404` pública; ítems y citas existentes no se borran. | Must | 3 |
| US-LAND-004 | Como `agent` quiero agregar un ítem público de un proveedor para venderlo como N1. | `gestor_proveedor_acceso_id = NULL`; solo ítems `public` o autorizados; congela comisión al agregar. | Must | 3 |
| US-LAND-005 | Como `agent` con upgrade quiero importar un ítem N1 de otro gestor para venderlo como N2. | Requiere `tiene_upgrade_subgestores = true`; `gestor_proveedor_acceso_id = líder`; comisión dividida según regla. | Must | 3 |
| US-LAND-006 | Como `agent` quiero quitar un ítem de mi landing para dejar de venderlo. | No afecta órdenes existentes; deja de aparecer en la landing; auditado. | Should | 3 |
| US-LAND-007 | Como visitante quiero ver los ítems agrupados por categoría y ordenados por rating para elegir mejor. | Agrupación por categoría; orden por `rating_score`; sin nombre, teléfono ni dirección del proveedor. | Must | 3 |
| US-LAND-008 | Como visitante quiero abrir una landing sin ver la identidad real del proveedor para mantener el modelo cerrado. | La respuesta pública solo expone ítem y gestor; cualquier campo del proveedor se omite; test de fuga. | Must | 3 |
| US-LAND-009 | Como `agent` quiero compartir mi landing por enlace o QR para captar clientes. | Enlace público estable; QR generado server-side; sin token de sesión en la URL. | Should | 3 |
| US-LAND-010 | Como visitante quiero reservar una cita desde la landing para un servicio que lo requiera. | Selección de fecha/hora disponible; crea `appointment` `pending`; conflicto de cupo devuelve `409`. | Should | 3 |
| US-LAND-011 | Como `agent` quiero ver y gestionar mis citas para organizar mi agenda. | Lista por fecha y estado; confirmar/cancelar; notifica al cliente; auditado. | Should | 3 |
| US-LAND-012 | Como sistema quiero impedir que un ítem N2 se re-comparta para evitar pirámides. | Un ítem con `gestor_proveedor_acceso_id != NULL` no puede originar otro N2; `422 PYRAMID_NOT_ALLOWED`. | Must | 3 |

---

### E09 — Órdenes, QR y doble PIN · Etapa 3

**Actores:** `agent`, `cashier`, `courier`, `dispatcher`, `customer`, `platform`.
**Reglas:** la orden congela precios y comisión; el stock se reserva atómicamente; el QR es firmado; los PIN se guardan solo como hash y se muestran una vez.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-ORD-001 | Como `agent` quiero crear una orden de pickup para vender un ítem sin entrega. | `delivery_type = pickup`; cliente y cantidad; congela precio; estado `reserved`; TTL definido. | Must | 3 |
| US-ORD-002 | Como `agent` quiero crear una orden de delivery con dirección para enviar a domicilio. | `delivery_type = delivery`; dirección y coordenadas; `delivery_fee_minor`; valida zona si aplica. | Must | 3 |
| US-ORD-003 | Como sistema quiero congelar precio, comisión y fee al crear la orden para que no cambien después. | `base_price_minor`, `commission_minor`, `saas_fee_minor` y moneda inmutables; cambios posteriores no afectan la orden. | Must | 3 |
| US-ORD-004 | Como sistema quiero reservar stock o cupo de forma atómica para no sobrevender. | Lock por ítem/variante; si no hay stock `409 OUT_OF_STOCK`; la reserva se libera al cancelar/expirar. | Must | 3 |
| US-ORD-005 | Como sistema quiero expirar órdenes `reserved` vencidas para liberar inventario. | Job Asynq por `expires_at`; `reserved → expired`; libera stock; idempotente. | Must | 3 |
| US-ORD-006 | Como `owner` o `agent` quiero cancelar una orden no completada para corregir un error. | Permitido según estado y rol; libera stock; si había pago, genera nota de crédito o reverso. | Must | 3 |
| US-ORD-007 | Como `cashier` quiero registrar el pago externo de una orden para continuar el flujo. | Método, evidencia y referencia; orden `reserved → paid` o `at_counter → paid`; postea asiento de venta. | Must | 3 |
| US-ORD-008 | Como sistema quiero generar un QR firmado y dos PINs al crear la orden para validar recogida y entrega. | QR Ed25519 con `kid`, `jti` y `exp`; `pickup_pin` y `closing_pin` aleatorios; solo hashes persistidos; PIN visible una vez. | Must | 3 |
| US-ORD-009 | Como `cashier` quiero escanear el QR de recogida para entregar el pedido en mostrador. | `reserved → at_counter`; valida firma, estado y tenant; QR inválido/reutilizado `409`; crea `order_event`. | Must | 3 |
| US-ORD-010 | Como `courier` quiero escanear el QR de recogida para iniciar la entrega. | `paid → in_transit`; registra actor y coordenadas opcionales; idempotente por estado. | Must | 3 |
| US-ORD-011 | Como `courier` quiero escanear el QR de entrega para completar el pedido. | `in_transit → completed`; valida firma y estado; registra timestamp del servidor. | Must | 3 |
| US-ORD-012 | Como proveedor quiero verificar el `pickup_pin` para confirmar que entrego al mensajero correcto. | Comparación contra hash; máximo 5 intentos; PIN nunca se devuelve; error genérico. | Must | 3 |
| US-ORD-013 | Como `courier` quiero verificar el `closing_pin` para confirmar que entrego al cliente correcto. | `in_transit → completed` solo con PIN válido o QR; 5 fallos bloquean la orden y crean `security_event`. | Must | 3 |
| US-ORD-014 | Como cliente quiero abrir mi ticket por magic link para ver estado y QR. | Token de un solo uso; muestra estado, QR, tracking y datos del gestor; no revela proveedor ni datos internos. | Must | 3 |
| US-ORD-015 | Como cliente quiero descargar mi ticket en PDF para llevarlo impreso. | PDF server-side con QR firmado; descarga firmada con TTL; funciona sin sesión con token válido. | Should | 3 |
| US-ORD-016 | Como actor quiero ver el timeline de la orden para auditar cada transición. | Lista append-only de `order_events` con tipo, estado, actor y fecha; sin edición. | Must | 3 |
| US-ORD-017 | Como `agent` quiero reenviar el ticket por WhatsApp o SMS para que el cliente lo reciba. | Deep link de WhatsApp o SMS fallback; no expone tokens en logs; rate limit por orden. | Should | 3 |
| US-ORD-018 | Como `cashier` quiero buscar una orden por código o teléfono para atender rápido. | Búsqueda por `public_token`, teléfono o ID; solo del tenant; resultados paginados. | Should | 3 |
| US-ORD-019 | Como `dispatcher` quiero reasignar un pedido a otro mensajero para resolver una ausencia. | Solo estados asignables; notifica a ambos; conserva historial; auditado. | Should | 4 |
| US-ORD-020 | Como `owner` quiero registrar una devolución o nota de crédito para cerrar una orden pagada. | No es reembolso de pasarela; genera asiento de ajuste/reverso; motivo y evidencia; auditado. | Should | 3 |

---

### E10 — Notificaciones · Etapa 3/5

**Actores:** `customer`, `owner`, `agent`, `courier`, `dispatcher`, `driver`.
**Reglas:** SMS y push son best-effort; la verdad está en el servidor; no se envía PII innecesaria.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-NOT-001 | Como cliente quiero recibir una notificación push cuando cambia mi orden para seguir el estado. | Push por cambio relevante; deep link al ticket; respeta preferencias; sin datos sensibles en el payload. | Should | 3 |
| US-NOT-002 | Como cliente sin datos quiero recibir un SMS de confirmación para tener constancia. | SMS con código/enlace corto; fallback cuando no hay push; proveedor abstraído; rate limit. | Must | 5 |
| US-NOT-003 | Como actor quiero recibir un email con recibo o estado de cuenta para archivar. | Email transaccional con PDF o enlace firmado; rebote registrado; sin adjuntos con PII excesiva. | Should | 3 |
| US-NOT-004 | Como `agent` quiero enviar el magic link por WhatsApp para que el cliente abra el ticket sin instalar nada. | Deep link `wa.me` con mensaje prellenado; token de un solo uso; no se envía desde el servidor sin consentimiento. | Must | 3 |
| US-NOT-005 | Como usuario quiero configurar qué notificaciones recibo para evitar ruido. | Preferencias por canal y tipo; obligatorias de seguridad no se pueden desactivar; auditado. | Could | 5 |
| US-NOT-006 | Como usuario quiero ver el historial de notificaciones para confirmar que se enviaron. | Lista con canal, estado, fecha y error; retención definida; sin contenido sensible completo. | Could | 5 |
| US-NOT-007 | Como sistema quiero reintentar notificaciones fallidas para no perder eventos. | Backoff con jitter; máximo de intentos; estado `failed` visible; no bloquea la transacción de negocio. | Should | 5 |
| US-NOT-008 | Como `dispatcher` quiero alertar a mensajeros disponibles cuando un pedido está listo. | Alerta por zona/estado; solo mensajeros activos; evita duplicados; aceptación con claim atómico. | Should | 4 |
| US-NOT-009 | Como `dispatcher` quiero alertar a cocina/origen cuando entra un pedido para prepararlo. | Alerta inmediata con orden y hora; canal configurable; acuse de recibido. | Should | 4 |

---

### E11 — Transporte: flota y viajes · Etapa 4

**Actores:** `driver`, `owner`, `dispatcher`, `agent`, `platform`.
**Reglas:** el tenant del transporte es `driver_id`; las tablas de transporte no llevan `business_id`; la capacidad se descuenta atómicamente.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-TRN-001 | Como `driver` quiero registrar un vehículo con capacidad para operar viajes. | Placa única por driver; capacidad > 0; tipo y documentos; auditado. | Must | 4 |
| US-TRN-002 | Como `driver` quiero listar y editar mi flota para mantenerla actualizada. | Lista solo de mis vehículos; edición de capacidad con validación; vehículo con viaje activo no se elimina. | Must | 4 |
| US-TRN-003 | Como `driver` quiero crear un viaje con origen, destino y fecha para vender cupos. | Estado `scheduled`; vehículo propio; capacidad; zona horaria `America/Havana`; auditado. | Must | 4 |
| US-TRN-004 | Como `driver` quiero definir paradas y precios por tramo para vender trayectos parciales. | Paradas ordenadas; `sequence` único; precio desde origen; no permite tramos negativos. | Must | 4 |
| US-TRN-005 | Como `driver` quiero publicar un viaje para que los agentes lo vean. | `scheduled → published` lógico; aparece según permisos; no se publica sin paradas ni capacidad. | Must | 4 |
| US-TRN-006 | Como `driver` quiero editar o cancelar un viaje antes del abordaje para corregir la operación. | Edición limitada si hay bookings; cancelación notifica y libera bookings; auditado. | Must | 4 |
| US-TRN-007 | Como `driver` quiero marcar un viaje como retrasado o averiado para informar a los pasajeros. | `delayed` o `breakdown`; notifica a bookings activos; permite transbordo; conserva historial. | Must | 4 |
| US-TRN-008 | Como `driver` quiero ver el manifiesto del viaje para controlar el abordaje. | Lista por parada con pasajero, estado y QR; exportable/offline; sin finanzas. | Must | 4 |
| US-TRN-009 | Como `driver` quiero ver cupos disponibles por tramo para no sobrevender. | Capacidad menos bookings activos; cálculo atómico; consistente con el manifiesto. | Must | 4 |
| US-TRN-010 | Como `driver` quiero ocupar un cupo en calle sin costo para llenar el vehículo. | Descuenta capacidad; no genera orden ni tracking; no cobra comisión; auditado. | Should | 4 |
| US-TRN-011 | Como `driver` quiero registrar un pasajero con tracking para vender directamente. | Crea booking con `sold_by_user_id` del token; QR y PIN; paga fee SaaS; sin comisión de agente. | Must | 4 |
| US-TRN-012 | Como `driver` quiero iniciar el abordaje y luego la ruta para reflejar el estado real. | `scheduled/boarding → in_transit`; solo el driver asignado; timestamps del servidor. | Must | 4 |
| US-TRN-013 | Como `driver` quiero finalizar el viaje para cerrar la operación y disparar comisiones. | `in_transit → terminal_stop → finished`; comisiones calculadas al abordar; no se recalculan al finalizar. | Must | 4 |
| US-TRN-014 | Como `driver` quiero transbordar un viaje para mover bookings y encomiendas de forma atómica. | Migración transaccional de bookings, parcels y ledger; sin duplicados; referencias conservadas; auditado. | Should | 4 |
| US-TRN-015 | Como `driver` quiero asignar agentes y permisos por viaje para delegar ventas. | `trip_agent_permissions` con `can_sell`, `can_settle` y comisión; solo agentes de mi red; auditado. | Must | 4 |
| US-TRN-016 | Como `driver` quiero registrar incidencias del viaje para tener evidencia. | `trip_events` con tipo, nota y coordenadas opcionales; append-only; visible a bookings afectados. | Should | 4 |

---

### E12 — Bookings y abordaje · Etapa 4

**Actores:** `agent`, `driver`, `passenger`, `platform`.
**Reglas:** solo quien abordó puede calificar; el QR es firmado; el servidor deriva `sold_by_user_id` y `driver_id`.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-BKG-001 | Como `agent` quiero crear un booking para vender un cupo. | Cupo disponible; origen/destino válidos; `sold_by_user_id` del token; QR y PIN; estado `reserved`. | Must | 4 |
| US-BKG-002 | Como `agent` quiero confirmar o cancelar un booking para gestionar al pasajero. | Confirmación idempotente; cancelación libera cupo; si estaba pagado, nota de crédito; auditado. | Must | 4 |
| US-BKG-003 | Como `driver` quiero abordar con QR para validar el boleto. | `reserved → boarded`; valida firma, estado y viaje; QR reutilizado `409`; crea evento. | Must | 4 |
| US-BKG-004 | Como `driver` quiero abordar con código numérico para pasajeros sin teléfono. | Código de 4–6 dígitos ligado al booking; máximo 5 intentos; mismo efecto que QR. | Must | 4 |
| US-BKG-005 | Como `driver` quiero abordar offline por BLE para operar sin señal. | GATT server en driver; clave por viaje; ACK local; sync posterior reconcilia `boarded`; sin doble abordaje. | Should | 5 |
| US-BKG-006 | Como `driver` quiero marcar el descenso del pasajero para cerrar su tramo. | `boarded → alighted`; timestamps del servidor; no afecta comisión ya calculada. | Should | 4 |
| US-BKG-007 | Como `driver` quiero marcar no-show para liberar el cupo. | `reserved → no_show`; no genera comisión; libera capacidad; auditado. | Must | 4 |
| US-BKG-008 | Como `driver` quiero transferir un booking a otro viaje para resolver una cancelación. | Migración atómica; conserva pasajero y pago; actualiza referencia en ledger; auditado. | Should | 4 |
| US-BKG-009 | Como `agent` quiero ver el manifiesto por parada para organizar el abordaje. | Lista por parada y estado; solo bookings de mis ventas o viajes autorizados; exportable. | Should | 4 |
| US-BKG-010 | Como pasajero quiero abrir mi booking público para ver QR, parada y estado. | Magic link o token; muestra datos del viaje sin identidad del proveedor; no expone otros pasajeros. | Must | 4 |
| US-BKG-011 | Como `agent` quiero reenviar el QR al pasajero para que no pierda su boleto. | Reenvío por WhatsApp/SMS; rate limit; no regenera el token salvo solicitud explícita. | Should | 4 |
| US-BKG-012 | Como sistema quiero impedir el doble abordaje de un mismo ticket para evitar fraude. | Unique por booking/estado; transición condicional atómica; segundo intento `409 ALREADY_BOARDED`. | Must | 4 |

---

### E13 — Encomiendas · Etapa 4

**Actores:** `driver`, `agent`, `courier`, `customer`, `platform`.
**Reglas:** la cadena de custodia es append-only; el COD es informativo; la comisión se registra en el ledger.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-PRC-001 | Como `driver` o `agent` quiero registrar una encomienda con remitente y destinatario para transportarla. | Datos mínimos; tracking code único; estado `registered`; auditado. | Must | 4 |
| US-PRC-002 | Como `driver` quiero calcular la tarifa y comisión de la encomienda para cobrar correctamente. | `amount_minor` y moneda; comisión fixed/bps; congelada al registrar; sin floats. | Must | 4 |
| US-PRC-003 | Como actor quiero generar un código de tracking para que el cliente siga la encomienda. | Código único y público; no revela datos internos; QR opcional. | Must | 4 |
| US-PRC-004 | Como `driver` quiero registrar cada custodia para saber quién tiene la encomienda. | `custody_events` append-only con actor, ubicación y timestamp; sin edición. | Must | 4 |
| US-PRC-005 | Como `driver` quiero actualizar el estado de la encomienda para reflejar la operación. | `registered → in_transit → arrived → delivered`; transiciones válidas; auditado. | Must | 4 |
| US-PRC-006 | Como `courier` quiero entregar con PIN o QR para confirmar al destinatario correcto. | `closing_pin` o QR; máximo 5 intentos; estado `delivered`; evento de custodia. | Must | 4 |
| US-PRC-007 | Como `driver` quiero registrar el COD cobrado para conciliar el efectivo. | `cod_amount_minor` informativo; no custodia; se compara en corte de caja; diferencia visible. | Should | 4 |
| US-PRC-008 | Como `driver` quiero reportar pérdida, daño o devolución para dejar evidencia. | Estado `lost` o `returned`; motivo y evidencia; notifica al remitente; auditado. | Should | 4 |
| US-PRC-009 | Como cliente quiero consultar el tracking público para saber dónde está mi encomienda. | Página pública por código; estados y última custodia; sin PII de terceros. | Should | 4 |

---

### E14 — Red de agentes · Etapa 4

**Actores:** `driver`, `agent`, `platform`.
**Reglas:** relación N:M; jerarquía por viaje; un agente sin vínculo no puede vender.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-AGT-001 | Como `driver` quiero invitar a un agente a mi red para que venda mis cupos. | Invitación con comisión por defecto; expira; el agente acepta; auditado. | Must | 4 |
| US-AGT-002 | Como `agent` quiero aceptar o rechazar una invitación para decidir con quién trabajo. | Token de un solo uso; al aceptar se crea `agent_network_link`; rechazo no crea vínculo. | Must | 4 |
| US-AGT-003 | Como `driver` quiero configurar la comisión por defecto del agente para automatizar cálculos. | `fixed` con `commission_value_minor` o `percentage` con `commission_bps`; validación; auditado. | Must | 4 |
| US-AGT-004 | Como `driver` quiero configurar jerarquía y comisión por viaje para casos especiales. | `trip_agent_permissions` con `parent_agent_id` y override; level consecutivo; sin ciclos. | Must | 4 |
| US-AGT-005 | Como `driver` quiero ver mi red de agentes para saber quién vende y con qué permisos. | Lista con estado, comisión y viajes asignados; solo mi red; exportable. | Should | 4 |
| US-AGT-006 | Como `driver` quiero suspender o revocar un agente para detener ventas no autorizadas. | Suspensión bloquea nuevas ventas; bookings existentes se respetan; auditado. | Must | 4 |
| US-AGT-007 | Como `agent` quiero ver mis permisos y viajes asignados para saber dónde puedo vender. | Lista por viaje con `can_sell`, `can_settle` y comisión; sin acceso a viajes no asignados. | Must | 4 |

---

### E15 — Comisiones en cascada · Etapa 4

**Actores:** `driver`, `agent`, `platform`.
**Reglas:** una fila por beneficiario y nivel; `Σ net = gross N1`; se registra al abordar; nunca se paga desde la plataforma.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-COM-001 | Como sistema quiero calcular la cascada al abordar para registrar la comisión en el momento correcto. | Se ejecuta en la transacción de abordaje; una fila por beneficiario/nivel; si la cadena es inválida, aborta el abordaje. | Must | 4 |
| US-COM-002 | Como `agent` quiero ver mis comisiones generadas para saber cuánto he ganado. | Lista por viaje/booking; monto, nivel y estado; solo mis comisiones; exportable. | Must | 4 |
| US-COM-003 | Como `agent` quiero ver el detalle de la cascada de un booking para entender mi parte. | Gross, ceded y net por nivel; suma exacta; referencia al ledger. | Must | 4 |
| US-COM-004 | Como `agent` quiero ver mi liquidación pendiente para saber cuánto me deben. | Saldo informativo por moneda; pagos registrados y confirmados; aging. | Must | 4 |
| US-COM-005 | Como `driver` quiero confirmar el pago de una comisión para cerrar la obligación. | Solo la contraparte confirma; postea asiento `payment`; evidencia; auditado. | Must | 4 |
| US-COM-006 | Como sistema quiero reasignar comisiones en un transbordo para no perder ni duplicar pagos. | Reasigna al viaje de rescate o conserva referencia; una sola fila por beneficiario; auditado. | Should | 4 |
| US-COM-007 | Como `platform` quiero auditar que la cascada sume exacto para detectar manipulaciones. | `Σ net = gross N1`; sin negativos; `level` consecutivo; reporte de inconsistencias. | Must | 4 |
| US-COM-008 | Como `agent` quiero ganar comisión por encomiendas para cubrir ese servicio. | Base `parcels.amount_minor`; misma cascada; referencia `parcel_id`; ledger consistente. | Should | 4 |
| US-COM-009 | Como sistema quiero prevenir ciclos y comisiones negativas para mantener el ledger sano. | Detección de ciclos en la jerarquía; `net < 0` aborta; error `422 INVALID_COMMISSION_CHAIN`. | Must | 4 |
| US-COM-010 | Como `agent` quiero ver mi estado de cuenta de comisiones para conciliar con el operador. | Estado de cuenta por moneda; movimientos y pagos; PDF/CSV; sin sumar monedas. | Should | 4 |

---

### E16 — GPS, tracking y guía offline · Etapa 4/5

**Actores:** `driver`, `courier`, `customer`, `passenger`, `dispatcher`.
**Reglas:** la ubicación es PII; se comparte solo con autorizados; el tracking interprovincial usa caché y el de última milla es casi realtime.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-GPS-001 | Como `driver` quiero enviar mi ubicación cada 3–5 minutos para que el pasajero vea el progreso. | Ping con timestamp del servidor; se guarda última posición en Redis y `gps_pings`; tolera lotes offline. | Must | 4 |
| US-GPS-002 | Como `courier` quiero transmitir mi ubicación cada 5–10 segundos para tracking de última milla. | WebSocket o batch; se detiene al completar; no se comparte con otros tenants. | Should | 4 |
| US-GPS-003 | Como `customer` quiero ver la última posición y el ETA para saber cuándo llega mi pedido. | Mapa con posición y ETA; solo para mi orden; sin datos de otros clientes. | Must | 4 |
| US-GPS-004 | Como `dispatcher` quiero ver la ruta histórica de un viaje para investigar incidentes. | Historial por `trip_id`; retención definida; acceso auditado; sin PII innecesaria. | Should | 4 |
| US-GPS-005 | Como sistema quiero detener el GPS al completar la entrega para proteger la privacidad. | Al pasar a `completed`/`finished` se deja de aceptar pings; se conserva historial según retención. | Must | 4 |
| US-GPS-006 | Como `passenger` quiero descargar el paquete offline para usar el mapa sin datos. | `/offline-pack` con MapLibre/PMTiles, paradas y guía; comprimido; versionado por ETag. | Should | 5 |
| US-GPS-007 | Como `passenger` quiero ver el mapa offline con mis paradas para orientarme sin señal. | Mapa local con paradas y posición GPS; sin llamadas de red; peso controlado. | Should | 5 |
| US-GPS-008 | Como `passenger` quiero recibir una guía por voz al entrar en una geocerca para no perderme. | Geofencing GPS; tarjeta “Escuchar guía”; TTS nativo 0 KB; sin datos móviles. | Could | 5 |
| US-GPS-009 | Como `customer` quiero ver pines patrocinados en el mapa offline para descubrir comercios. | `mapa_places` con vigencia de pauta; solo lugares activos; sin afectar la ruta. | Could | 6 |
| US-GPS-010 | Como `agent` quiero compartir un enlace de tracking con el cliente para que siga el viaje. | Enlace público con token; solo estado y posición; expira al finalizar. | Should | 4 |
| US-GPS-011 | Como `passenger` sin datos quiero recibir tracking por SMS para saber el estado. | SMS con estado o enlace corto; frecuencia limitada; sin coordenadas exactas si no hay consentimiento. | Could | 6 |

---

### E17 — Sync offline y PWA · Etapa 5

**Actores:** `driver`, `agent`, `courier`, `passenger`, `customer`.
**Reglas:** el servidor es autoritativo; offline solo encola intención; dedup por `client_sync_id`; finanzas nunca se confirman offline.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-SYN-001 | Como `driver` quiero operar sin conexión y encolar ventas para no perder cupos. | La UI escribe local; encola en `sync_outbox`; muestra estado pendiente; no confirma finanzas. | Must | 5 |
| US-SYN-002 | Como cliente móvil quiero sincronizar mis eventos en lote al recuperar señal para reducir datos. | `POST /sync/batch` con gzip; orden estable; respuesta por evento; tolerante a reintentos. | Must | 5 |
| US-SYN-003 | Como sistema quiero deduplicar por `client_sync_id` para no duplicar ventas. | Unique por tenant; reintento devuelve el mismo resultado; no crea segunda orden/booking. | Must | 5 |
| US-SYN-004 | Como sistema quiero resolver conflictos no financieros para mantener consistencia. | Last-write-wins solo en datos no financieros; conflicto financiero se rechaza y se informa. | Must | 5 |
| US-SYN-005 | Como sistema quiero rechazar confirmaciones financieras offline para proteger el ledger. | Pago/confirmación offline devuelve `409 OFFLINE_FINANCIAL_NOT_ALLOWED`; solo se encola la intención. | Must | 5 |
| US-SYN-006 | Como usuario quiero ver qué eventos están pendientes, enviados o fallidos para saber si mi operación se guardó. | Estado por evento; detalle de error; reintento manual; no bloquea la venta local. | Must | 5 |
| US-SYN-007 | Como sistema quiero reintentar con backoff y jitter para no saturar la red. | Backoff exponencial con jitter; máximo configurable; respeta `Retry-After`; métricas de fallos. | Must | 5 |
| US-SYN-008 | Como `driver` quiero descargar el manifiesto antes de salir para validar abordajes sin red. | Descarga completa y versionada; incluye bookings y QR; se refresca al recuperar red. | Must | 5 |
| US-SYN-009 | Como `driver` quiero validar un QR offline para abordar sin conexión. | Firma Ed25519 verificada localmente con clave pública; `kid` y `exp`; rechaza token vencido. | Must | 5 |
| US-SYN-010 | Como `passenger` quiero ver mis tickets activos en la PWA sin conexión para abordar. | Service Worker + IndexedDB; tickets activos cacheados; datos sensibles mínimos; limpieza al cerrar sesión. | Must | 5 |
| US-SYN-011 | Como `customer` quiero instalar la PWA para usarla como app sin tienda. | Manifest, iconos y Service Worker; instalación en Android/iOS; peso < 150 KB inicial. | Should | 5 |
| US-SYN-012 | Como sistema quiero forzar una versión mínima para evitar clientes incompatibles. | Endpoint de versión mínima; la app muestra actualización requerida; no bloquea datos ya guardados. | Should | 7 |

---

### E18 — Realtime y chat · Etapa 4

**Actores:** `customer`, `agent`, `driver`, `courier`, `dispatcher`, `owner`.
**Reglas:** rooms validadas; el JWT se verifica al conectar; no se mezclan tenants.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-RT-001 | Como usuario quiero conectarme al WebSocket con mi JWT para recibir eventos en vivo. | Handshake valida JWT y tenant; token inválido cierra con código; reconexión con backoff. | Must | 4 |
| US-RT-002 | Como usuario quiero suscribirme solo a mis rooms para no ver datos ajenos. | Room por orden/viaje/negocio; membresía validada; suscripción no autorizada se rechaza y audita. | Must | 4 |
| US-RT-003 | Como cliente quiero recibir cambios de estado en vivo para no refrescar la página. | Eventos de orden/booking con estado y timestamp; sin PII innecesaria; orden consistente. | Should | 4 |
| US-RT-004 | Como actor quiero enviar mensajes en el chat de una orden o viaje para coordinar. | Mensaje con texto; autorización por room; rate limit; persistido en `chat_messages`. | Should | 4 |
| US-RT-005 | Como actor quiero adjuntar una imagen al chat para mostrar una incidencia. | Signed URL; máximo 5 MB; tipos permitidos; sin binarios en el socket. | Could | 4 |
| US-RT-006 | Como `owner` o `driver` quiero enviar un anuncio a mis agentes para comunicar una operación. | Broadcast a room autorizada; solo owners/drivers del tenant; auditado; sin respuesta obligatoria. | Should | 4 |
| US-RT-007 | Como `dispatcher` quiero recibir alertas de pedidos en cocina para preparar a tiempo. | Evento al crear/pagar orden; acuse de recibido; reintento si no hay conexión. | Should | 4 |
| US-RT-008 | Como sistema quiero limitar la tasa de mensajes para evitar abuso. | Límite por usuario/room; exceso devuelve `429`; no afecta eventos de negocio. | Should | 7 |

---

### E19 — Ratings y reputación · Etapa 4

**Actores:** `passenger`, `driver`, `customer`, `courier`, `platform`.
**Reglas:** solo quien abordó/recibió puede calificar; ventana de 48 h; una evaluación por relación.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-REV-001 | Como `passenger` quiero calificar el viaje para mejorar el servicio. | Solo si `bookings.status = alighted`; 1–5; ventana 48 h; unique por reviewer/target. | Should | 4 |
| US-REV-002 | Como `driver` quiero calificar al pasajero para advertir conductas problemáticas. | Solo si el pasajero abordó; comentario opcional; visible según privacidad; sin represalias. | Could | 4 |
| US-REV-003 | Como `customer` quiero calificar la entrega o el negocio para orientar a otros clientes. | Solo orden `completed`; target `business` o `courier`; ventana 48 h. | Should | 4 |
| US-REV-004 | Como visitante quiero ver el promedio y reseñas de un ítem/negocio para decidir. | Promedio y cantidad; reseñas moderadas; no muestra datos del proveedor si el modelo es cerrado. | Should | 4 |
| US-REV-005 | Como `platform` quiero moderar una reseña abusiva para proteger a los actores. | Ocultar con motivo; no borra; auditado; notifica al autor. | Should | 6 |
| US-REV-006 | Como sistema quiero impedir calificaciones fuera de la ventana para evitar manipulación. | Fecha del servidor; fuera de 48 h `422 REVIEW_WINDOW_CLOSED`. | Must | 4 |
| US-REV-007 | Como sistema quiero impedir que califique quien no abordó para mantener la integridad. | Verificación de booking/orden; sin relación `403 NOT_ELIGIBLE`. | Must | 4 |

---

### E20 — Reportes y contabilidad externa · Etapa 6

**Actores:** `owner`, `agent`, `driver`, contador, `platform`.
**Reglas:** nunca se suman monedas distintas; todo reporte es exportable; los datos financieros son informativos.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-REP-001 | Como `owner` quiero ver un dashboard de ventas para entender mi operación. | Ventas por día, estado y moneda; ticket promedio; filtros por rango; sin sumar monedas. | Should | 6 |
| US-REP-002 | Como `agent` quiero ver un dashboard de comisiones para seguir mis ingresos. | Comisiones generadas, pagadas y pendientes por moneda; filtros por viaje/fecha. | Should | 6 |
| US-REP-003 | Como actor quiero ver el reporte de transparencia para auditar una venta completa. | Venta → comisión → fee SaaS → neto; referencias y asientos; exportable. | Must | 2 |
| US-REP-004 | Como actor quiero ver el aging de saldos para priorizar cobros. | Buckets por moneda; contraparte; exportable; sin mezclar monedas. | Should | 6 |
| US-REP-005 | Como actor quiero ver la conciliación esperado/registrado/confirmado para detectar diferencias. | Totales por moneda y contraparte; diferencias resaltadas; exportable. | Should | 6 |
| US-REP-006 | Como `owner` quiero ver el reporte de cortes de caja para controlar efectivo. | Esperado, contado, diferencia y responsable; filtros por fecha/actor; exportable. | Should | 6 |
| US-REP-007 | Como `platform` quiero ver el reporte de disputas para medir resolución. | Abiertas, resueltas, tiempo medio; por tenant y moneda. | Should | 6 |
| US-REP-008 | Como contador quiero exportar reportes en CSV y PDF para trabajar fuera. | Formatos estables; por moneda y período; totales de control; descarga firmada. | Must | 6 |
| US-REP-009 | Como `owner` quiero enviar mi estado de cuenta al contador para conciliar. | Enlace firmado con TTL; sin acceso a otros tenants; registro de envío. | Should | 6 |
| US-REP-010 | Como `driver` quiero ver ocupación y ventas por viaje para mejorar mi operación. | Ocupación, ingresos y comisiones por viaje; filtros por fecha; exportable. | Should | 6 |
| US-REP-011 | Como `driver` quiero ver el reporte de encomiendas para conciliar COD y custodia. | Encomiendas por estado, monto y COD; diferencias visibles; exportable. | Should | 6 |
| US-REP-012 | Como `owner` quiero ver mi deuda y vencimientos para evitar el freno por deuda. | Saldo por moneda, aging y próximo corte; alerta antes del vencimiento. | Must | 2 |
| US-REP-013 | Como `platform` quiero ver suscripciones y vencimientos para gestionar ingresos SaaS. | Plan, estado, vencimiento y pagos registrados; filtros por tenant; exportable. | Should | 6 |

---

### E21 — Administración de plataforma · Etapa 6

**Actores:** `platform`, soporte, auditor.
**Reglas:** MFA obligatorio; toda acción sensible se audita; la suplantación es excepcional y visible.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-ADM-001 | Como `platform` quiero ver negocios y su estado para supervisar la operación. | Lista con estado, deuda y suscripción; filtros; sin exponer secretos. | Should | 6 |
| US-ADM-002 | Como `platform` quiero suspender o reactivar un negocio para contener riesgos. | Suspensión bloquea ventas y oculta ítems; reactivación con motivo; auditado. | Must | 6 |
| US-ADM-003 | Como `platform` quiero ver usuarios y dispositivos para investigar accesos. | Búsqueda por email/teléfono; dispositivos y última actividad; sin tokens. | Should | 6 |
| US-ADM-004 | Como `platform` quiero gestionar disputas para resolver casos entre actores. | Ver evidencia, resolver/rechazar; notificar; auditado. | Must | 6 |
| US-ADM-005 | Como `platform` quiero gestionar feature flags para habilitar funciones por etapa. | Flag por tenant/global; override auditado; sin reinicio; valor por defecto seguro. | Should | 6 |
| US-ADM-006 | Como `platform` quiero ver la salud del sistema para detectar incidentes. | Estado de API, DB, Redis, colas y storage; enlaces a métricas/logs; sin PII. | Should | 6 |
| US-ADM-007 | Como `platform` quiero reabrir un período contable con MFA para corregir un cierre. | Motivo obligatorio; auditoría; notificación a afectados; período vuelve a `open`. | Should | 6 |
| US-ADM-008 | Como `platform` quiero ajustar límites de crédito con justificación para casos especiales. | Cambio auditado; vigencia; no borra deuda; notifica al owner. | Should | 6 |
| US-ADM-009 | Como `platform` quiero ver colas y reintentar jobs fallidos para recuperar operaciones. | Lista de jobs por estado; reintento idempotente; detalle de error sin PII. | Should | 6 |
| US-ADM-010 | Como `platform` quiero gestionar `mapa_places` y pautas para el mapa offline. | Alta/edición/baja; vigencia; imágenes; auditado. | Could | 6 |
| US-ADM-011 | Como `platform` quiero ver suscripciones y vencimientos para gestionar cobros externos. | Estado, plan, vencimiento y pagos; acciones de renovación auditadas. | Should | 6 |
| US-ADM-012 | Como soporte quiero suplantar a un usuario de forma auditada para resolver un caso. | MFA; motivo; banner visible; sesión limitada; toda acción queda atribuida al soporte. | Could | 7 |

---

### E22 — Suscripciones SaaS y growth · Etapa 6

**Actores:** `owner`, `agent`, `platform`, comercio local.
**Reglas:** los pagos son externos; no hay prepago ni saldo retirable; el upgrade de subgestores es opcional.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-SUB-001 | Como `owner` quiero ver mi plan y estado de suscripción para saber si estoy al día. | Plan, estado, vencimiento y límites; sin datos de pago sensibles. | Should | 6 |
| US-SUB-002 | Como `owner` quiero registrar el pago de mi suscripción para renovar el servicio. | Pago externo con evidencia; estado `recorded`; confirmación por `platform`; auditado. | Must | 6 |
| US-SUB-003 | Como `platform` quiero activar o renovar una suscripción tras confirmar el pago. | Extiende vencimiento; no duplica períodos; auditado; notifica al owner. | Must | 6 |
| US-SUB-004 | Como `owner` quiero ver mi fecha de vencimiento para renovar a tiempo. | Fecha visible; recordatorios 7 y 1 día antes; sin bloquear datos. | Should | 6 |
| US-SUB-005 | Como `agent` quiero contratar el upgrade de subgestores para compartir ítems N1. | Pago externo; activa `tiene_upgrade_subgestores`; habilita N2; auditado. | Should | 6 |
| US-SUB-006 | Como `agent` quiero cancelar el upgrade para dejar de compartir ítems. | Desactiva nuevos N2; los existentes se respetan hasta vencer; auditado. | Should | 6 |
| US-SUB-007 | Como `owner` quiero un trial de 14 días para probar la plataforma. | Trial único por negocio; sin prepago; al vencer pasa a `past_due`; no borra datos. | Should | 6 |
| US-SUB-008 | Como sistema quiero notificar el vencimiento para evitar suspensión sorpresiva. | Aviso 7, 3 y 1 día; email/push; registra entrega. | Should | 6 |
| US-SUB-009 | Como sistema quiero pausar la landing si la suscripción vence para proteger el servicio. | `past_due` oculta landing pública; datos y ledger se conservan; reactivación al confirmar pago. | Should | 6 |
| US-SUB-010 | Como `owner` quiero usar cupones o referidos sin saldo retirable para crecer. | Descuento en suscripción o comisión; nunca genera saldo; reglas auditadas; sin prepago. | Could | 6 |
| US-SUB-011 | Como comercio local quiero pagar una pauta en `mapa_places` para aparecer destacado. | Suscripción mensual externa; vigencia `fecha_vencimiento_pauta`; sin cobro automático. | Could | 6 |

---

### E23 — Observabilidad y operaciones · Etapa 1/7

**Actores:** `platform`, SRE, soporte.
**Reglas:** VictoriaMetrics es el stack oficial; nada de Prometheus Server, Loki, Tempo, Jaeger ni Elasticsearch como backend.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-OPS-001 | Como operador quiero consultar health/ready para saber si la API puede recibir tráfico. | `/health/live`, `/health/ready` y `/health/startup`; ready verifica DB, Redis y storage. | Must | 1 |
| US-OPS-002 | Como operador quiero ver métricas RED y USE para detectar degradación. | Latencia p95, error rate y saturación por endpoint; CPU/memoria/DB/Redis; scrapeado por vmagent. | Must | 1 |
| US-OPS-003 | Como operador quiero buscar logs por `trace_id` para investigar un incidente. | Logs JSON en VictoriaLogs; filtros por servicio, tenant y trace; sin PII. | Must | 1 |
| US-OPS-004 | Como operador quiero ver trazas de una request para encontrar el cuello de botella. | OTel → vtagent → VictoriaTraces; spans HTTP, DB, Redis, S3 y jobs. | Should | 1 |
| US-OPS-005 | Como operador quiero recibir alertas de errores, colas y deuda para actuar a tiempo. | Reglas en `vmalert` → Alertmanager; severidades; runbook enlazado. | Must | 7 |
| US-OPS-006 | Como operador quiero ejecutar backup y restore para recuperar el servicio. | Backup de PostgreSQL y storage; restore probado; RPO/RTO documentados. | Must | 7 |
| US-OPS-007 | Como operador quiero rotar secretos sin tumbar sesiones para mantener seguridad. | Rotación de JWT/InsForge/S3/Ed25519; ventana de gracia; procedimiento probado. | Must | 7 |
| US-OPS-008 | Como operador quiero aplicar migraciones con rollback para desplegar sin riesgo. | Migración versionada; rollback probado; nunca `AutoMigrate` en producción. | Must | 1 |
| US-OPS-009 | Como operador quiero ver SLOs para saber si cumplimos el servicio. | p95 < 300 ms, error < 1 %, disponibilidad 99.5 %; dashboard y alertas. | Should | 7 |

---

### E24 — Habilitadores técnicos · Etapa 0/1

**Actores:** desarrollador, CI, `platform`.
**Reglas:** contrato primero; migraciones primero; sin lógica de negocio en Etapa 0.

| ID | Historia | Criterios de aceptación | P | Etapa |
|---|---|---|---|---|
| US-DEV-001 | Como desarrollador quiero un scaffold Go con layout modular para empezar sin decisiones abiertas. | `cmd/api`, `cmd/worker`, `internal/platform`, `api/`, `migrations/`, `test/`; `go build ./...` pasa. | Must | 0 |
| US-DEV-002 | Como desarrollador quiero un OpenAPI v1 para que el contrato sea la fuente de verdad. | Recursos de `API_SPEC.md`; errores, paginación, auth e idempotencia; validado con spectral. | Must | 0 |
| US-DEV-003 | Como desarrollador quiero generar tipos desde OpenAPI para no duplicar enums. | `oapi-codegen`; `make openapi-generate`; tipos usados por handler y clientes. | Must | 0 |
| US-DEV-004 | Como desarrollador quiero CI con build, test y lint para no romper `main`. | `go build`, `go test -race`, `golangci-lint`, `openapi-lint`; bloquea merge si falla. | Must | 1 |
| US-DEV-005 | Como desarrollador quiero migraciones versionadas para evolucionar el esquema. | SQL explícito; `up/down`; estado; nunca `AutoMigrate` en producción. | Must | 1 |
| US-DEV-006 | Como desarrollador quiero contexto de tenant con RLS para aislar datos. | `SET LOCAL app.current_business_id`/`driver_id`; test de sesión sin contexto no ve filas. | Must | 1 |
| US-DEV-007 | Como desarrollador quiero idempotencia y outbox para no perder eventos. | Tabla de idempotencia; outbox transaccional; worker Asynq; dedup. | Must | 1 |
| US-DEV-008 | Como desarrollador quiero un seed local para probar flujos completos. | Datos mínimos: business, owner, agent, driver, items, ledger; sin PII real. | Should | 1 |
| US-DEV-009 | Como desarrollador de PWA/Flutter quiero tipos generados para consumir la API sin errores. | SDK/types desde OpenAPI; enums compartidos; regeneración en CI. | Should | 1 |

---

## 5. Trazabilidad por Etapa

| Etapa | Épicas | Criterio de salida |
|---|---|---|
| **0** | E24 | Scaffold, OpenAPI v1, tipos generados, matriz de roles aprobada |
| **1** | E01, E02, E03, E23, E24 | API arranca, autentica, aísla tenants y emite métricas/logs/trazas |
| **2** | E04, E05, E06 | Venta simulada → asiento → estado de cuenta → pago externo → conciliación sin descuadres |
| **3** | E07, E08, E09, E10 | Un cliente compra en una landing, paga fuera, recibe QR y completa pickup/delivery |
| **4** | E11, E12, E13, E14, E15, E16, E18, E19 | Viaje completo con bookings, cascada de comisiones, encomiendas y tracking |
| **5** | E17, E06, E16 | Operación offline con sync idempotente, manifiesto y caja |
| **6** | E20, E21, E22, E19 | Reportes, backoffice, suscripciones y moderación |
| **7** | E03, E23, E17 | Hardening, SLOs, backups, rotación, auditoría y lanzamiento |

---

## 6. Fuera de Alcance (Anti-historias)

Estas historias **no** se implementan. Si alguien las pide, se rechazan por diseño:

| Anti-historia | Motivo |
|---|---|
| Como cliente quiero recargar mi billetera | NEXORED no custodia dinero; no hay saldo retirable |
| Como usuario quiero retirar mi saldo | No existe payout; los pagos ocurren fuera |
| Como cliente quiero pagar con tarjeta en la app | No hay pasarela de pago |
| Como `owner` quiero que la plataforma transfiera a mis gestores | La plataforma no mueve dinero |
| Como visitante quiero buscar en un catálogo público global | Modelo cerrado: solo landings de gestores |
| Como `agent` quiero re-vender un ítem N2 a un tercer nivel | Máximo 2 niveles; candado anti-pirámide |
| Como usuario quiero convertir CUP a USD automáticamente | Sin conversión automática; cuentas separadas |
| Como sistema quiero confirmar un pago sin conexión | El servidor es autoritativo en finanzas |
| Como `platform` quiero editar o borrar un asiento | Ledger append-only; solo reverso |
| Como `owner` quiero cambiar el precio de una orden ya creada | Los precios se congelan al crear la orden |
| Como `driver` quiero vender sin estar en la red del operador | Sin vínculo no hay venta |
| Como usuario quiero usar Prometheus + Loki + Tempo | Stack oficial es VictoriaMetrics |

---

## 7. Preguntas Abiertas para Priorización

1. ¿La Etapa 3 debe incluir `appointments` o se pospone a Etapa 6?
2. ¿El chat de orden es obligatorio en Etapa 3 o suficiente en Etapa 4?
3. ¿La PWA debe permitir historial sin OTP o exigir OTP siempre?
4. ¿El trial de 14 días aplica a todo negocio o solo a nuevos?
5. ¿La pauta en `mapa_places` se cobra por mes calendario o por período móvil?
6. ¿La suplantación de usuario se habilita en Etapa 6 o solo en Etapa 7?
7. ¿Los reportes PDF se generan on-demand o con job asíncrono?
8. ¿El SMS fallback entra en Etapa 5 o se difiere a Etapa 6 por costo?
9. ¿La comisión de transporte por encomienda usa la misma cascada o una tarifa plana?
10. ¿El manifiesto offline incluye datos completos del pasajero o solo nombre y código?

---

## 8. Resumen de Conteo

| Prioridad | Historias |
|---|---|
| Must | 151 |
| Should | 101 |
| Could | 13 |
| **Total** | **265** |

> Los conteos se ajustan al priorizar. La fuente de verdad de cada historia es su fila en §4.

---

**Última actualización:** 2026-12-03
**Versión:** 1.0.0
**Owner:** Principal Engineer — NEXORED
