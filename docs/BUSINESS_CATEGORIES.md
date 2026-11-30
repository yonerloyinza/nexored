# NEXORED — Categorías de Negocio y Estrategia Polimórfica

> Qué tipos de ítem existen hoy, cuáles son propuestas y cómo extender el catálogo sin romper el esquema.
>
> **Fuente de verdad:** `enum ItemType` en `apps/backend/prisma/schema.prisma`.

---

## 1. Estado Real

### 1.1 Tipos implementados (3)

| `ItemType` | Descripción | `details` esperado | Estado |
|------------|-------------|--------------------|--------|
| `PHYSICAL_PRODUCT` | Producto físico con stock y variantes | `variants[]`, `images[]` | ✅ Implementado |
| `TICKET_PASSAGE` | Pasaje/cupo con formulario dinámico y PDF | `required_fields[]`, `ticket_template_url` | ✅ Implementado |
| `RESTAURANT_PROMO` | Promoción con beneficio y comisión | `benefit_description`, `daily_cap`, `commission_type`, `commission_value` | ✅ Implementado |

> “Implementado” significa que el enum existe y `ItemsService` acepta el tipo. **No** significa que exista una UI o validación específica por tipo. `details` es `Json` libre y no se valida contra un schema.

### 1.2 Transporte

El dominio de transporte (viajes, cupos, encomiendas, comisiones) tiene **esquema Prisma** (`trips`, `bookings`, `parcels`, `commission_ledger`), pero **no es un `ItemType`** y **no tiene módulo REST**.

- No vendas “transporte implementado”: solo existe el esquema.
- El transporte no se modela como ítem del catálogo SaaS; tiene su propio dominio con scope `driver_id`.
- `TICKET_PASSAGE` sirve para vender un pasaje dentro de un negocio, no para operar un viaje.

### 1.3 Los otros 8 tipos son propuestas

`MEDICAL_APPOINTMENT`, `EVENT_TICKET`, `PROPERTY_RENTAL`, `EDUCATION_COURSE`, `BEAUTY_SERVICE`, `VEHICLE_SERVICE`, `CONSTRUCTION_MATERIAL` y `AGRICULTURE_PRODUCE` **no existen en el enum**. Son candidatos, no funcionalidad.

---

## 2. Framework de Decisión

Cada categoría se evalúa en 5 dimensiones:

| Dimensión | Pregunta |
|-----------|----------|
| **D1 Stock** | ¿Inventario finito, capacidad, slots de tiempo o calendario? |
| **D2 Captura** | ¿Qué datos del cliente se necesitan al reservar? |
| **D3 Entregable** | ¿QR, PDF, servicio in-situ, envío o acceso digital? |
| **D4 Comisión** | ¿Fija, porcentaje, por tramo o por consumo? |
| **D5 Estado** | ¿La máquina de estados de orden alcanza o necesita otra? |

**Regla:**

| Diferencia | Decisión |
|------------|----------|
| ≥ 3 dimensiones | Nuevo `ItemType` + migración + validación + UI |
| 1–2 dimensiones | Reutilizar tipo existente con `details` extendido |
| 0 dimensiones | Usar el tipo tal cual |

**Restricción adicional:** si la categoría necesita agenda por profesional, ya existe `Appointment` (`SERVICE`, `TRIP`, `RESERVATION`, `CONSULTATION`). Evalúa si `Appointment` + `details` cubre el caso antes de crear un `ItemType`.

---

## 3. Tipos Implementados

### 3.1 `PHYSICAL_PRODUCT`

| Dimensión | Especificación |
|-----------|----------------|
| D1 Stock | Finito (`stock_quantity` − `reserved_quantity`) |
| D2 Captura | Teléfono del cliente; variante opcional |
| D3 Entregable | QR + entrega física o pickup |
| D4 Comisión | Fija o porcentaje congelado en la orden |
| D5 Estado | `RESERVED → AT_COUNTER/PAID → COMPLETED` |

`details` de ejemplo:

```json
{
  "variants": [
    { "sku": "CAF-500", "name": "500 g", "stock": 40 },
    { "sku": "CAF-1K", "name": "1 kg", "stock": 12 }
  ],
  "images": ["https://cdn.example.com/cafe.webp"],
  "weight_grams": 500
}
```

**Regla de stock:** `stock_quantity = 0` significa **sin stock**. No es “ilimitado”. Para productos digitales o servicios ilimitados se debe agregar un flag `unlimited_stock` (no existe hoy) antes de usarlos.

### 3.2 `TICKET_PASSAGE`

| Dimensión | Especificación |
|-----------|----------------|
| D1 Stock | Capacidad finita (cupos) |
| D2 Captura | Formulario dinámico (`passenger_data`) |
| D3 Entregable | Boleto PDF + QR |
| D4 Comisión | Fija o porcentaje |
| D5 Estado | Igual a orden; el abordaje real pertenece al dominio transporte |

