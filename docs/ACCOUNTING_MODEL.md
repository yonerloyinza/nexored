# NEXORED — Modelo de Contabilidad Informativa

> **NEXORED no procesa, no custodia y no transfiere dinero.** Los pagos ocurren fuera de la plataforma. Este documento define el libro informativo de saldos, descuentos y pagos que permite a proveedores, gestores y mensajeros ver el mismo número y auditarlo.
>
> Versión: 1.0.0 | Fecha: 2026-12-02 | Estado: propuesta para validación humana.

---

## 1. Principio Rector

La plataforma es un **libro de registro y conciliación**, no una entidad de pago. Su valor es la transparencia:

- Qué se vendió.
- Cuánto corresponde a cada parte.
- Qué se pagó, cuándo, cómo y con qué evidencia.
- Qué queda pendiente y qué está en disputa.

**No hay custodia, no hay saldo retirable, no hay recarga, no hay payout.**

---

## 2. Definiciones

| Concepto | Definición |
|---|---|
| **Cuenta corriente** | Cuenta por actor (proveedor, gestor, mensajero, plataforma) y por moneda |
| **Movimiento** | Asiento de débito o crédito dentro de una transacción |
| **Transacción** | Conjunto balanceado de movimientos con una referencia de dominio |
| **Saldo** | Suma append-only de movimientos de una cuenta; informativo, no custodia |
| **Estado de cuenta** | Corte por período con saldo inicial, movimientos, saldo final y aging |
| **Pago externo** | Pago realizado fuera de la plataforma, registrado con evidencia |
| **Liquidación** | Confirmación de que un pago externo ocurrió; doble confirmación |
| **Descuento** | Movimiento que reduce un saldo; requiere motivo, alcance y autorizador |
| **Disputa** | Bloqueo de un movimiento o pago hasta resolución con evidencia |
| **Corte de caja** | Comparación entre lo esperado y lo contado por turno |
| **Cierre de período** | Bloqueo de movimientos en un rango de fechas; reapertura auditada |

---

## 3. Reglas No Negociables

1. **Doble entrada:** toda transacción tiene débitos y créditos; `Σ débitos = Σ créditos`.
2. **Append-only:** prohibido `UPDATE`/`DELETE` en movimientos. La corrección es un reverso.
3. **Idempotencia:** `idempotency_key` única por tenant; un reintento no duplica.
4. **Evidencia:** todo pago externo exige comprobante, método, referencia, fecha y actor.
5. **Doble confirmación:** el deudor registra; el acreedor confirma. Sin confirmación queda `recorded` o `disputed`.
6. **Sin conversión:** una cuenta y una transacción tienen una sola moneda. Los reportes no suman monedas distintas.
7. **Servidor autoritativo:** ninguna confirmación financiera se acepta offline. Offline solo encola la intención.
8. **Cierre de período:** un período cerrado rechaza movimientos; reabrirlo exige autorización y auditoría.
9. **Una referencia:** cada transacción apunta a una orden, viaje, booking, parcel, liquidación o ajuste.
10. **Sin custodia:** la plataforma no puede pagar, retener ni devolver dinero; solo registrar y conciliar.

---

## 4. Entidades

### 4.1 `ledger_accounts`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | UUID v7 |
| `tenant_type` | `text` | `platform`, `business`, `driver` |
| `tenant_id` | `uuid` nullable | Null para plataforma |
| `owner_type` | `text` | `platform`, `business`, `driver`, `agent`, `courier`, `customer` |
| `owner_id` | `uuid` | Actor dueño de la cuenta |
| `account_type` | `text` | `asset`, `liability`, `revenue`, `expense`, `clearing`, `equity` |
| `currency` | `char(3)` | `CUP`, `MLC`, `USD`, `EUR` |
| `normal_side` | `text` | `debit` o `credit` |
| `status` | `text` | `active`, `frozen`, `closed` |
| `created_at` | `timestamptz` | UTC |

