# NEXORED — Flujo Completo del Ecosistema

> **Diagramas de flujo: apps, servicios y relaciones.**
> Versión: 2.0.0 | Fecha: 2026-12-02
> Detalle técnico: [`ARCHITECTURE.md`](ARCHITECTURE.md).

---

## 1. Vista General

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                          NEXORED — FLUJO COMPLETO                            │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  PROVEEDOR   │  │    GESTOR    │  │  MENSAJERO   │  │   CLIENTE    │     │
│  │ (Dueño/      │  │  (Afiliado)  │  │  (Delivery)  │  │   (Final)    │     │
│  │  Chofer)     │  │              │  │              │  │              │     │
│  │ App Flutter  │  │ App Flutter  │  │ App Flutter  │  │ PWA Next.js  │     │
│  │              │  │              │  │              │  │              │     │
│  │ • Viajes     │  │ • Landings   │  │ • Rutas      │  │ • Magic link │     │
│  │ • Flota      │  │ • Ventas     │  │ • Scan #1/#2 │  │ • QR         │     │
│  │ • Finanzas   │  │ • Comisiones │  │ • Caja       │  │ • Tracking   │     │
│  │ • Personal   │  │ • Chat       │  │ • Chat       │  │ • Historial  │     │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │
│         │                 │                 │                 │             │
│         └─────────────────┼─────────────────┼─────────────────┘             │
│                           ▼                 ▼                               │
│              ┌────────────────────────────────────────┐                     │
│              │          EDGE (Traefik)                │                     │
│              │   TLS | rate limit | CORS | routing    │                     │
│              └───────────────────┬────────────────────┘                     │
│                                  ▼                                          │
│              ┌────────────────────────────────────────┐                     │
│              │       BACKEND GO (Gin, modular)        │                     │
│              │  Auth | Tenancy | Ledger | Catalog     │                     │
│              │  Orders | Transport | Sync | Reports   │                     │
│              └───┬──────────┬──────────┬──────────┬───┘                     │
│                  │          │          │          │                         │
│           ┌──────▼───┐ ┌────▼────┐ ┌───▼─────┐ ┌──▼──────────────┐         │
│           │PostgreSQL│ │ Redis   │ │ RustFS  │ │ VictoriaStack   │         │
│           │16+PostGIS│ │+Asynq   │ │ S3 API  │ │ metrics/logs    │         │
│           └──────────┘ └─────────┘ └─────────┘ │ traces/alerts   │         │
│                                                 └─────────────────┘         │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Flujo de Compra (Cliente)

```
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
│ 1. Abrir│──▶│ 2. Ver  │──▶│ 3. Pagar│──▶│ 4. QR   │──▶│ 5. Viajar│
│ magic   │   │ boleto  │   │ fuera   │   │ abordaje│   │         │
│ link    │   │         │   │ plataf. │   │         │   │         │
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘
     │             │             │             │             │
     ▼             ▼             ▼             ▼             ▼
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
│ PWA     │   │ PWA     │   │ Negocio │   │ Chófer  │   │Tracking │
│ /t/     │   │ /t/     │   │ (cajero │   │ escanea │   │ en vivo │
│ {token} │   │ {token} │   │ o dueño)│   │ QR      │   │         │
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘
```

> El pago ocurre **fuera** de la plataforma. El negocio lo registra con evidencia; el sistema concilia.

---

## 3. Flujo de Venta (Gestor)

```
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
│ 1. Login│──▶│ 2. Ver  │──▶│ 3. Crear│──▶│ 4. Share│──▶│ 5. Track│
│ app     │   │ viajes  │   │ reserva │   │ WhatsApp│   │         │
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘
     │             │             │             │             │
     ▼             ▼             ▼             ▼             ▼
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
│ Flutter │   │ Torre   │   │ Booking │   │ Magic   │   │Gorilla  │
│ app     │   │ control │   │ + QR    │   │ link    │   │WebSocket│
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘
```

**Regla de servidor:** el `driver_id` y el `sold_by_user_id` se derivan del token y de la red de agentes. Nunca del payload.

---

## 4. Flujo de Entrega (Mensajero)

```
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
│ 1. Login│──▶│ 2. Ver  │──▶│ 3. Scan │──▶│ 4. Scan │──▶│ 5. Caja │
│ app     │   │ envíos  │   │ #1      │   │ #2      │   │         │
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘
     │             │             │             │             │
     ▼             ▼             ▼             ▼             ▼
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
│ Flutter │   │ Rutas   │   │Recogida │   │ Entrega │   │ Corte   │
│ app     │   │ zona    │   │(PIN)    │   │(PIN)    │   │ de caja │
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘
```

- Scan #1: `paid → in_transit`.
- Scan #2: `in_transit → completed`.
- COD: el efectivo declarado se compara contra lo esperado; la diferencia queda visible.

---

## 5. Flujo de Liquidación Informativa

```
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
│ 1. Viaje│──▶│ 2. Cas- │──▶│ 3. Ges- │──▶│ 4. Ope- │──▶│ 5. Con- │
│ fin     │   │ cada   │   │ tor ve  │   │ rador  │   │ firmar  │
│         │   │ ledger │   │ saldo   │   │ paga   │   │ recibo  │
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘
     │             │             │             │             │
     ▼             ▼             ▼             ▼             ▼
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
│ Trip    │   │Commission│  │ Cuenta  │   │Payment  │   │ Asiento │
│ finished│   │ N3→N2→N1│   │corriente│   │+ evidencia│ │ payment │
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘
```

> El dinero se movió fuera. El ledger registra el hecho y lo concilia. Sin custodia, sin payout.

---

## 6. Resumen de Relaciones

```
                    ┌─────────────┐
                    │  PROVEEDOR  │
                    │  (Negocio)  │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │  GESTORES   │
                    │  (N1 + N2)  │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │  MENSAJEROS │
                    │  (Delivery) │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │  CLIENTES   │
                    │   (Final)   │
                    └─────────────┘
```

Relaciones:

- Proveedor → gestores (N:M, máximo 2 niveles).
- Gestor → clientes (landing propia).
- Proveedor → mensajeros (delivery propio o red de la plataforma).
- Mensajero → cliente (entrega con doble PIN).
- Proveedor → liquidación (comisión del gestor + 30 % SaaS).
- Gestor → liquidación (comisión neta).
- Mensajero → liquidación (tarifa + COD).

---

**Documento preparado por**: Arquitecto Principal — NEXORED
**Fecha**: 2026-12-02
**Versión**: 2.0.0
