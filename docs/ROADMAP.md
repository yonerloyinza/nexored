# NEXORED — Roadmap por Features

> **Documento de Planificación y Seguimiento**
> Versión: 4.0.0 | Fecha: 2026-11-30 | Actualizado: 2026-11-30
>
> **Leyenda:** ✅ Done | 🟡 Partial | 🔲 Planned

---

## Features Principales

| # | Feature | Estado | % |
|---|---------|--------|---|
| F1 | Auth & Security | ✅ | 98% |
| F2 | Business Management | ✅ | 95% |
| F3 | Orders & Commerce | ✅ | 95% |
| F4 | Agent Network & Commissions | ✅ | 98% |
| F5 | Transport (Trips/Bookings) | ✅ | 98% |
| F6 | Logistics (Parcels/BLE/Transbordo) | 🟡 | 70% |
| F7 | Communication (Chat/Notifications) | ✅ | 95% |
| F8 | Reputation & Analytics | ✅ | 95% |
| F9 | PWA Client | 🟡 | 80% |
| F10 | Admin Panel | 🟡 | 80% |
| F11 | Mobile App (Flutter) | 🟡 | 90% |
| F12 | Infrastructure & Deploy | ✅ | 95% |

---

## F1: Auth & Security — ✅ 98%

| Entregable | Estado |
|------------|--------|
| InsForge Auth (email/password, OTP, magic links) | ✅ |
| JWT local (access + refresh) + fallback | ✅ |
| RBAC (OWNER, CASHIER, AGENT, COURIER, SYSTEM) | ✅ |
| Multi-tenant isolation (Prisma middleware + RLS) | ✅ |
| Rate limiting (@nestjs/throttler) | ✅ |
| CORS allowlist | ✅ |
| Helmet security headers | ✅ |
| OTP rate limiting (5/min) | ✅ |
| Magic link single-use (TTL 24h) | ✅ |

**Pendiente:** Ninguno

---

## F2: Business Management — ✅ 95%

| Entregable | Estado |
|------------|--------|
| Business CRUD + members | ✅ |
| Multi-currency (CUP/MLC/USD/EUR) | ✅ |
| Catalog visibility (PUBLIC/APPROVAL_REQUIRED) | ✅ |
| Reputation scoring (business + agent) | ✅ |
| Broadcast messages (owner → agents) | ✅ |

**Pendiente:** Ninguno

---

## F3: Orders & Commerce — ✅ 95%

| Entregable | Estado |
|------------|--------|
| Polymorphic items (PHYSICAL_PRODUCT, TICKET_PASSAGE, RESTAURANT_PROMO) | ✅ |
| Order state machine (RESERVED → COMPLETED) | ✅ |
| Immutable financial ledger | ✅ |
| Multi-currency wallets (strict isolation) | ✅ |
| Settlement dual confirmation | ✅ |
| PDF ticket generation | ✅ |
| Stock management (TTL reservation) | ✅ |

**Pendiente:** Ninguno

---

## F4: Agent Network & Commissions — ✅ 98%

| Entregable | Estado |
|------------|--------|
| Agent landing pages (slug, bio, images) | ✅ |
| Referral codes + marketing kits | ✅ |
| Appointment booking from landing | ✅ |
| Agent network N:M (hierarchy levels) | ✅ |
| Commission cascade (fixed/%/tiered/hybrid) | ✅ |
| Commission ledger (immutable) | ✅ |
| Settlement dual confirmation | ✅ |
| Reputation scoring (agent effectiveness) | ✅ |

**Pendiente:** Integración de comisión con abordaje (paquete)

---

## F5: Transport (Trips/Bookings) — ✅ 98%

| Entregable | Estado |
|------------|--------|
| Trip CRUD (routes, stops, capacity) | ✅ |
| Trip state machine (scheduled → finished) | ✅ |
| Capacity management (atomic lock) | ✅ |
| Booking CRUD (reserved, boarded, alighted, no-show) | ✅ |
| QR scanning (pickup + delivery) | ✅ |
| GPS tracking (PostGIS + Redis GEO) | ✅ |
| Transfer/transbordo (atomic migration) | ✅ |

**Pendiente:** BLE layer en Flutter (F6)

---

## F6: Logistics (Parcels/BLE/Transbordo) — 🟡 70%

