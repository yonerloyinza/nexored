# NEXORED — Flujos Operativos del Sistema

> **Flujos de usuario y reglas de negocio por dominio.**
> Versión: 3.0.0 | Fecha: 2026-12-02
> Esquema: [`DATABASE.md`](DATABASE.md). Contabilidad: [`ACCOUNTING_MODEL.md`](ACCOUNTING_MODEL.md).

---

## 1. Publicación y Curaduría de Inventario (2 Niveles)

### 1.1 Proveedor crea oferta

1. El proveedor registra su negocio (`businesses`) y su membresía `owner`.
2. Configura `catalog_visibility`: `public` o `private_group`.
3. Crea un ítem (`items`) con `base_price_minor` y `commission_minor`.
4. El servidor calcula `saas_fee_minor = commission_minor * 30 / 100` (una sola vez, entero).

### 1.2 Gestor agrega inventario

1. **Nivel 1 (directo):** el gestor agrega ítems públicos (o privados autorizados) a su landing con `gestor_proveedor_acceso_id = NULL`.
2. **Nivel 2 (importado):** si el gestor tiene `tiene_upgrade_subgestores = true`, otros gestores pueden importar sus ítems N1 con `gestor_proveedor_acceso_id = [ID líder]`.
3. **Candado anti-pirámide:** un ítem N2 no puede re-compartirse a un tercer gestor.

### 1.3 Renderizado de landing

1. Al renderizar `/{slug-gestor}`, el backend agrupa ítems por categoría.
2. Ordena por `businesses.rating_score DESC` cuando aplique.
3. Oculta nombre, teléfono y dirección real del proveedor.
4. Muestra solo información del ítem y del gestor.

---

## 2. Compra, Delivery y Doble PIN

### 2.1 Cliente compra

1. El cliente entra a `https://nexored.app/{slug-gestor}`.
2. Selecciona ítem y cantidad.
3. Si aplica delivery, elige modalidad y acepta el costo total (producto + delivery).
4. El servidor reserva stock/cupo y congela precios.
5. Genera `pickup_pin`, `closing_pin` y `public_token` de tracking.
6. La orden pasa a `reserved` con TTL.

### 2.2 Delivery de plataforma

1. Al marcarse listo el pedido, se notifica a mensajeros activos en la zona.
2. El mensajero acepta y recoge el paquete; el proveedor entrega el `pickup_pin`.
3. Estado: `paid → in_transit`.
4. El mensajero entrega al cliente, cobra el monto declarado e ingresa el `closing_pin`.
5. Estado: `in_transit → completed`.
6. El GPS se apaga y se registra el efectivo para el corte de caja.

### 2.3 Delivery propio del proveedor

1. El proveedor asigna su propio mensajero.
2. Mismo flujo de doble PIN.
3. La tarifa de delivery la configura el proveedor.

---

## 2b. Acceso del Cliente (PWA + App Móvil)

El cliente accede de dos formas con la misma identidad:

1. **PWA (sin instalación):** magic link por WhatsApp/SMS → QR, tracking, chat, boleto PDF.
2. **App móvil (Flutter):** mismo teléfono/OTP → BLE, GPS en tiempo real, push, historial completo.

Ambas comparten:

- Identidad (teléfono + OTP de 6 dígitos).
- Historial de compras.
- PINs de abordaje y cierre.
- Cuenta corriente informativa por moneda (si aplica).

La app móvil añade:

- BLE para check-in sin internet.
- GPS en tiempo real (última milla).
- Notificaciones push nativas.
- Modo offline completo (SQLite/Drift).
- Calificaciones 360°.

---

## 3. Ocupación Directa por Chófer / Dueño (Transporte)

### 3.1 Bloqueo rápido (gratis)

1. El chófer/dueño abre `trips` del día.
2. Tap “Ocupar cupo en calle (gratis)”.
3. Descuenta `available_capacity` de forma atómica.
4. Costo: 0 al gestor / 0 SaaS.
5. No genera orden ni tracking.

### 3.2 Venta directa con beneficios

1. El chófer/dueño abre el viaje.
2. Tap “Registrar pasajero con tracking”.
3. Completa datos: nombre, teléfono, parada de subida y bajada.
4. Genera `closing_pin` y `public_token`.
5. El booking pasa a `reserved`.
6. Costo: 0 al gestor, **sí paga el 30 % SaaS** sobre la comisión base.

---

## 4. Liquidación sin Prepago y Freno Automático

### 4.1 Acumulación de deuda

1. Cada orden `completed` con PIN genera el asiento de comisión.
2. La deuda informativa del proveedor se calcula desde el ledger, no desde un campo mutable.
3. El contador se actualiza al confirmar cada operación.

### 4.2 Freno por deuda

1. Si la deuda vencida alcanza `credit_limit_minor` → `businesses.status = paused_debt`.
2. Sus ítems desaparecen de todas las landings.
3. Para reactivar, el proveedor registra el pago externo con evidencia.
4. El acreedor confirma; un admin puede aprobar la reapertura con auditoría.

### 4.3 Corte semanal

1. Cada semana se genera un corte de deuda (`statements`).
2. Si vence sin pago confirmado → `paused_debt`.
3. Notificación push + email al proveedor.

---

## 5. Tracking Híbrido y Guía Virtual Offline

### 5.1 Tracking interprovincial

1. La app del chófer envía GPS cada 3–5 min.
2. Se guarda en Redis (última posición) y PostgreSQL (`gps_pings`).
3. El cliente ve el progreso en `/track/{token}`.
4. Sin cobertura, la app cachea y sincroniza al recuperar señal.

### 5.2 Tracking última milla

1. El mensajero transmite GPS cada 5–10 s por WebSocket.
2. El cliente ve la ubicación en tiempo real.
3. Al validar el `closing_pin`, el GPS se apaga.

### 5.3 PWA offline

1. El cliente instala la PWA desde `/t/{token}`.
2. Descarga `/offline-pack` (MapLibre/PMTiles + paradas + `mapa_places` + guía).
3. Funciona sin internet.
4. Muestra pines patrocinados de `mapa_places`.
5. Al entrar en una geocerca, activa la guía con voz TTS nativa (0 KB).

### 5.4 Guía virtual por geofencing

1. La app detecta GPS satelital (sin datos móviles).
2. Al entrar en el radio de un punto, muestra la tarjeta “Escuchar guía”.
3. Usa síntesis de voz nativa.
4. Muestra datos e imagen WebP.

---

## 6. Suscripciones y Monetización

### 6.1 Suscripción base del gestor

1. Plan base: landing propia + catálogo + ventas ilimitadas.
2. Pago mensual **fuera de la plataforma**; se registra como pago informativo.
3. Trial de 14 días.

### 6.2 Upgrade red de subgestores

1. Suscripción adicional mensual.
2. Habilita `tiene_upgrade_subgestores = true`.
3. Permite compartir ítems N1 con gestores afiliados.
4. División automática de comisiones (ej. 75 % vendedor / 25 % líder).

### 6.3 Pauta local en mapa offline

1. Los comercios pagan una suscripción mensual para aparecer en `mapa_places`.
2. Aparecen destacados en el mapa offline.
3. Incluye menú y pedidos anticipados.
4. `fecha_vencimiento_pauta` controla la vigencia.

---

**Documento preparado por**: Arquitecto Principal — NEXORED
**Fecha**: 2026-12-02
**Versión**: 3.0.0
