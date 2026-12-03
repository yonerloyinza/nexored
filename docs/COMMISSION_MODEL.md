# NEXORED — Modelo de Comisiones

> Comisiones del SaaS y cascada multinivel del transporte, integradas al ledger informativo.
>
> **Estado:** diseño vigente. El backend Go no está implementado. El NestJS tiene un stub de cascada que **no se porta**.

---

## 1. Dos Ámbitos, Un Solo Ledger

| Ámbito | Dominio | Registro |
|---|---|---|
| Comisión SaaS | Comercio | `ledger_transactions` tipo `sale` |
| Comisión de transporte | Operador | `ledger_transactions` tipo `commission` + `commission_ledger` |

**Regla:** no se mezclan cuentas ni monedas. Una comisión de transporte no se acredita en la cuenta del negocio; se registra en la cuenta del agente/chofer correspondiente.

---

## 2. Comisión SaaS (+30 %)

### 2.1 Cálculo

Al crear una orden se congelan:

```
commission_minor = round(base_price_minor * commission_rate)   // o fija
saas_fee_minor   = round(commission_minor * 30 / 100)
final_price_minor = base_price_minor + delivery_fee_minor
```

- `commission_minor` y `saas_fee_minor` no cambian después de crear la orden.
- Se postea al pasar a `paid`.
- La garantía (`guarantee_days`) se libera con un job Asynq, no con un `UPDATE` de saldo.

### 2.2 Asiento de venta

Ejemplo: `precio = 1000 CUP`, `C_gestor = 100`, `C_saas = 30`, `neto = 870`.

| Cuenta | Dirección | Monto |
|---|---|---|
| `provider_expense_commission` | débito | 130 |
| `gestor_clearing` | crédito | 100 |
| `platform_clearing` | crédito | 30 |

### 2.3 Reglas

| Regla | Detalle |
|---|---|
| Moneda | La de la orden; sin conversión |
| Redondeo | Una sola vez, al final, en unidad menor |
| Cancelación | Reverso si aún no se liquidó |
| Expirado | No genera comisión |
| Devolución | Nota de crédito / ajuste, no reembolso de pasarela |

---

## 3. Comisión de Transporte (Cascada)

### 3.1 Entidades

| Entidad | Rol |
|---|---|
| `agent_network_links` | Relación permanente chofer ↔ agente; comisión por defecto |
| `trip_agent_permissions` | Override por viaje; jerarquía y comisión |
| `commission_ledger` | Detalle inmutable por beneficiario y nivel |
| `bookings.amount_collected_minor` | Base de cálculo |
| `parcels.amount_minor` | Base para encomiendas |

### 3.2 Tipos

| Tipo | Significado | Ejemplo |
|---|---|---|
| `fixed` | Monto fijo en unidad menor | 50 CUP por pasaje |
| `percentage` | Porcentaje del monto cobrado | 10 % de 500 = 50 |
| `tiered` | Tramos por monto o volumen | 5 % hasta 500, 8 % arriba |
| `hybrid` | Fijo + porcentaje | 20 + 5 % |

### 3.3 Jerarquía

```
Driver (N0)
  └── Agent A (N1, 10 %)
        └── Subagent A1 (N2, 5 %)
              └── Subagent A2 (N3, 2 %)
```

- `level = 1` es el agente directo del chofer.
- La jerarquía es **por viaje**: un agente puede ser N1 en un viaje y N2 en otro.
- `trip_agent_permissions` sobreescribe `agent_network_links` para ese viaje.
- No se permite auto-comisión: el vendedor no puede ser beneficiario de su propia venta.

### 3.4 Cálculo

Ejemplo: pasaje de **1 000 CUP**.

| Nivel | Beneficiario | % | `gross` | `ceded` | `net_retained` |
|---|---|---|---|---|---|
| N1 | Agent A | 10 % | 100 | 50 | 50 |
| N2 | Subagent A1 | 5 % | 50 | 20 | 30 |
| N3 | Subagent A2 | 2 % | 20 | 0 | 20 |
| — | **Total** | — | — | — | **100** |

- La comisión total que paga el operador es `gross` del N1 = **100**.
- El operador retiene `1000 - 100 = 900`.
- `Σ net_retained = gross N1 = 100`.

**Invariantes:**

1. `gross_i = net_i + ceded_i`.
2. `ceded_i = gross_{i+1}`.
3. `Σ net_i = gross_1`.
4. Ningún `net_i` es negativo.
5. `level` es consecutivo desde 1.
6. `Σ net_i` se registra exactamente en el ledger.

### 3.5 Algoritmo

