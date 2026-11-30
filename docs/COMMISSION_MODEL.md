# NEXORED — Modelo de Comisiones

> Comisiones del SaaS y cascada multinivel del transporte.
>
> **Estado:** el SaaS calcula `Order.commission_amount`; la cascada de transporte está **diseñada y solo tiene esquema**. No hay cálculo implementado.

---

## 1. Dos Ledgers Separados

| Ledger | Dominio | Tabla | Estado |
|--------|---------|-------|--------|
| Wallet SaaS | Comercio | `wallet_transactions` | ✅ Implementado |
| Comisión transporte | Operador | `commission_ledger` | 🟡 Solo esquema |

**Regla:** no se mezclan. Una comisión de transporte **no** se acredita en `wallets` sin un settlement explícito.

---

## 2. Comisión SaaS

### 2.1 Cálculo

Al crear una orden, `OrdersService` congela:

```ts
commission_amount = round(base_price * commission_rate) // o fija
final_price = base_price + delivery_fee
```

- `commission_amount` no cambia después de crear la orden.
- Se acredita a `Wallet(type=COMMISSION)` del agente al pasar a `PAID`.
- La liberación `held → available` ocurre tras `Business.guarantee_days` (worker pendiente).

### 2.2 Reglas

| Regla | Detalle |
|-------|---------|
| Moneda | La de la orden; sin conversión |
| Redondeo | Hacia abajo, en unidades menores |
| Cancelación | Revierte la comisión si aún no se liberó |
| Expirado | No genera comisión |
| Devolución | Requiere settlement de ajuste (no implementado) |

---

## 3. Comisión de Transporte (Cascada)

### 3.1 Entidades

| Entidad | Rol |
|---------|-----|
| `agent_network_links` | Relación permanente chofer ↔ agente; comisión por defecto |
| `trip_agent_permissions` | Override por viaje; jerarquía y comisión |
| `commission_ledger` | Registro inmutable por beneficiario |
| `bookings.amount_collected` | Base de cálculo |
| `parcels.fee_amount` | Base para encomiendas |

### 3.2 Tipos

| `CommissionType` | Significado | Ejemplo |
|------------------|-------------|---------|
| `FIXED` | Monto fijo en unidades menores | 50 CUP por pasaje |
| `PERCENTAGE` | Porcentaje del monto cobrado | 10 % de 500 = 50 |

> El enum es `PERCENTAGE`, no `PERCENT`.

### 3.3 Jerarquía

```
Driver (N0)
  └── Agent A (N1, 10 %)
        └── Subagent A1 (N2, 5 %)
              └── Subagent A2 (N3, 2 %)
```

- `hierarchy_level = 1` es el agente directo del chofer.
- La jerarquía es **por viaje**: un agente puede ser N1 en un viaje y N2 en otro.
- `trip_agent_permissions` sobreescribe `agent_network_links` para ese viaje.

### 3.4 Cálculo en cascada

Ejemplo: pasaje de **1 000 CUP**, comisión total del 20 % (200 CUP).

| Nivel | Beneficiario | % | `gross_commission` | `ceded_to_subagents` | `net_retained` |
|-------|--------------|---|--------------------|----------------------|----------------|
| N1 | Agent A | 10 % | 100 | 50 | 50 |
| N2 | Subagent A1 | 5 % | 50 | 20 | 30 |
| N3 | Subagent A2 | 2 % | 20 | 0 | 20 |
| — | **Total** | 17 % | — | — | **100** |

> El ejemplo muestra que la suma de `net_retained` no tiene que igualar la comisión total si hay niveles sin beneficiario. La regla real es: **`Σ gross_commission` de la cadena = comisión total configurada**, y **`Σ net_retained` = `Σ gross_commission`** cuando todos los niveles tienen beneficiario.

**Invariantes:**

1. `gross_commission = net_retained + ceded_to_subagents`.
2. `ceded_to_subagents` del nivel N = `gross_commission` del nivel N+1.
3. `Σ net_retained` de la cadena = comisión total retenida por los agentes.
4. Ningún `net_retained` es negativo.
5. `hierarchy_level` es consecutivo desde 1.

### 3.5 Algoritmo

