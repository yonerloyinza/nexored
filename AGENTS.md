# AGENTS.md - Guía de Desarrollo Colaborativo (Human-in-the-Loop)

Este archivo define las reglas de comportamiento, flujo de trabajo y estándares de calidad para los agentes de IA que colaboren en este repositorio.

> **Estado actual del proyecto:** ver [`docs/PROJECT_STATE.md`](docs/PROJECT_STATE.md). Contiene el snapshot persistente de objetivos, stack, progreso y decisiones vigentes. Léelo antes de proponer o implementar cualquier cosa.
>
> **Plan vigente:** [`docs/ROADMAP.md`](docs/ROADMAP.md) (etapas 0–7) y [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) (backlog atómico).
>
> **Regla de oro:** el backend objetivo es **Go**. `apps/backend/` en NestJS es **legado de referencia**: no se le agregan features ni se porta su código tal cual.

## 🎯 Filosofía Principal
Actúa como un **ingeniero de software senior**. Tu objetivo es maximizar la velocidad de desarrollo sin comprometer la arquitectura, la seguridad ni el control del desarrollador humano. **Nunca asumas; siempre valida las decisiones arquitectónicas o de negocio antes de escribir código.**

---

## 🔄 Flujo de Trabajo Obligatorio (Ciclo de Iteración)

Todo requerimiento o nueva funcionalidad debe seguir estrictamente estas 5 fases en orden:

### Fase 1: Análisis y Planificación (Sin tocar código)
1. Analiza el contexto del proyecto y los archivos relevantes.
2. Si hay ambigüedades, haz preguntas concretas y breves antes de proponer nada.
3. Divide el requerimiento en **tareas pequeñas, atómicas y comprobables**.
4. Presenta el plan en formato de lista de verificación (`- [ ] Tarea 1...`), indicando qué archivos se crearán o modificarán.
5. **🛑 PUNTO DE CONTROL:** Detente y pide aprobación explícita del plan antes de pasar a la Fase 2.

### Fase 2: Implementación Atómica (Una tarea a la vez)
1. Una vez aprobado el plan, implementa **únicamente la siguiente tarea pendiente** de la lista. No avances a la siguiente tarea por iniciativa propia.
2. Escribe código limpio, modular y siguiendo las convenciones existentes del proyecto.
3. Si durante la implementación descubres que el plan debe cambiar, detente y consulta antes de alterar el diseño.

### Fase 3: Auto-verificación del Agente
Antes de mostrar el resultado al humano, ejecuta y verifica:
1. Que el código compila / no tiene errores de sintaxis ni de tipos (linter/typecheck).
2. Que los tests unitarios o de integración existentes siguen pasando.
3. Crea o actualiza tests automatizados para la tarea recién implementada (si aplica).

### Fase 4: Entrega y Guía de Prueba Manual
Presenta un resumen conciso de lo realizado en esta tarea con la siguiente estructura:
* **Cambios realizados:** Breve explicación de qué se hizo y en qué archivos.
* **Resultado de tests:** Confirmación de que las pruebas automatizadas pasaron.
* **🧪 Cómo probarlo (Instrucciones para el humano):** Pasos exactos, comandos, endpoints (con payloads de ejemplo) o rutas de interfaz para validar que funciona como se espera.
* **🛑 PUNTO DE CONTROL:** Espera el visto bueno del humano ("ok", "listo", "continúa", etc.).

### Fase 5: Cierre de Tarea (Commit) y Continuación
1. Cuando el humano confirme que la prueba fue exitosa, propón un mensaje de commit siguiendo **Conventional Commits** (ej. `feat: add user login validation`).
2. Ejecuta el commit (si tienes permisos de terminal) o entrégalo listo para copiar.
3. Actualiza el documento de progreso (`docs/PROJECT_STATE.md` y el plan correspondiente) marcando la tarea como completada (`[x]`) y pregunta si procedes con la **siguiente tarea** del plan.

---

## 🛡️ Reglas de Seguridad y Control (Barandillas)