```json
{
  "required_fields": ["full_name", "document_id", "phone"],
  "ticket_template_url": "https://cdn.example.com/templates/bus.pdf",
  "departure_at": "2026-12-01T08:00:00Z",
  "origin": "La Habana",
  "destination": "Matanzas"
}
```

> Este tipo **no** crea un `Trip`, **no** asigna asiento y **no** dispara comisiones en cascada. Para eso se requiere el módulo de transporte (Fase 2).

### 3.3 `RESTAURANT_PROMO`

| Dimensión | Especificación |
|-----------|----------------|
| D1 Stock | Cupos diarios (`daily_cap`) |
| D2 Captura | Ninguna; el cliente muestra el QR |
| D3 Entregable | Servicio in-situ |
| D4 Comisión | Porcentaje del consumo o fija |
| D5 Estado | `RESERVED → AT_COUNTER → PAID → COMPLETED` |

```json
{
  "benefit_description": "2x1 en cócteles",
  "daily_cap": 20,
  "commission_type": "PERCENTAGE",
  "commission_value": 10,
  "valid_days": ["MON", "TUE", "WED"]
}
```

> `commission_type` debe ser `FIXED` o `PERCENTAGE` (enum `CommissionType`). No uses `"PERCENT"`.

---

## 4. Propuestas de Nuevos Tipos

> **Ninguna de estas propuestas está implementada.** Agregar un `ItemType` requiere migración de enum, validación, UI y tests.

| # | Tipo propuesto | D1 Stock | D2 Captura | D3 Entregable | D4 Comisión | D5 Estado | ¿Nuevo tipo? |
|---|----------------|----------|------------|---------------|-------------|-----------|--------------|
| 1 | `MEDICAL_APPOINTMENT` | Slots por profesional | Documento, motivo, seguro | Cita + recordatorio | Fija/% | 6 estados | **Sí**, salvo que `Appointment` alcance |
| 2 | `EVENT_TICKET` | Asiento/zona | Documento, edad | QR + mapa | %/fija | 4 estados | **Sí** |
| 3 | `PROPERTY_RENTAL` | Calendario | Documento, fechas, garantía | Contrato + acceso | %/fija | 5 estados | **Sí** |
| 4 | `EDUCATION_COURSE` | Capacidad + sesiones | Datos + nivel | Certificado + material | %/fija | 5 estados | **Sí** |
| 5 | `BEAUTY_SERVICE` | Slots | Preferencias | Cita | %/fija | 4 estados | **Probablemente no**: `Appointment` + `RESTAURANT_PROMO` |
| 6 | `VEHICLE_SERVICE` | Unidad/VIN | Documento, licencia | Test drive/contrato | %/fija | 6 estados | **Sí** |
| 7 | `CONSTRUCTION_MATERIAL` | Volumen | Proyecto, dirección | Entrega + factura | %/fija | 5 estados | **No**: `PHYSICAL_PRODUCT` + delivery |
| 8 | `AGRICULTURE_PRODUCE` | Cosecha | Cantidad, dirección | Entrega + factura | %/fija | 4 estados | **No**: `PHYSICAL_PRODUCT` con `details` |

### 4.1 Análisis de las que probablemente no necesitan tipo nuevo

**Belleza / Spa (`BEAUTY_SERVICE`)**

`Appointment` ya modela `scheduled_at`, `duration_minutes`, `agent_id`, `details` y estados `PENDING → CONFIRMED → COMPLETED`. Un ítem `RESTAURANT_PROMO` con `details.service_duration_minutes` y `requires_appointment: true` puede representar el servicio. **No crees un tipo nuevo sin antes probar este camino.**

**Construcción (`CONSTRUCTION_MATERIAL`)**

`PHYSICAL_PRODUCT` cubre stock por volumen si `details.unit` es `m3`, `kg` o `unit`. La entrega programada se resuelve con `delivery_type = DELIVERY` y `delivery_address`. La cotización por etapas **no** está soportada y sería el único motivo para un tipo nuevo.

**Agricultura (`AGRICULTURE_PRODUCE`)**

Igual que construcción: `PHYSICAL_PRODUCT` + `details.harvest_date`, `details.grade`, `details.cold_chain`. La trazabilidad de origen es un campo JSON, no una máquina de estados.

---

## 5. Estrategias de Implementación Unificada

### 5.1 Productos físicos genéricos → `PHYSICAL_PRODUCT`

