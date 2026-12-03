# NEXORED — Categorías de Negocio y Estrategia Polimórfica

> Qué tipos de ítem existen, cuáles son propuestas y cómo extender el catálogo sin romper el esquema.
>
> **Fuente de verdad:** `items.type` + validación de `items.details` en el backend Go (`internal/catalog`). El esquema definitivo vive en `apps/backend/migrations/`.
>
> **Estado:** diseño objetivo. El backend Go no está implementado; el catálogo se construye en la Etapa 3.

---

## 1. Estado del Catálogo

### 1.1 Tipos definidos (3)

| `type` | Descripción | `details` esperado | Etapa |
|---|---|---|---|
| `physical_product` | Producto físico con stock y variantes | `variants[]`, `images[]`, `weight_grams` | 3 |
| `ticket_passage` | Pasaje/cupo con formulario dinámico y PDF | `required_fields[]`, `ticket_template_url` | 3 |
| `restaurant_promo` | Promoción con beneficio y comisión | `benefit_description`, `daily_cap`, `commission_type`, `commission_bps` | 3 |

**Regla:** `details` es `jsonb`, pero el backend valida con un esquema distinto por `type`. Un `details` inválido devuelve `422 ITEM_DETAILS_INVALID`. No se acepta JSON libre.

### 1.2 Transporte

El dominio de transporte (viajes, cupos, encomiendas, comisiones) es un **dominio propio con scope `driver_id`**, no un tipo de ítem.

- No se vende “transporte implementado” hasta la Etapa 4.
- El transporte no se modela como ítem del catálogo SaaS.
- `ticket_passage` sirve para vender un pasaje dentro de un negocio, no para operar un viaje con cupos, abordaje y cascada.

### 1.3 Los otros 8 tipos son propuestas

`medical_appointment`, `event_ticket`, `property_rental`, `education_course`, `beauty_service`, `vehicle_service`, `construction_material` y `agriculture_produce` **no existen**. Son candidatos, no funcionalidad.

---

## 2. Framework de Decisión

Cada categoría se evalúa en 5 dimensiones:

| Dimensión | Pregunta |
|---|---|
| **D1 Stock** | ¿Inventario finito, capacidad, slots de tiempo o calendario? |
| **D2 Captura** | ¿Qué datos del cliente se necesitan al reservar? |
| **D3 Entregable** | ¿QR, PDF, servicio in-situ, envío o acceso digital? |
| **D4 Comisión** | ¿Fija, porcentaje, por tramo o por consumo? |
| **D5 Estado** | ¿La máquina de estados de orden alcanza o necesita otra? |

**Regla:**

| Diferencia | Decisión |
|---|---|
| ≥ 3 dimensiones | Nuevo `type` + migración + validación + UI |
| 1–2 dimensiones | Reutilizar tipo existente con `details` extendido |
| 0 dimensiones | Usar el tipo tal cual |

**Restricción adicional:** si la categoría necesita agenda por profesional, evaluar `appointments` (`service`, `trip`, `reservation`, `consultation`) antes de crear un `type`.

---

## 3. Tipos Definidos

### 3.1 `physical_product`

| Dimensión | Especificación |
|---|---|
| D1 Stock | Finito (`stock_quantity` − reservado) o `unlimited_stock` |
| D2 Captura | Teléfono del cliente; variante opcional |
| D3 Entregable | QR + entrega física o pickup |
| D4 Comisión | Fija (`commission_minor`) o porcentaje congelado en la orden |
| D5 Estado | `reserved → at_counter/paid → completed` |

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

**Regla de stock:** `stock_quantity = 0` significa **sin stock**. Para productos digitales o servicios ilimitados se usa `unlimited_stock = true`; nunca un número alto ficticio.

### 3.2 `ticket_passage`

| Dimensión | Especificación |
|---|---|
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

> Este tipo **no** crea un `trip`, **no** asigna asiento y **no** dispara cascada de comisiones. Para eso se requiere el dominio de transporte (Etapa 4).