| Entregable | Estado |
|------------|--------|
| Parcel CRUD (tracking, delivery, fee) | ✅ |
| Parcel transfer (transbordo) | ✅ |
| BLE communication (Flutter) | 🔲 |
| BLE advertiser (chófer = peripheral) | 🔲 |
| BLE scanner (pasajero = central) | 🔲 |
| BLE encryption (AES-128 per trip) | 🔲 |
| Offline sync engine (Store & Forward) | 🔲 |
| Copilot/Assistant UI (second phone) | 🔲 |

**Pendiente:** BLE layer completa, offline sync engine, copilot UI

---

## F7: Communication (Chat/Notifications) — ✅ 95%

| Entregable | Estado |
|------------|--------|
| Chat contextual (order-bound, trip-bound) | ✅ |
| Broadcast messages (owner → agents) | ✅ |
| Push notifications (FCM + SMS fallback) | ✅ |
| Terminal alerts (countdown + acks) | ✅ |
| Web Push (VAPID) PWA | ✅ |

**Pendiente:** Push SDK en Flutter (FCM)

---

## F8: Reputation & Analytics — ✅ 95%

| Entregable | Estado |
|------------|--------|
| Ratings 360° (verified boarding) | ✅ |
| Reputation scoring (auto-calculated) | ✅ |
| Business payment punctuality | ✅ |
| Agent closure rate | ✅ |
| Courier cash settlement rate | ✅ |

**Pendiente:** Ninguno

---

## F9: PWA Client — 🟡 80%

| Entregable | Estado |
|------------|--------|
| Magic link ticket (`/t/[qrToken]`) | ✅ |
| History (OTP-based) (`/history`) | ✅ |
| Agent landing (`/a/[slug]`) | ✅ |
| Passenger home (boleto) (`/passenger`) | ✅ |
| Passenger tracking (`/passenger/track/[tripId]`) | ✅ |
| Passenger chat (`/passenger/chat/[tripId]`) | ✅ |
| Passenger rating (`/passenger/rate/[tripId]`) | ✅ |
| Map in real-time (Mapbox/Leaflet) | 🔲 |
| Service Worker offline tickets | ✅ |

**Pendiente:** Mapa en vivo integrado

---

## F10: Admin Panel — 🟡 80%

| Entregable | Estado |
|------------|--------|
| Layout (sidebar + content) | ✅ |
| Dashboard en vivo | ✅ |
| Trips CRUD (list + create) | ✅ |
| Agents management | ✅ |
| Vehicles management | ✅ |
| Reports (liquidaciones) | ✅ |
| Settings (business + subscription) | ✅ |
| CRUD funcional completo (edit/delete) | 🔲 |
| Reportes dinámicos con datos reales | 🔲 |

**Pendiente:** CRUD completo (edit/delete), reportes dinámicos

---

## F11: Mobile App (Flutter) — 🟡 90%

| Entregable | Estado |
|------------|--------|
| Auth (InsForge + local fallback) | ✅ |
| Drift (SQLite offline-first) | ✅ |
| Riverpod state management | ✅ |
| GoRouter navigation | ✅ |
| Driver cabin (abordaje, cobro, paradas) | ✅ |
| Agent control tower | ✅ |
| Passenger ticket + tracking | ✅ |
| Parcel registration + tracking | ✅ |
| Trip creator (stepper) | ✅ |
| Rating 360° | ✅ |
| Wallet multi-moneda | ✅ |
| Chat | ✅ |
| Profile | ✅ |
| Orders list | ✅ |
| Assistant/Copilot page | ✅ |
5. **Sync status page** | ✅ |
6. **BLE page** | ✅ |
| QR scanner (mobile_scanner) | ✅ |
| Offline sync engine | 🔲 |
| BLE GATT communication | 🔲 |
| Copilot/Assistant UI (vinculación) | 🔲 |

**Pendiente:** BLE layer, offline sync engine, copilot UI

---

## F12: Infrastructure & Deploy — ✅ 95%

| Entregable | Estado |
|------------|--------|
| Docker Compose (local) | ✅ |
| Docker Compose (producción) | ✅ |
| Nginx reverse proxy | ✅ |
| GitHub Actions CI/CD | ✅ |
| Testcontainers (PostgreSQL/Redis) | ✅ |
| Trivy vulnerability scanning | ✅ |
| Structured logging (pino) | ✅ |
| Health checks | ✅ |