**Unique:** `(owner_type, owner_id, account_type, currency)`.

### 4.2 `ledger_transactions`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | UUID v7 |
| `tenant_type` | `text` | Scope |
| `tenant_id` | `uuid` | Scope |
| `type` | `text` | `sale`, `commission`, `payment`, `discount`, `adjustment`, `reversal`, `settlement`, `cash_closing` |
| `reference_type` | `text` | `order`, `trip`, `booking`, `parcel`, `payment`, `statement`, `manual` |
| `reference_id` | `uuid` | ID del objeto referenciado |
| `currency` | `char(3)` | Una sola moneda |
| `occurred_at` | `timestamptz` | Fecha del hecho |
| `status` | `text` | `posted`, `reversed` |
| `reverses_transaction_id` | `uuid` nullable | FK a la transacción original |
| `idempotency_key` | `text` | Única por tenant |
| `created_by` | `uuid` | Actor |
| `metadata` | `jsonb` | Contexto, sin PII innecesaria |
| `created_at` | `timestamptz` | UTC |

**Unique:** `(tenant_type, tenant_id, idempotency_key)`.

### 4.3 `ledger_entries`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | UUID v7 |
| `transaction_id` | `uuid` FK | `ledger_transactions` |
| `account_id` | `uuid` FK | `ledger_accounts` |
| `direction` | `text` | `debit` o `credit` |
| `amount_minor` | `bigint` | Unidad menor, `> 0` |
| `created_at` | `timestamptz` | UTC |

**Reglas:** append-only; trigger de inmutabilidad; constraint diferido de balance por transacción.

### 4.4 `statements`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `account_id` | `uuid` FK | |
| `period_start` / `period_end` | `date` | Rango |
| `opening_balance_minor` | `bigint` | Unidad menor |
| `closing_balance_minor` | `bigint` | Unidad menor |
| `currency` | `char(3)` | |
| `status` | `text` | `draft`, `issued`, `closed` |
| `pdf_url` | `text` nullable | Evidencia |
| `generated_at` | `timestamptz` | |

### 4.5 `payment_records`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | Scope |
| `payer_account_id` | `uuid` FK | Quien paga |
| `payee_account_id` | `uuid` FK | Quien cobra |
| `amount_minor` | `bigint` | `> 0` |
| `currency` | `char(3)` | |
| `method` | `text` | `cash`, `transfer`, `mobile`, `other` |
| `reference` | `text` nullable | Nro. transferencia, recibo |
| `evidence_url` | `text` | Obligatorio |
| `status` | `text` | `recorded`, `confirmed`, `disputed`, `voided` |
| `occurred_at` | `timestamptz` | |
| `recorded_by` | `uuid` | |
| `confirmed_by` | `uuid` nullable | |
| `confirmed_at` | `timestamptz` nullable | |
| `idempotency_key` | `text` | Única por tenant |
| `ledger_transaction_id` | `uuid` nullable | Se crea al confirmar |

### 4.6 `discounts`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | Scope |
| `account_id` | `uuid` FK | Cuenta afectada |
| `scope` | `text` | `promotional`, `early_payment`, `forgiveness`, `adjustment` |
| `reason` | `text` | Obligatorio |
| `amount_minor` | `bigint` | `> 0` |
| `currency` | `char(3)` | |
| `authorized_by` | `uuid` | |
| `ledger_transaction_id` | `uuid` FK | Movimiento asociado |
| `status` | `text` | `active`, `reversed` |
| `created_at` | `timestamptz` | |

### 4.7 `ledger_disputes`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | Scope |
| `transaction_id` | `uuid` nullable | Movimiento disputado |
| `payment_id` | `uuid` nullable | Pago disputado |
| `opened_by` | `uuid` | |
| `reason` | `text` | |
| `evidence_url` | `text` | |
| `status` | `text` | `open`, `resolved`, `rejected` |
| `resolution` | `text` nullable | |
| `resolved_by` | `uuid` nullable | |
| `resolved_at` | `timestamptz` nullable | |