### 3.3 `restaurant_promo`

| Dimensión | Especificación |
|---|---|
| D1 Stock | Cupos diarios (`daily_cap`) |
| D2 Captura | Ninguna; el cliente muestra el QR |
| D3 Entregable | Servicio in-situ |
| D4 Comisión | Porcentaje del consumo o fija |
| D5 Estado | `reserved → at_counter → paid → completed` |

```json
{
  "benefit_description": "2x1 en cócteles",
  "daily_cap": 20,
  "commission_type": "percentage",
  "commission_bps": 1000,
  "valid_days": ["mon", "tue", "wed"]
}
```

> `commission_type` es `fixed` o `percentage`. Los porcentajes se expresan en **basis points** (`1000 = 10 %`) para evitar floats.

---

## 4. Propuestas de Nuevos Tipos

> **Ninguna de estas propuestas está aprobada.** Agregar un `type` requiere ADR, migración, validación, UI y tests.

| # | Tipo propuesto | D1 Stock | D2 Captura | D3 Entregable | D4 Comisión | D5 Estado | ¿Nuevo tipo? |
|---|---|---|---|---|---|---|---|
| 1 | `medical_appointment` | Slots por profesional | Documento, motivo, seguro | Cita + recordatorio | Fija/% | 6 estados | **Sí**, salvo que `appointments` alcance |
| 2 | `event_ticket` | Asiento/zona | Documento, edad | QR + mapa | %/fija | 4 estados | **Sí** |
| 3 | `property_rental` | Calendario | Documento, fechas, garantía | Contrato + acceso | %/fija | 5 estados | **Sí** |
| 4 | `education_course` | Capacidad + sesiones | Datos + nivel | Certificado + material | %/fija | 5 estados | **Sí** |
| 5 | `beauty_service` | Slots | Preferencias | Cita | %/fija | 4 estados | **Probablemente no**: `appointments` + `restaurant_promo` |
| 6 | `vehicle_service` | Unidad/VIN | Documento, licencia | Test drive/contrato | %/fija | 6 estados | **Sí** |
| 7 | `construction_material` | Volumen | Proyecto, dirección | Entrega + factura | %/fija | 5 estados | **No**: `physical_product` + delivery |
| 8 | `agriculture_produce` | Cosecha | Cantidad, dirección | Entrega + factura | %/fija | 4 estados | **No**: `physical_product` con `details` |

### 4.1 Análisis de las que probablemente no necesitan tipo nuevo

**Belleza / Spa (`beauty_service`)**

`appointments` modela `scheduled_at`, `duration_minutes`, `details` y estados `pending → confirmed → completed`. Un `restaurant_promo` con `details.service_duration_minutes` y `requires_appointment: true` puede representar el servicio. **No crees un tipo nuevo sin antes probar este camino.**

**Construcción (`construction_material`)**

`physical_product` cubre stock por volumen si `details.unit` es `m3`, `kg` o `unit`. La entrega programada se resuelve con `delivery_type = delivery` y dirección. La cotización por etapas **no** está soportada y sería el único motivo para un tipo nuevo.

**Agricultura (`agriculture_produce`)**

Igual que construcción: `physical_product` + `details.harvest_date`, `details.grade`, `details.cold_chain`. La trazabilidad de origen es un campo JSON, no una máquina de estados.

---

## 5. Estrategias de Implementación Unificada

### 5.1 Productos físicos genéricos → `physical_product`

| Categoría | Diferencia | Cómo se modela |
|---|---|---|
| Electrónica | Variantes por modelo/color | `details.variants[]` |
| Ropa | Talla/color | `details.variants[]` |
| Alimentos | Peso/presentación | `details.variants[]` |
| Librería | Sin variantes | `stock_quantity` simple |
| Ferretería | Tamaño/color | `details.variants[]` |

