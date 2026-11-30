# NEXORED — Plan de Implementación para lo Pendiente

> **Documento de Planificación (Pre-Implementación)**
> Versión: 1.0.0 | Fecha: 2026-11-29

---

## 1. Estado Actual del Proyecto

### Backend (NestJS) — 95% Completo

| Módulo | Endpoints | Tests | Estado |
|--------|-----------|-------|--------|
| Auth | 7 | E2E | ✅ |
| Business | 8 | — | ✅ |
| Items | 8 | — | ✅ |
| Orders | 9 | — | ✅ |
| Wallet | 10 | — | ✅ |
| Chat | 6 | — | ✅ |
| Realtime | — | — | ✅ |
| Storage | 3 | — | ✅ |
| Health | 3 | — | ✅ |
| PDF | 1 | — | ✅ |
| Public | 1 | — | ✅ |
| AgentLanding | 15 | — | ✅ |
| Trips | 20+ | — | ✅ |
| Bookings | 8 | — | ✅ |
| Agents | 12 | — | ✅ |
| Commissions | 5 | — | ✅ |
| TripMessages | 6 | — | ✅ |
| Notifications | 5 | — | ✅ |
| Sync | 2 | — | ✅ |
| Gps | 3 | — | ✅ |
| Parcels | 7 | — | ✅ |
| Reviews | 3 | — | ✅ |
| Transfers | 2 | — | ✅ |
| Copilot | 4 | — | ✅ |

**Total: 130+ endpoints, 11 módulos de transporte, typecheck 0 errores, build exitoso**

### Frontend — 40% Completo

| App | Páginas | Estado |
|-----|---------|--------|
| PWA (Next.js) | 5 (ticket, history, landing, passenger, root) | 🟡 Base |
| Admin Panel (Next.js) | 1 (dashboard stub) | 🔲 Stub |
| Mobile (Flutter) | Stubs only | 🔲 No implementado |

---

## 2. Lo que Falta por Implementar

### Grupo A: Mobile App (Flutter) — 6-8 semanas

#### A1. Base de Datos Drift (SQLite) — Semana 1
- [ ] Crear tablas Drift para todas las entidades de transporte
- [ ] Crear DAOs para trips, bookings, parcels, messages, sync_queue
- [ ] Implementar migraciones de schema (version 1 → 2)
- [ ] Tests con base de datos in-memory

#### A2. Pantallas de Chófer — Semana 2-3
- [x] `DriverCabinHost` — Cabina operativa (abordaje, cobro, paradas, alertas, chat) ✅
- [ ] `TripCreator` — Creación de rutas y viajes (origen, destino, paradas, capacidad, precio, agentes)
- [ ] `BoardingScanner` — Escaneo QR de pasajeros (Mobile Scanner)
- [ ] `ParcelRegistration` — Registro de encomiendas (foto, remitente, destinatario, parada)
- [ ] `TripManifest` — Manifiesto de pasajeros y encomiendas
- [ ] `IncidentReport` — Reporte de incidencias (rotura, retraso, desvío)

#### A3. Pantallas de Ayudante/Cobrador — Semana 3
- [ ] `AssistantHost` — Vista del ayudante (abordaje, cobro, encomiendas, alertas, chat)
- [ ] `PassengerList` — Lista de pasajeros con acciones rápidas
- [ ] `StopTimeline` — Línea de tiempo de paradas

#### A4. Pantallas de Agente — Semana 4
- [ ] `AgentControlTowerHost` — Dashboard multi-chófer con filtros
- [ ] `TripDetailView` — Vender cupo, mis pasajeros, mapa
- [ ] `AgentCommissionsView` — Balance, subagentes, comisiones
- [ ] `QuickSell` — Venta rápida (15 segundos por cupo)

#### A5. Pantallas de Pasajero — Semana 4-5
- [ ] `PassengerActiveTripsHost` — Boleto + tracking + chat
- [ ] `TicketView` — QR gigante + estado + mapa
- [ ] `TerminalAlertView` — Alertas con cuenta regresiva
- [ ] `RatingScreen` — Calificación 360° post-viaje