```
cascade(amount, chain):
  entries = []
  ceded = 0

  for permission in reverse(chain):
    gross = fixed ? value : floor(amount * value / 100)
    net = gross - ceded
    if net < 0: abort
    entries.push({ beneficiary, level, gross, ceded, net })
    ceded = gross

  return reverse(entries)
```

- Se calcula de abajo hacia arriba.
- Se ejecuta dentro de la transacción de abordaje/cobro.
- Si la cadena es inválida, se aborta el abordaje.
- El cálculo usa `BIGINT`; nunca `float`.

### 3.6 Asiento de comisión

Ejemplo anterior, moneda CUP:

| Cuenta | Dirección | Monto |
|---|---|---|
| `trip_commission_expense` | débito | 100 |
| `agent_payable` (Agent A) | crédito | 50 |
| `agent_payable` (Subagent A1) | crédito | 30 |
| `agent_payable` (Subagent A2) | crédito | 20 |

`Σ débitos = 100 = Σ créditos`. ✔

### 3.7 Momento de cálculo

| Evento | Acción |
|---|---|
| Venta (`reserved`) | Se estima; no se registra |
| Abordaje (`boarded`) | Se calcula y registra en `commission_ledger` + ledger |
| Cobro (`amount_collected`) | Se ajusta si difiere del precio acordado |
| Descenso (`alighted`) | No cambia |
| `no_show` | No genera comisión |
| Cancelación | No genera comisión |
| Transbordo | Se reasigna al viaje de rescate o se conserva con referencia |

### 3.8 Encomiendas

- Base: `parcels.amount_minor`.
- Comisión: la del permiso del agente (`commission_value_minor` o `commission_bps`) o la tarifa por defecto del viaje.
- Se registra en `commission_ledger` con `parcel_id`.
- Se postea el mismo asiento que un booking.

### 3.9 Liquidación

- `commission_ledger` referencia la transacción del ledger.
- El pago real ocurre fuera de la plataforma.
- El agente registra el pago con evidencia; el operador confirma.
- La confirmación postea el asiento `payment` (débito `agent_payable`, crédito `provider_cash`).
- **No** se usa un wallet mutable.

---

## 4. Ejemplos

### 4.1 Fijo

```json
{
  "commission_type": "fixed",
  "commission_value_minor": 5000,
  "amount_collected_minor": 50000
}
```

Resultado: 50 CUP de comisión, 450 CUP para el operador.

### 4.2 Porcentaje

```json
{
  "commission_type": "percentage",
  "commission_bps": 1000,
  "amount_collected_minor": 50000
}
```

`1000 bps = 10 %`. Resultado: 50 CUP de comisión, 450 CUP para el operador.

> Usar **basis points** (`bps`) para porcentajes evita floats: `10 % = 1000 bps`.

### 4.3 Cascada de tres niveles

```
amount = 100000 (1000 CUP)
N1: 10% → gross 10000, ceded 5000, net 5000
N2: 5%  → gross 5000,  ceded 2000, net 3000
N3: 2%  → gross 2000,  ceded 0,    net 2000
```

Total retenido por agentes: 10000 (100 CUP). Operador: 90000 (900 CUP).

---

## 5. Reglas de Negocio

| Regla | Detalle |
|---|---|
| Una fila por beneficiario y nivel | Unique `(booking_id, beneficiary_id, level)` |
| Sin comisión negativa | Validar en servicio |
| Sin auto-comisión | El vendedor no es beneficiario de su venta |
| Moneda | La del viaje; sin conversión |
| Redondeo | Hacia abajo, una vez |
| Inmutabilidad | Sin `UPDATE`/`DELETE`; ajuste por reverso |
| Auditoría | `trip_id` + `booking_id`/`parcel_id` + `ledger_transaction_id` |
| Suma exacta | `Σ net_retained = gross N1` |
| Sin duplicados | Unique por beneficiario/nivel |

---

## 6. Deuda del NestJS (No Repetir)

| # | Problema | Regla en Go |
|---|---|---|
| 1 | `buildHierarchy()` es stub | Cascada real con tests |
| 2 | `cededToSubagents` siempre 0 | Cálculo real |
| 3 | Sin unique por beneficiario/nivel | Unique en DB |
| 4 | `settlement_status` varchar | Enum/check |
| 5 | Actualiza saldos en bloque | Asiento por beneficiario |
| 6 | Sin validación de cadena | Abortar si `net < 0` |
| 7 | Sin tests | Cobertura ≥ 95 % |

---

**Última actualización**: 2026-12-02
**Versión**: 2.0.0
**Owner**: Backend Lead — NEXORED