| Categoría | Diferencia | Cómo se modela |
|-----------|------------|----------------|
| Electrónica | Variantes por modelo/color | `details.variants[]` |
| Ropa | Talla/color | `details.variants[]` |
| Alimentos | Peso/presentación | `details.variants[]` |
| Librería | Sin variantes | `stock_quantity` simple |
| Ferretería | Tamaño/color | `details.variants[]` |

### 5.2 Servicios con cita → `RESTAURANT_PROMO` + `Appointment`

| Categoría | Diferencia | Cómo se modela |
|-----------|------------|----------------|
| Peluquería | Slots | `details.requires_appointment`, `Appointment` |
| Limpieza | Duración variable | `Appointment.duration_minutes` |
| Reparación | Diagnóstico | `Appointment.details.stage` |
| Consultoría | Por hora | `Appointment.duration_minutes` |
| Fitness | Sesiones | `details.sessions[]` |

```json
{
  "benefit_description": "Corte + lavado",
  "daily_cap": 8,
  "commission_type": "PERCENTAGE",
  "commission_value": 20,
  "service_duration_minutes": 30,
  "requires_appointment": true
}
```

> `Appointment` no está integrado con `Item` en la UI; la relación existe en el schema (`Appointment.item_id`) pero el flujo de reserva de ítem es deuda.

### 5.3 Servicios digitales → `PHYSICAL_PRODUCT` con stock finito

Hoy **no** existe `unlimited_stock`. Opciones:

1. Asignar un `stock_quantity` alto (p. ej. 999999) y documentarlo como limitación.
2. Agregar `unlimited_stock: boolean` al schema y ajustar `ItemsService` (recomendado).

No uses `stock_quantity: 0` para “ilimitado”: el servicio lo interpreta como sin stock y rechaza la venta.

### 5.4 Delivery / mensajería

- El rol `COURIER` y `delivery_type = DELIVERY` ya existen.
- `RESTAURANT_PROMO` + delivery cubre comida.
- Mudanzas y envíos especiales requieren `details` (volumen, peso, fragile) y posiblemente un tipo nuevo.

---

## 6. Cómo Agregar un `ItemType`

Checklist obligatorio:

1. **ADR** en `docs/adr/` justificando por qué no alcanza un tipo existente.
2. **Migración** de enum:
   ```sql
   ALTER TYPE "ItemType" ADD VALUE 'EVENT_TICKET';
   ```
   Prisma no permite agregar valores y usarlos en la misma transacción; usa `prisma migrate dev --create-only` y revisa el SQL.
3. **Schema de validación** para `details` (Zod en `packages/shared-types`).
4. **Servicio**: validar campos obligatorios y reglas de stock.
5. **UI**: formulario de creación y vista de detalle.
6. **Tests**: creación, validación, stock, comisión y estado.
7. **Documentación**: este archivo, `DATABASE.md` §3.2 y `API_SPEC.md` §4.
8. **Espejo Dart** en `apps/mobile-app/lib/shared/` si el tipo se usa en mobile.

> Sin los 8 pasos, el tipo queda a medias: el enum existe pero el sistema no lo entiende.

---

## 7. Matriz de Decisión Rápida

| Necesidad | Solución | Estado |
|-----------|----------|--------|
| Vender un producto con stock | `PHYSICAL_PRODUCT` | ✅ |
| Vender un cupo con formulario y PDF | `TICKET_PASSAGE` | ✅ |
| Vender una promo con beneficio | `RESTAURANT_PROMO` | ✅ |
| Agendar una cita | `Appointment` | ✅ (sin UI completa) |
| Operar un viaje de ómnibus | Módulo transporte | 🔲 Solo esquema |
| Vender asiento numerado | `EVENT_TICKET` | 🔲 Propuesta |
| Alquilar propiedad por fechas | `PROPERTY_RENTAL` | 🔲 Propuesta |
| Curso con certificado | `EDUCATION_COURSE` | 🔲 Propuesta |
| Producto digital ilimitado | `unlimited_stock` | 🔲 No existe |
| Comisión en cascada | `commission_ledger` | 🔲 Solo esquema |

---

## 8. Riesgos y Deuda

| # | Riesgo | Impacto |
|---|--------|---------|
| 1 | `details` sin validación | Datos inconsistentes por tipo |
| 2 | `stock_quantity = 0` mal interpretado | Ventas rechazadas o sobreventa |
| 3 | Sin `unlimited_stock` | Digitales mal modelados |
| 4 | `ItemType` en Prisma y en Dart sin generación | Deriva entre plataformas |
| 5 | `Appointment` sin integración de catálogo | Citas manuales |
| 6 | Transporte confundido con `TICKET_PASSAGE` | Expectativa incorrecta |
| 7 | Agregar enum sin migración planificada | Deploy fallido |

Plan: [`ROADMAP.md`](ROADMAP.md) Fase 2.

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: Principal Engineer — NEXORED