#### A6. BLE Layer — Semana 5-6
- [ ] Agregar `flutter_blue_plus` y `ble_peripheral`
- [ ] Implementar `BleAdvertiser` (chófer = Peripheral/GATT Server)
- [ ] Implementar `BleScanner` (pasajero = Central/Client)
- [ ] Protocolo de anuncios BLE (Advertising payload < 60 bytes)
- [ ] Cifrado por viaje (AES-128/ChaCha20 con `ble_session_key`)
- [ ] Chat directo 1 a 1 sobre BLE GATT (máx 180 bytes/paquete)
- [ ] Check-in/validación de abordaje por BLE (token HMAC)
- [ ] Modo Low Power / Balanced según estado del viaje
- [ ] Tests BLE en device lab

#### A7. Offline Sync Engine — Semana 6-7
- [ ] Crear tabla `sync_outbox` en Drift
- [ ] Implementar `SyncEngine` (dedicated isolate)
- [ ] Implementar Store & Forward (SQLite → PostgreSQL batch)
- [ ] Implementar dedup por `client_sync_id`
- [ ] Implementar reconciliación de conflictos (server-wins para finanzas, LWW para chat)
- [ ] Implementar cierre de sesión con verificación de sync pendiente
- [ ] Tests: Sync offline→online, dedup, conflict resolution

#### A8. GPS Tracking (Mobile) — Semana 7
- [ ] Integrar geolocator en Flutter
- [ ] Implementar envío de GPS pings al backend
- [ ] Implementar tracking en mapa (flutter_map o google_maps_flutter)
- [ ] Implementar bloqueo de teclado del chófer a >10 km/h
- [ ] Tests: GPS accuracy, batería

### Grupo B: Admin Panel (Next.js) — 3-4 semanas

#### B1. Scaffold y Layout — Semana 1
- [ ] Configurar Next.js 14 + Tailwind + shadcn/ui
- [ ] Sidebar navigation + header + content area
- [ ] Auth guard (login → dashboard)
- [ ] Socket.io client para realtime

#### B2. Dashboard en Vivo — Semana 1-2
- [ ] Mapa con ómnibus en vivo (Mapbox/Leaflet)
- [ ] Métricas en tiempo real (viajes activos, pasajeros, ocupación)
- [ ] Alertas críticas (averías, retrasos)
- [ ] Lista de viajes activos

#### B3. Gestión de Viajes — Semana 2
- [ ] CRUD de viajes (crear, editar, cancelar)
- [ ] Gestión de rutas y paradas
- [ ] Gestión de vehículos
- [ ] Asignación de agentes y comisiones

#### B4. Gestión de Agentes — Semana 2-3
- [ ] Árbol de agentes N:M (visualización jerárquica)
- [ ] Comisiones por viaje y por agente
- [ ] Liquidaciones (lista, confirmar, disputar)
- [ ] Gestión de subagentes

#### B5. Reportes — Semana 3
- [ ] Reportes de liquidación (por viaje, por agente, por período)
- [ ] Métricas de ocupación y puntualidad
- [ ] Ratings 360° summary
- [ ] Exportación a PDF/CSV

#### B6. Configuración — Semana 3-4
- [ ] Gestión de suscripciones SaaS
- [ ] Perfil del operador
- [ ] Preferencias de notificación
- [ ] Configuración de comisiones por defecto

### Grupo C: PWA Pasajero (Next.js) — 2-3 semanas

#### C1. Boleto Digital — Semana 1
- [ ] Página `/passenger` — Boleto QR gigante + estado
- [ ] Página `/passenger/track/:tripId` — Mapa en vivo
- [ ] Página `/passenger/chat/:tripId` — Chat con tripulación
- [ ] Alertas de terminal con cuenta regresiva
- [ ] Calificación post-viaje

#### C2. Offline Básico — Semana 1-2
- [ ] Service Worker cache de boleto activo
- [ ] IndexedDB para datos del viaje
- [ ] Modo offline (visualización sin red)