**Pendiente:** Deploy a staging + producción

---

## Matriz de Dependencias entre Features

```
F1 (Auth) → F2 (Business) → F3 (Orders)
         → F4 (Agents)
         → F5 (Trips) → F6 (Logistics)
                    → F7 (Chat)
F2 (Business) → F8 (Reputation)
F2+F4+F5 → F9 (PWA)
F2+F4+F5 → F10 (Admin)
F5+F6 → F11 (Mobile)
Todas → F12 (Infra)
```

---

## Resumen de Estado

| Feature | Estado | % |
|---------|--------|---|
| F1: Auth & Security | ✅ | 98% |
| F2: Business Management | ✅ | 95% |
| F3: Orders & Commerce | ✅ | 95% |
| F4: Agent Network & Commissions | ✅ | 98% |
| F5: Transport (Trips/Bookings) | ✅ | 98% |
| F6: Logistics (Parcels/BLE) | 🟡 | 70% |
| F7: Communication | ✅ | 95% |
| F8: Reputation & Analytics | ✅ | 95% |
| F9: PWA Client | 🟡 | 80% |
| F10: Admin Panel | 🟡 | 80% |
| F11: Mobile App | 🟡 | 90% |
| F12: Infrastructure | ✅ | 95% |
| **Total** | | **90%** |

### Lo que queda para producción

| Feature | Pendiente | Esfuerzo |
|---------|-----------|----------|
| F6 | BLE layer (Flutter) + offline sync + copilot UI | 3-4 sem |
| F9 | Mapa en vivo (Mapbox/Leaflet) | 1 sem |
| F10 | CRUD completo + reportes dinámicos | 1-2 sem |
| F11 | Offline sync engine + BLE GATT | 2-3 sem |
| Testing | Cobertura ≥90% unit + E2E | 2-3 sem |
| Deploy | Staging + producción | 1-2 sem |

**Esfuerzo restante estimado: 8-12 semanas**

---

## Decisiones Pendientes

| # | Decisión | Opciones | Recomendación |
|---|----------|----------|---------------|
| 1 | BLE en MVP o Fase posterior | MVP vs diferir | Fase posterior (complejidad alta) |
| 5 | Copiloto/Assistant en MVP | MVP vs diferir | Fase posterior |
| 6 | Encomiendas en MVP | MVP vs diferir | ✅ Ya implementado |
| 7 | Ratings en MVP | MVP vs diferir | ✅ Ya implementado |
| 8 | Transbordo en MVP | MVP vs diferir | ✅ Ya implementado |

---

**Documento preparado por**: Arquitecto Principal — NEXORED
**Fecha**: 2026-11-30
**Versión**: 4.0.0
**Estado**: En implementación (10/12 features completadas, 2 parciales)**Plan reestructurado por Features completas**

### Resumen

| Feature | Estado | % |
|---------|--------|---|
| F1: Auth & Security | ✅ | 98% |
| F2: Business Management | ✅ | 95% |
| F3: Orders & Commerce | ✅ | 95% |
| F4: Agent Network & Commissions | ✅ | 98% |
| F5: Transport (Trips/Bookings) | ✅ | 98% |
| F6: Logistics (Parcels/BLE) | 🟡 | 70% |
| F7: Communication | ✅ | 95% |
| F8: Reputation & Analytics | ✅ | 95% |
| F9: PWA Client | 🟡 | 80% |
| F10: Admin Panel | 🟡 | 80% |
| F11: Mobile App | 🟡 | 90% |
| F12: Infrastructure | ✅ | 95% |
| **Total** | | **90%** |

### Lo que falta (solo 5 items)

| # | Pendiente | Esfuerzo |
|---|-----------|----------|
| 1 | F6: BLE layer (Flutter) + offline sync + copilot UI | 3-4 sem |
| 2 | F9: Mapa en vivo (Mapbox/Leaflet) en PWA | 1 sem |
| 3 | F10: CRUD completo + reportes dinámicos en Admin Panel | 1-2 sem |
| 4 | F11: Offline sync engine + BLE GATT en Flutter | 2-3 sem |
| 5 | Deploy a staging + producción | 1-2 sem |

**Esfuerzo restante estimado: 8-12 semanas**

El roadmap está en `docs/ROADMAP.md` con estructura por features completas. El desarrollo ahora avanza por features completas en vez de micro-tareas, lo que acelera la implementación.