**Regla:** al menos uno de `transaction_id` o `payment_id` debe estar presente.

### 4.8 `cash_closings`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | Scope |
| `actor_id` | `uuid` | Mensajero/chófer |
| `trip_id` | `uuid` nullable | Si aplica |
| `currency` | `char(3)` | |
| `expected_amount_minor` | `bigint` | Calculado por el servidor |
| `counted_amount_minor` | `bigint` | Declarado |
| `difference_minor` | `bigint` | `counted - expected` |
| `status` | `text` | `open`, `balanced`, `shortage`, `overage`, `disputed` |
| `evidence_url` | `text` nullable | |
| `closed_at` | `timestamptz` | |

### 4.9 `period_closes`

| Columna | Tipo | Notas |
|---|---|---|
| `id` | `uuid` PK | |
| `tenant_type` / `tenant_id` | `text` / `uuid` | Scope |
| `period_start` / `period_end` | `date` | |
| `status` | `text` | `closed`, `reopened` |
| `closed_by` / `closed_at` | `uuid` / `timestamptz` | |
| `reopened_by` / `reopened_at` | `uuid` / `timestamptz` nullable | |
| `reason` | `text` nullable | Obligatorio al reabrir |

---

## 5. Plan de Cuentas

| Cuenta | Tipo | Lado normal | Uso |
|---|---|---|---|
| `provider_cash` | `asset` | débito | Efectivo declarado por proveedor |
| `provider_revenue` | `revenue` | crédito | Ventas del proveedor |
| `provider_expense_commission` | `expense` | débito | Comisión total pagada |
| `gestor_clearing` | `clearing` | crédito | Comisión pendiente al gestor |
| `platform_clearing` | `clearing` | crédito | Fee SaaS pendiente |
| `platform_revenue` | `revenue` | crédito | Ingreso reconocido de plataforma |
| `agent_payable` | `clearing` | crédito | Comisión de transporte pendiente al agente/chofer |
| `trip_commission_expense` | `expense` | débito | Comisión de transporte pagada por el operador |
| `discounts_granted` | `expense` | débito | Descuentos otorgados |
| `cash_shortage` | `expense` | débito | Faltante de caja |
| `cash_overage` | `revenue` | crédito | Sobrante de caja |
| `adjustment` | `equity` | crédito | Ajustes autorizados |

> Los nombres son lógicos; la tabla `ledger_accounts` los materializa por actor y moneda.

---

## 6. Flujos con Ejemplo Numérico

### 6.1 Venta con comisión +30 %

Datos: `precio_publico = 1000 CUP`, `C_gestor = 100 CUP`, `C_saas = 30 CUP`, `neto_proveedor = 870 CUP`.

**Transacción `sale` (referencia: order):**

| Cuenta | Dirección | Monto |
|---|---|---|
| `provider_expense_commission` | débito | 130 |
| `gestor_clearing` | crédito | 100 |
| `platform_clearing` | crédito | 30 |

`Σ débitos = 130 = Σ créditos`. ✔

**Transacción `sale_cash_receipt` (opcional, declarada por proveedor):**

| Cuenta | Dirección | Monto |
|---|---|---|
| `provider_cash` | débito | 1000 |
| `provider_revenue` | crédito | 1000 |

### 6.2 Pago externo del proveedor al gestor

El proveedor transfiere 100 CUP fuera de la plataforma. Registra pago con evidencia; el gestor confirma.

**Transacción `payment` (al confirmar):**

| Cuenta | Dirección | Monto |
|---|---|---|
| `gestor_clearing` | débito | 100 |
| `provider_cash` | crédito | 100 |

Saldo del gestor: 0. Saldo del proveedor: 900 en efectivo (1000 cobrados − 100 pagados al gestor). ✔