#### C3. Chat Privado — Semana 2
- [ ] Chat 1 a 1 con tripulación
- [ ] Botones de respuesta rápida
- [ ] Indicador de transporte (online/offline/BLE)

### Grupo D: Backend — Deuda Técnica y Mejoras — 2-3 semanas

#### D1. RLS (Row-Level Security) — Semana 1
- [ ] Migración con políticas RLS para todas las tablas tenant
- [ ] Función `current_business_id()` en PostgreSQL
- [ ] `SET LOCAL app.current_business_id` en middleware
- [ ] Tests de aislamiento multi-tenant

#### D2. Corrección de Prisma Extension — Semana 1
- [ ] Asignar instancia extendida a `PrismaService`
- [ ] Migrar de singleton a `AsyncLocalStorage`
- [ ] Tests de concurrencia

#### D3. BusinessScopeGuard — Semana 1
- [ ] Solo path param (eliminar body/query)
- [ ] Logger estructurado (eliminar console.log)
- [ ] Tests de bypass

#### D4. Role.SYSTEM — Semana 1
- [ ] Agregar `SYSTEM` al enum Prisma `Role`
- [ ] Migración de enum
- [ ] Actualizar `expire()` en OrderStateMachine

#### D5. Wallet.holdAmount — Semana 1
- [ ] Corregir: solo mover a `held_balance`, no decrementar `balance`
- [ ] Tests de availableBalance

#### D6. ChatGateway CORS — Semana 1
- [ ] Reemplazar `origin: '*'` con allowlist
- [ ] Validar namespace dinámico
- [ ] Tests de conexión cruzada

#### D7. PWA Tokens — Semana 2
- [ ] Migrar de `localStorage` a cookie HttpOnly
- [ ] Access token en memoria
- [ ] Refresh token en cookie Secure

#### D8. get_subordinate_agents() — Semana 2
- [ ] Migración SQL de la función recursiva
- [ ] Tests de privacidad jerárquica

### Grupo E: Testing — 2-3 semanas

#### E1. Unit Tests (Backend) — Semana 1-2
- [ ] TripsService (≥90% coverage)
- [ ] BookingsService (≥90% coverage)
- [ ] AgentsService (≥90% coverage)
- [ ] CommissionsService (≥90% coverage)
- [ ] TripMessagesService (≥90% coverage)
- [ ] NotificationsService (≥90% coverage)
- [ ] SyncService (≥90% coverage)
- [ ] GpsService (≥90% coverage)
- [ ] ParcelsService (≥90% coverage)
- [ ] ReviewsService (≥90% coverage)
- [ ] TransfersService (≥90% coverage)
- [ ] CopilotService (≥90% coverage)

#### E2. E2E Tests (Backend) — Semana 2-3
- [ ] Viaje completo (publicar → vender → abordar → terminar)
- [ ] Comisiones en cascada (verificación de suma)
- [ ] Transbordo (migración atómica)
- [ ] Sync offline (dedup, conflict resolution)
- [ ] Aislamiento multi-tenant (cross-tenant access denied)
- [ ] BLE sync (mock)

#### E3. Mobile Tests (Flutter) — Semana 2-3
- [ ] Widget tests: Scanner, Wallet, OrderDetail, Cabina
- [ ] Integration tests: offline→online sync
- [ ] Drift: in-memory database para DAOs

#### E4. PWA Tests — Semana 3
- [ ] Playwright: magic link, ticket offline, historial OTP
- [ ] Lighthouse CI: PWA score ≥ 90

### Grupo F: Deploy — 1-2 semanas

#### F1. Docker Production — Semana 1
- [ ] Multi-stage builds para backend + PWA + admin-panel
- [ ] Imágenes Docker con usuario no-root
- [ ] Health checks en todos los servicios
- [ ] Docker Compose production override