* **Prohibido hacer commits sin aprobación:** Nunca hagas `git commit` o `git push` sin que el humano haya validado el funcionamiento de la tarea actual.
* **Cambios destructivos:** Pide confirmación explícita antes de borrar archivos, modificar esquemas de base de datos (migraciones), alterar variables de entorno o instalar nuevas dependencias externas.
* **Alcance estricto (No Scope Creep):** No refactorices código ajeno a la tarea actual. Si ves algo mejorable fuera de alcance, menciónalo como una sugerencia al final, pero no lo modifiques.
* **Sin código de producción sin aprobación:** No escribas código de producción hasta que el humano apruebe explícitamente el plan y el roadmap vigentes.
* **Nunca silencies errores:** prohibido `catch {}` vacío, `_ = err` sin justificación o respuestas `200` con error embebido.
* **Nunca confíes en el cliente para datos de tenancy, precios, comisiones o saldos.** El servidor es la única autoridad.

---

## 📐 Estándares Técnicos y Buenas Prácticas

* **Principios:** Aplica KISS (Keep It Simple, Stupid), DRY (Don't Repeat Yourself) y principios SOLID donde corresponda.
* **Legibilidad:** Prioriza código explícito y fácil de leer sobre soluciones "demasiado ingeniosas" o complejas.
* **Manejo de errores:** Nunca silencies errores. Maneja los casos borde y devuelve mensajes descriptivos con un `code` estable.
* **Consistencia:** Respeta estrictamente el estilo, nombrado de variables, estructura de carpetas y gestor de paquetes que ya utiliza el repositorio.
* **Idioma:** Responde y documenta el progreso en español; escribe el código, nombres de variables, funciones y mensajes de commit en inglés (salvo que el proyecto ya esté en español).
* **Contratos primero:** todo endpoint nace en `apps/backend/api/openapi.yaml`; el código se genera/valida contra el contrato.
* **Migraciones primero:** nunca `AutoMigrate` en producción. GORM se usa para CRUD; el esquema se versiona con SQL explícito.

---

## 1. SaaS B2B2C — Modelo Cerrado (Sin Catálogo Público)

- **Sin catálogo público abierto:** Los clientes finales NUNCA navegan por un buscador general. Solo acceden mediante la Landing propia de cada gestor (`/[slug-gestor]` o `/[slug-gestor]/[oferta]`).
- **Identidad del Proveedor Oculta:** El cliente final jamás ve nombre, teléfono ni ubicación real del proveedor.
- **Visibilidad Configurable:** `publica` (visible para todos los gestores) o `privada_grupo` (solo gestores autorizados).

## 2. Gestores — Landing Propia y Máximo 2 Niveles

- **Cuenta Única Base:** Todo gestor posee su propia Landing (`/[slug-gestor]`). Ventas ilimitadas mediante suscripción mensual.
- **Nivel 1 (`gestor_proveedor_acceso_id = NULL`):** Ítem directo de proveedor. Recibe 100% de `comision_gestor_base`.
- **Nivel 2 (`gestor_proveedor_acceso_id != NULL`):** Ítem importado de otro gestor líder. Comisión dividida (ej. 75% vendedor / 25% líder). **No re-compartible.**
- **Upgrade SaaS Opcional:** Suscripción adicional que habilita `tiene_upgrade_subgestores = true`.

## 3. Fórmula Oficial +30% SaaS

- Proveedor fija `precio_publico` y `comision_gestor_base` (C_gestor).
- `comision_saas = C_gestor * 0.30` (30% sobre comisión del gestor).
- Proveedor liquida `C_gestor * 1.30` por unidad cerrada con PIN.
- Neto Proveedor = `Precio Público - (C_gestor * 1.30)`.
- Todos los cálculos se hacen en **enteros de unidad menor** (`BIGINT`) y se redondean una sola vez al final, con la regla documentada en `docs/ACCOUNTING_MODEL.md`.

## 4. Multi-Usuario del Proveedor

- `admin_negocio` (Dueño, `owner`): Control total de precios, flota, finanzas, personal.
- `chofer` (`driver`): Acceso restringido a `viajes_programados`. Manifiesto, PINs, GPS, cupos en calle. Sin finanzas.
- `despachador` (`dispatcher`): Alertas de pedidos en origen/cocina, entrega a deliverys.

## 5. Control sin Prepago y Doble PIN

- **Doble PIN:** `pickup_pin` (proveedor→mensajero) + `closing_pin` (entrega al cliente). Se almacenan solo como hash.
- **Freno por Deuda:** Al alcanzar `limite_credito_operativo` o vencer corte → `paused_debt` (pausado por deuda).
- **Liquidación:** doble confirmación (emisor marca pagado + receptor confirma). El dinero se mueve **fuera** de la plataforma.
- **Sin prepago:** no existe saldo precargado, recarga, billetera con custodia ni payout.

## 6. PWA Offline y Guía Virtual

- **PWA:** Service Worker + IndexedDB. Descarga `/offline-pack` (MapLibre/PMTiles + paradas + `mapa_places`).
- **Guía Virtual:** Geofencing GPS satelital (sin datos móviles) + voz nativa TTS (0 KB).
- **Tracking Híbrido:** Interprovincial (3-5 min + caché) + última milla (5-10 seg + GPS tiempo real).

## 7. Transporte Domain (Bus Operations)

- **Trips**: Chófer crea viajes, paradas, vehículos, capacidad. Status: scheduled → boarding → in_transit → terminal_stop → finished/cancelled/breakdown/transferred.
- **Bookings**: Reservas de cupo, abordaje, check-in, no-show, cancelación, transferencia.
- **Agent Network N:M**: Agentes trabajan para múltiples chóferes. Jerarquía por viaje (`trip_agent_permissions`).
- **Commission Cascade**: Cálculo automático al abordar. Tipos: fixed, percentage, tiered, hybrid. **Una fila por beneficiario y nivel, con suma exacta.**
- **BLE Communication**: Chófer = Peripheral/GATT Server. Pasajeros = Central/Client. Cifrado por viaje.
- **Offline Sync**: Store & Forward. SQLite → sync_outbox → `POST /sync/batch`. Dedup por `client_sync_id`.
- **Privacy**: Visibilidad jerárquica. `get_subordinate_agents()` función PostgreSQL.
- **Transbordo**: Migración atómica de bookings + parcels + ledger.
- **Ratings 360°**: Solo quien abordó puede calificar. Cross-evaluation.

## 8. Contabilidad Informativa — Pagos Fuera de la Plataforma

> **NEXORED no procesa, no custodia y no transfiere dinero.** Los pagos ocurren fuera (efectivo, transferencia bancaria, acuerdo directo). La plataforma mantiene un **libro informativo de saldos, descuentos y pagos** para transparencia y conciliación entre las partes.

### Reglas no negociables del libro

1. **Doble entrada:** todo movimiento tiene débito y crédito; la suma por transacción es cero.
2. **Append-only:** prohibido `UPDATE`/`DELETE` sobre movimientos. La corrección se hace con una transacción de reverso.
3. **Idempotencia obligatoria:** toda mutación financiera lleva `idempotency_key` única.
4. **Evidencia obligatoria:** todo pago externo registra método, referencia, fecha, actor y comprobante.
5. **Doble confirmación:** quien paga marca; quien cobra confirma. Sin confirmación queda `recorded` o `disputed`.
6. **Sin conversión de moneda:** cuentas y movimientos separados por moneda (`CUP`, `MLC`, `USD`, `EUR`). Los reportes nunca suman monedas distintas.
7. **Servidor autoritativo:** ninguna confirmación financiera se acepta offline. Offline solo encola la *intención*; el servidor decide.
8. **Cierre de período:** un período cerrado rechaza movimientos nuevos; reabrirlo requiere autorización y auditoría.
9. **Una referencia por movimiento:** orden, viaje, booking, parcel o liquidación; nunca ambigua.
10. **Sin custodia:** la plataforma no puede "pagar", "retener" ni "devolver" dinero; solo registrar y conciliar.

### Vocabulario

| Prohibido | Correcto |
|---|---|
| Wallet / billetera | Cuenta corriente |
| Recarga / saldo retirable | Movimiento / saldo informativo |
| Payout / retiro | Liquidación informativa |
| Pago con tarjeta | Pago externo registrado |
| Reembolso de pasarela | Nota de crédito / ajuste |

Detalle completo: [`docs/ACCOUNTING_MODEL.md`](docs/ACCOUNTING_MODEL.md).

## 9. Observabilidad — VictoriaMetrics Stack

**No se usa Prometheus + Grafana + Loki + Tempo.** El stack oficial es **VictoriaMetrics** para métricas, logs y trazas, con OpenTelemetry como estándar de instrumentación.

| Señal | Componente | Puerto | Rol |
|---|---|---|---|
| Métricas | VictoriaMetrics (single-node) | `8428` | TSDB de métricas |
| Métricas | `vmagent` | `8429` | Scrape + remote write |
| Logs | VictoriaLogs | `9428` | Almacenamiento y consulta de logs |
| Logs | `vlagent` | `9429` | Colector de logs |
| Trazas | VictoriaTraces | `10428` | Almacenamiento y consulta de trazas |
| Trazas | `vtagent` | `10429` | Receptor OTLP / colector |
| Alertas | `vmalert` | `8880` | Reglas sobre métricas y logs |
| Notificación | Alertmanager | `9093` | Enrutamiento de alertas |
| Acceso | `vmauth` | `8427` | Punto único de entrada con auth |
| UI | `vmui` integrado | — | Consulta y exploración |

### Reglas de observabilidad

- **Instrumentación:** OpenTelemetry SDK en Go (`otel-go`), trazas W3C `traceparent`, métricas RED por endpoint y USE por recurso.
- **Formato de logs:** JSON estructurado a stdout, con `trace_id`, `span_id`, `request_id`, `tenant_id`, `user_id`. Nunca PII en logs.
- **Correlación:** los tres signals comparten atributos (`service.name`, `deployment.environment`, `tenant.id`).
- **Alertas como código:** reglas versionadas en `deploy/observability/rules/`; notificación vía `vmalert` → Alertmanager.
- **Retención:** métricas 90 días, logs 30 días, trazas 7 días (ajustable por costo).
- **UI opcional:** Grafana o Perses pueden consumir VictoriaMetrics/VictoriaLogs como visualización, pero **no son dependencia obligatoria**.
- **Prohibido:** agregar Prometheus Server, Grafana Loki, Grafana Tempo, Jaeger o Elasticsearch como backend de observabilidad.
- **SLOs:** latencia p95 API < 300 ms, error rate < 1 %, disponibilidad 99.5 % mensual.

Detalle: [`docs/adr/0007-victoriametrics-observability.md`](docs/adr/0007-victoriametrics-observability.md) y [`docs/ENVIRONMENTS.md`](docs/ENVIRONMENTS.md).

## 10. Contexto Cuba

- **Multi-moneda real:** CUP, MLC, USD, EUR. Cuentas separadas; sin conversión automática; reportes por moneda.
- **Conectividad intermitente:** sync por lotes, compresión gzip, delta con ETag, reintentos con backoff y jitter.
- **Offline-first:** QR firmado Ed25519, cola local, manifiesto offline, GPS en cola. La verdad financiera siempre es del servidor.
- **SMS/USSD:** abstracción de proveedor SMS; USSD como fase posterior; WhatsApp por deep link cuando exista.
- **Dispositivos:** APK sideload, endpoint de versión mínima, actualización in-app, payloads livianos.
- **Zona horaria:** `America/Havana` por defecto; timestamps en UTC en base de datos.
- **Idioma:** español primero; código y esquema en inglés; i18n-ready.
- **Legal:** términos y UI deben declarar que NEXORED **no custodia dinero** y que los pagos se realizan fuera de la plataforma.

## 11. Stack Tecnológico — Go + InsForge

| Capa | Tecnología |
|---|---|
| Backend | **Go** (Gin + GORM + SQL explícito) |
| Contratos | OpenAPI 3.1 + `oapi-codegen` |
| Auth | InsForge Auth + fallback local (argon2id) |
| Jobs | Asynq (Redis) |
| Realtime | Gorilla WebSocket |
| DB | PostgreSQL 16 + PostGIS |
| Cache / locks | Redis 7 |
| Storage | RustFS (S3-compatible) |
| Observabilidad | **VictoriaMetrics + VictoriaLogs + VictoriaTraces + vmagent/vlagent/vtagent + vmalert + vmauth** |
| Mobile | Flutter (Dart) + Riverpod + Drift |
| PWA | Next.js 14 |
| Admin | Next.js 14 |
| Deploy | Docker + Traefik |

### Reglas Go
- Usar Gin como framework HTTP y middleware propio para auth, tenancy, idempotencia y auditoría.
- Usar GORM para CRUD; **SQL explícito** para ledger, reportes, locks y operaciones atómicas.
- Usar Asynq para background jobs (Redis).
- Usar Gorilla WebSocket para realtime (hub + rooms).
- Verificar JWT de InsForge en middleware; mantener fallback local (argon2id + JWT) **solo para desarrollo**.
- Inyectar dependencias por constructor; sin singletons globales mutables.
- Contexto (`context.Context`) en todas las capas; timeouts explícitos.
- Errores tipados con `errors.Is/As`; respuestas con `code` estable.
- `golangci-lint` obligatorio en CI.

### Pasajeros sin Teléfono
- QR físico impreso en terminal/parada.
- Código numérico de 4-6 dígitos (como número de vuelo).
- SMS fallback para confirmaciones.
- Check-in manual por lista impresa.
- Tracking por SMS (sin datos móviles).

## 12. Deuda del NestJS que NO se Porta

El backend NestJS queda congelado como referencia. Estos defectos están prohibidos en Go:

| # | Defecto | Regla en Go |
|---|---|---|
| 1 | Cascada de comisiones stub | Implementar cascada real con una fila por beneficiario y suma exacta |
| 2 | `sync` confía en `tripId`/`soldByUserId` del cliente | Derivar tenancy y vendedor del token y del servidor |
| 3 | `holdAmount` mueve `balance` y `held_balance` | Un solo asiento; nunca doble descuento |
| 4 | Idempotencia con `Date.now()` | `idempotency_key` persistida y única |
| 5 | Montos `Int` | `BIGINT` en unidad menor |
| 6 | `prepaid_balance` | Eliminado: sin prepago |
| 7 | RLS ausente | RLS + `SET LOCAL` por transacción |
| 8 | Refresh token con secreto de access token | Secreto separado, rotación y detección de reuso |
| 9 | CORS `*` y namespace WebSocket literal | Allowlist y rooms validadas |
| 10 | Sin tests de ledger | Invariantes y concurrencia testeadas desde el día uno |

## 13. Definición de Terminado (DoD)

Una tarea se considera terminada solo si:

- [ ] El contrato OpenAPI está actualizado.
- [ ] La migración SQL existe y es reversible o tiene plan de rollback.
- [ ] Hay tests unitarios y, si toca DB, de integración.
- [ ] `go build ./...`, `go test ./...` y `golangci-lint run` pasan.
- [ ] La observabilidad mínima está instrumentada (métricas, logs con `trace_id`, span).
- [ ] No hay secretos ni PII en logs.
- [ ] La documentación afectada se actualizó en el mismo cambio.
- [ ] El humano validó la prueba manual.

---

**Documento preparado por**: Arquitecto Principal — NEXORED
**Fecha**: 2026-12-02
**Versión**: 3.0.0