### 5.2 Servicios con cita → `restaurant_promo` + `appointments`

| Categoría | Diferencia | Cómo se modela |
|---|---|---|
| Peluquería | Slots | `details.requires_appointment`, `appointments` |
| Limpieza | Duración variable | `appointments.duration_minutes` |
| Reparación | Diagnóstico | `appointments.details.stage` |
| Consultoría | Por hora | `appointments.duration_minutes` |
| Fitness | Sesiones | `details.sessions[]` |

```json
{
  "benefit_description": "Corte + lavado",
  "daily_cap": 8,
  "commission_type": "percentage",
  "commission_bps": 2000,
  "service_duration_minutes": 30,
  "requires_appointment": true
}
```

### 5.3 Servicios digitales → `physical_product` con `unlimited_stock`

- `unlimited_stock = true` evita el stock finito.
- No se usa `stock_quantity: 0` para “ilimitado”: el servicio lo interpreta como sin stock.
- El PDF o enlace de acceso se entrega con el ticket.

### 5.4 Delivery / mensajería

- El rol `courier` y `delivery_type = delivery` existen en el diseño.
- `restaurant_promo` + delivery cubre comida.
- Mudanzas y envíos especiales requieren `details` (volumen, peso, frágil) y posiblemente un tipo nuevo.

---

## 6. Cómo Agregar un Tipo de Ítem

Checklist obligatorio:

1. **ADR** en `docs/adr/` justificando por qué no alcanza un tipo existente.
2. **Migración** que agrega el valor al `CHECK` de `items.type` (o a la tabla catálogo).
3. **Validación** de `details` en `internal/catalog` con un struct Go específico.
4. **Servicio:** validar campos obligatorios y reglas de stock.
5. **Contrato:** actualizar `apps/backend/api/openapi.yaml`.
6. **UI:** formulario de creación y vista de detalle.
7. **Tests:** creación, validación, stock, comisión y estado.
8. **Documentación:** este archivo, `DATABASE.md` §5 y `API_SPEC.md` §5.

> Sin los 8 pasos, el tipo queda a medias: el valor existe pero el sistema no lo entiende.

---

## 7. Matriz de Decisión Rápida

| Necesidad | Solución | Etapa |
|---|---|---|
| Vender un producto con stock | `physical_product` | 3 |
| Vender un cupo con formulario y PDF | `ticket_passage` | 3 |
| Vender una promo con beneficio | `restaurant_promo` | 3 |
| Agendar una cita | `appointments` | 3 |
| Operar un viaje de ómnibus | Dominio transporte | 4 |
| Vender asiento numerado | `event_ticket` | Propuesta |
| Alquilar propiedad por fechas | `property_rental` | Propuesta |
| Curso con certificado | `education_course` | Propuesta |
| Producto digital ilimitado | `unlimited_stock` | 3 |
| Comisión en cascada | `commission_ledger` + ledger | 4 |

---

## 8. Riesgos y Deuda

| # | Riesgo | Impacto | Mitigación |
|---|---|---|---|
| 1 | `details` sin validación | Datos inconsistentes por tipo | Struct Go por tipo + `422` |
| 2 | `stock_quantity = 0` mal interpretado | Ventas rechazadas o sobreventa | `unlimited_stock` explícito |
| 3 | Sin `unlimited_stock` | Digitales mal modelados | Incluirlo desde la Etapa 3 |
| 4 | Enums duplicados entre backend, PWA y Flutter | Deriva entre plataformas | Generar desde OpenAPI |
| 5 | `appointments` sin integración de catálogo | Citas manuales | Definir flujo en Etapa 3 |
| 6 | Transporte confundido con `ticket_passage` | Expectativa incorrecta | Dominio separado |
| 7 | Agregar tipo sin migración planificada | Deploy fallido | Checklist §6 |

Plan: [`ROADMAP.md`](ROADMAP.md) Etapa 3.

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Principal Engineer — NEXORED