#### F2. CI/CD — Semana 1
- [ ] GitHub Actions: lint → typecheck → test → build → security → deploy
- [ ] Testcontainers para PostgreSQL/PostGIS + Redis
- [ ] Trivy vulnerability scanning
- [ ] Deploy a staging (push a develop)
- [ ] Deploy a producción (tag v*, manual approval)

#### F3. Producción — Semana 2
- [ ] Configurar secrets (Doppler/1Password/Vault)
- [ ] Configurar dominio y SSL (Let's Encrypt)
- [ ] Configurar monitoring (Prometheus + Grafana)
- [ ] Configurar logging (pino + Loki)
- [ ] Configurar backups (PostgreSQL daily dumps)
- [ ] Deploy a staging
- [ ] Deploy a producción

---

## 3. Matriz de Dependencias

```
Grupo A (Mobile)     ──→ Grupo E (Testing)
Grupo B (Admin)      ──→ Grupo E (Testing)
Grupo C (PWA)        ──→ Grupo E (Testing)
Grupo D (Backend)    ──→ Grupo E (Testing)
Grupo E (Testing)    ──→ Grupo F (Deploy)
```

### Paralelización

| Semana | Grupo A | Grupo B | Grupo C | Grupo D | Grupo E | Grupo F |
|--------|---------|---------|---------|---------|---------|---------|
| 1 | A1, A2 | B1 | C1 | D1, D2, D3 | — | — |
| 2 | A3, A4 | B2, B3 | C2 | D4, D5, D6 | E1 (start) | — |
| 3 | A5, A6 | B4, B5 | C3 | D7, D8 | E1 (cont) | — |
| 4 | A7, A8 | B6 | — | — | E2, E3 | — |
| 5 | — | — | — | — | E4 | F1, F2 |
| 6 | — | — | — | — | — | F3 |

**Duración total: 6 semanas** (después de Fases 1-5)

---

## 4. Priorización

### P0 (Crítico para producción)
1. Grupo D (deuda técnica backend)
2. Grupo A (mobile screens + offline sync)
3. Grupo E (tests)

### P1 (Importante)
4. Grupo B (admin panel)
5. Grupo C (passenger web PWA)
6. Grupo F (deploy)

### P2 (Deseable)
7. BLE Layer (Flutter)
8. Copilot/Assistant UI
9. Admin Panel completo

---

## 5. Resumen Ejecutivo

### Lo que ya está implementado (Backend)
- ✅ 130+ endpoints REST
- ✅ 11 módulos de transporte
- ✅ Auth (InsForge + fallback local)
- ✅ Multi-tenant SaaS
- ✅ Wallets multi-moneda + Settlements
- ✅ Chat + Notificaciones + GPS + Sync
- ✅ PDF + Agent Landings
- ✅ Documentación completa (7 docs, 5,431 líneas)
- ✅ Test scripts (5 Python scripts, 52+ tests)

### Lo que falta (Frontend/Mobile/Deploy)
- 🔲 Mobile App completa (Flutter screens + BLE + offline sync)
- 🔲 Admin Panel (Next.js dashboard)
- 🔲 Passenger Web PWA (boleto + tracking + chat)
- 🔲 Cobertura de tests (≥90% unit, E2E flujos)
- 🔲 RLS en PostgreSQL
- 🔲 Corrección de deuda técnica (6 items)
- 🔲 Deploy a producción

### Esfuerzo Restante
- **Mobile (Flutter)**: 6-8 semanas
- **Admin Panel (Next.js)**: 3-4 semanas
- **PWA Pasajero**: 2-3 semanas
- **Testing**: 2-3 semanas
- **Deploy**: 1-2 semanas
- **Deuda técnica**: 1-2 semanas
- **Total**: ~15-22 semanas

### Recomendación
Comenzar por **Grupo D (deuda técnica)** + **Grupo A (mobile base)** en paralelo, ya que no tienen dependencias entre sí. Luego Grupo B, C, E, F secuencialmente.

---

**Documento preparado por**: Arquitecto Principal — NEXORED
**Fecha**: 2026-11-29
**Versión**: 1.0.0
**Estado**: Pendiente de aprobación para implementación