```ts
function cascade(amount: number, chain: Permission[]): Entry[] {
  const entries: Entry[] = [];
  let ceded = 0;

  for (let i = chain.length - 1; i >= 0; i--) {
    const p = chain[i];
    const gross = p.comm_type === 'FIXED'
      ? p.comm_value
      : Math.floor(amount * p.comm_value / 100);

    const net = gross - ceded;
    if (net < 0) throw new Error('Invalid commission chain');

    entries.push({
      beneficiary: p.agent_id,
      level: p.hierarchy_level,
      gross,
      ceded,
      net,
    });
    ceded = gross;
  }

  return entries.reverse();
}
```

- Se calcula de abajo hacia arriba para que cada nivel ceda al inferior.
- Se ejecuta dentro de la transacción de abordaje/cobro.
- Si la cadena es inválida, se aborta el abordaje.

### 3.6 Momento de cálculo

| Evento | Acción |
|--------|--------|
| Venta (`RESERVED`) | Se estima; no se registra |
| Abordaje (`BOARDED`) | Se calcula y registra en `commission_ledger` |
| Cobro (`amount_collected`) | Se ajusta si difiere de `agreed_price` |
| Descenso (`ALIGHTED`) | No cambia |
| `NO_SHOW` | No genera comisión |
| Cancelación | No genera comisión |
| Transbordo | Se reasigna al viaje de rescate o se conserva con referencia |

### 3.7 Encomiendas

- Base: `parcels.fee_amount`.
- Comisión: `default_parcel_comm_value` o `parcel_comm_value` del permiso.
- Se registra en `commission_ledger` con `parcel_id`.

### 3.8 Settlement de comisiones

- `commission_ledger.settlement_status`: `pending` → `settled`.
- El pago real se hace por fuera del ledger (transferencia/efectivo) y se marca `settled_at`.
- **No** se usa `wallets` para transporte.
- La conciliación es manual hasta que exista un módulo de settlements de transporte.

---

## 4. Ejemplos

### 4.1 Fijo

```json
{
  "comm_type": "FIXED",
  "comm_value": 50,
  "amount_collected": 500
}
```

Resultado: 50 CUP de comisión, 450 CUP para el operador.

### 4.2 Porcentaje

```json
{
  "comm_type": "PERCENTAGE",
  "comm_value": 10,
  "amount_collected": 500
}
```

Resultado: 50 CUP de comisión, 450 CUP para el operador.

### 4.3 Cascada de tres niveles

```
amount = 1000
N1: 10% → gross 100, ceded 50, net 50
N2: 5%  → gross 50,  ceded 20, net 30
N3: 2%  → gross 20,  ceded 0,  net 20
```

Total retenido por agentes: 100. Operador: 900.

---

## 5. Reglas de Negocio

| Regla | Detalle |
|-------|---------|
| Una comisión por beneficiario y booking | `commission_ledger` no tiene unique; debe agregarse |
| Sin comisión negativa | Validar en servicio |
| Sin auto-comisión | El vendedor no puede ser beneficiario de su propia venta |
| Moneda | La del viaje; sin conversión |
| Redondeo | Hacia abajo |
| Inmutabilidad | No UPDATE/DELETE; corrección por entrada de ajuste |
| Auditoría | Cada entrada referencia `trip_id` y `booking_id`/`parcel_id` |

---

## 6. Deuda y Riesgos

| # | Problema | Impacto |
|---|----------|---------|
| 1 | Sin `@@unique([booking_id, beneficiary_user_id, hierarchy_level])` | Duplicados |
| 2 | `settlement_status` es `varchar` | Estados inválidos |
| 3 | Sin módulo de cálculo | La cascada no existe |
| 4 | Sin validación de cadena | Comisiones negativas o infladas |
| 5 | Sin conciliación automática | Errores manuales |
| 6 | `agent_network_links` sin `business_id` | Correcto para transporte, pero requiere guard propio |
| 7 | Sin tests | Regresiones silenciosas |

Plan: [`ROADMAP.md`](ROADMAP.md) Fase 2, tareas 2.4–2.5.

---

**Última actualización**: 2026-11-29
**Versión**: 1.0.0 (diseño)
**Owner**: Backend Lead — NEXORED