### 6.3 Pago del fee SaaS

El proveedor paga los 30 CUP del fee fuera de la plataforma; el pago se registra con evidencia y se confirma.

**Transacción `payment` (al confirmar):**

| Cuenta | Dirección | Monto |
|---|---|---|
| `platform_clearing` | débito | 30 |
| `provider_cash` | crédito | 30 |

Saldo de `platform_clearing`: 0. El proveedor queda con 870 CUP en efectivo (900 − 30).

> El reconocimiento de ingreso propio de la plataforma (`platform_revenue`) pertenece a su contabilidad interna y no se mezcla con el libro informativo de obligaciones entre actores. Si se desea, se registra en una transacción separada de la contabilidad de la plataforma.

### 6.4 Descuento promocional

Descuento de 50 CUP al cliente:

| Cuenta | Dirección | Monto |
|---|---|---|
| `discounts_granted` | débito | 50 |
| `provider_revenue` | crédito | 50 |

Reduce el ingreso del proveedor; queda trazado con motivo y autorizador.

### 6.5 Reverso de una venta

Se reversa la transacción `sale` original:

| Cuenta | Dirección | Monto |
|---|---|---|
| `gestor_clearing` | débito | 100 |
| `platform_clearing` | débito | 30 |
| `provider_expense_commission` | crédito | 130 |

La transacción original queda `reversed`; no se borra. ✔

### 6.6 Corte de caja con faltante

Esperado 1000, contado 980:

| Cuenta | Dirección | Monto |
|---|---|---|
| `cash_shortage` | débito | 20 |
| `provider_cash` | crédito | 20 |

El faltante queda visible y requiere explicación.

---

## 7. Estados

### 7.1 Pago externo

```
recorded ──▶ confirmed
    │
    ├──▶ disputed ──▶ confirmed
    │            └──▶ voided
    └──▶ voided
```

- `recorded`: el deudor registró con evidencia.
- `confirmed`: el acreedor validó.
- `disputed`: el acreedor no reconoce el pago.
- `voided`: anulado antes de confirmar.

### 7.2 Disputa

```
open ──▶ resolved
  └──▶ rejected
```

### 7.3 Corte de caja

```
open ──▶ balanced
  ├──▶ shortage
  ├──▶ overage
  └──▶ disputed
```

### 7.4 Período

```
open ──▶ closed ──▶ reopened ──▶ closed
```

---

## 8. Invariantes y Tests Obligatorios

| # | Invariante | Test |
|---|---|---|
| 1 | `Σ débitos = Σ créditos` por transacción | Unit + integración + constraint |
| 2 | No se puede `UPDATE`/`DELETE` un entry | Trigger + test |
| 3 | Reintento con misma key no duplica | Test de idempotencia |
| 4 | Monedas no se mezclan | Test de aislamiento |
| 5 | Período cerrado rechaza movimientos | Test de cierre |
| 6 | Pago sin evidencia es rechazado | Validación |
| 7 | Confirmación sin emisor es rechazada | State machine |
| 8 | Cascada de comisiones suma exacto | Test con 3 niveles |
| 9 | Reverso no altera el original | Test de inmutabilidad |
| 10 | Concurrencia no descuadra | Test con `-race` y locks |

### Constraint diferido

```sql
CREATE CONSTRAINT TRIGGER ledger_transaction_balanced
AFTER INSERT ON ledger_entries
DEFERRABLE INITIALLY DEFERRED
FOR EACH ROW EXECUTE FUNCTION check_transaction_balanced();
```

La función verifica que la transacción tenga al menos dos entries y que `Σ débitos = Σ créditos`.

### Inmutabilidad

```sql
CREATE OR REPLACE FUNCTION forbid_mutation() RETURNS trigger AS $$
BEGIN
  RAISE EXCEPTION 'ledger is append-only';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER ledger_entries_no_update
BEFORE UPDATE OR DELETE ON ledger_entries
FOR EACH ROW EXECUTE FUNCTION forbid_mutation();
```

---

## 9. API Propuesta

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/ledger/accounts` | Cuentas del actor autenticado |
| `GET` | `/ledger/accounts/:id` | Detalle y saldo |
| `GET` | `/ledger/accounts/:id/entries` | Movimientos paginados |
| `GET` | `/ledger/accounts/:id/statements` | Estados de cuenta |
| `POST` | `/ledger/transactions` | Transacción manual autorizada |
| `POST` | `/ledger/transactions/:id/reverse` | Reverso |
| `GET` | `/ledger/transactions/:id` | Detalle con entries |
| `POST` | `/payments` | Registrar pago externo con evidencia |
| `POST` | `/payments/:id/confirm` | Confirmar pago |
| `POST` | `/payments/:id/dispute` | Disputar pago |
| `POST` | `/payments/:id/void` | Anular pago no confirmado |
| `POST` | `/discounts` | Crear descuento |
| `POST` | `/discounts/:id/reverse` | Reversar descuento |
| `POST` | `/disputes` | Abrir disputa |
| `POST` | `/disputes/:id/resolve` | Resolver disputa |
| `POST` | `/cash-closings` | Abrir/cerrar corte |
| `POST` | `/periods/:id/close` | Cerrar período |
| `POST` | `/periods/:id/reopen` | Reabrir período |
| `GET` | `/reports/transparency` | Venta → comisión → liquidación |
| `GET` | `/reports/aging` | Antigüedad de saldos |
| `GET` | `/reports/export` | CSV/PDF para contador |

**Regla:** toda mutación acepta `Idempotency-Key`.

---

## 10. Reportes

| Reporte | Contenido |
|---|---|
| **Estado de cuenta** | Saldo inicial, movimientos, saldo final, aging |
| **Transparencia** | Venta, comisión gestor, fee SaaS, neto proveedor |
| **Aging** | Corriente, 1–30, 31–60, 61–90, 90+ |
| **Conciliación** | Esperado vs registrado vs confirmado |
| **Cortes de caja** | Esperado, contado, diferencia, responsable |
| **Disputas** | Abiertas, resueltas, tiempo de resolución |
| **Exportación** | CSV/PDF por moneda y período |

**Regla:** nunca sumar monedas distintas en un mismo total.

---

## 11. No Objetivos

- Procesar pagos con tarjeta.
- Custodiar saldos.
- Permitir recargas o retiros.
- Integrar pasarelas (Transfermóvil, Enzona, Stripe, etc.).
- Convertir monedas automáticamente.
- Confirmar pagos offline.
- Emitir factura fiscal (solo estado de cuenta informativo, salvo decisión posterior).

---

## 12. Decisiones Pendientes de Confirmación

| # | Tema | Propuesta | Estado |
|---|---|---|---|
| 1 | Rename wallet → cuenta corriente | Sí, en UI/API/contratos | Propuesto |
| 2 | Quién registra el pago | Deudor registra, acreedor confirma | Propuesto |
| 3 | Tipos de descuento | Promocional, pronto pago, condonación, ajuste | Propuesto |
| 4 | Factura fiscal | No; solo estado de cuenta | Propuesto |
| 5 | Multi-moneda | Cuentas separadas, sin conversión | Propuesto |
| 6 | Freno por deuda | Deuda vencida + override auditado | Propuesto |
| 7 | Confirmación offline | Prohibida | Propuesto |
| 8 | Retención de evidencia | 5 años, signed URLs | Propuesto |

> Estas decisiones deben validarse antes de la Etapa 2. Si cambian, se actualiza este documento y el `ROADMAP.md`.

---

**Documento preparado por**: Arquitecto Principal — NEXORED
**Fecha**: 2026-12-02
**Versión**: 1.0.0
