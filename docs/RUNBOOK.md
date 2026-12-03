# NEXORED — Runbook Operativo

> Operación diaria, diagnóstico, observabilidad con VictoriaMetrics y respuesta a incidentes.
>
> **Estado:** documento objetivo para el backend Go. Los comandos de backend aplican a partir de la Etapa 1.

---

## 1. Servicios

| Servicio | Contenedor | Health |
|---|---|---|
| Backend API | `nexored-api` | `GET /api/v1/health/ready` |
| Backend Worker | `nexored-worker` | métrica `worker_up` |
| PWA | `nexored-pwa` | `GET /` |
| Admin | `nexored-admin` | `GET /` |
| PostgreSQL | `nexored-postgres` | `pg_isready` |
| Redis | `nexored-redis` | `redis-cli ping` |
| RustFS | `nexored-rustfs` | `/minio/health/live` |
| Traefik | `nexored-traefik` | `traefik healthcheck` |
| VictoriaMetrics | `nexored-victoriametrics` | `/-/healthy` |
| VictoriaLogs | `nexored-victorialogs` | `/-/healthy` |
| VictoriaTraces | `nexored-victoriatraces` | `/-/healthy` |
| vmagent | `nexored-vmagent` | `/-/healthy` |
| vlagent | `nexored-vlagent` | `/-/healthy` |
| vtagent | `nexored-vtagent` | `/-/healthy` |
| vmalert | `nexored-vmalert` | `/-/healthy` |
| vmauth | `nexored-vmauth` | `/-/healthy` |
| Alertmanager | `nexored-alertmanager` | `/-/healthy` |

---

## 2. Comandos Frecuentes

```bash
# Estado
docker compose ps
docker compose logs -f api
docker compose logs --tail=200 postgres
docker compose logs --tail=200 worker

# Reiniciar
docker compose restart api worker
docker compose up -d --build api worker

# Base de datos
docker compose exec postgres psql -U nexored -d nexored
cd apps/backend && make migrate-up && make migrate-status

# Redis
docker compose exec redis redis-cli INFO
docker compose exec redis redis-cli KEYS 'asynq:*'

# Storage
docker compose exec rustfs ls /data
```

---

## 3. Diagnóstico Rápido

### 3.1 API no responde

1. `docker compose ps` → ¿está `Up`?
2. `docker compose logs --tail=200 api`.
3. `curl -v http://localhost:3010/api/v1/health/live`.
4. ¿DB accesible? `docker compose exec postgres pg_isready`.
5. ¿Migraciones aplicadas? `make migrate-status`.
6. ¿Puerto ocupado? `ss -lptn 'sport = :3010'`.

### 3.2 500 en todas las requests

- Revisar logs: ¿error de DB? ¿pool agotado?
- ¿`DATABASE_URL` correcto dentro del contenedor?
- ¿`JWT_ACCESS_SECRET` definido?
- Buscar `trace_id` en VictoriaLogs y abrir la traza en VictoriaTraces.

### 3.3 401 masivo

- ¿Expiró el access token? El cliente debe refrescar.
- ¿Refresh token revocado o reutilizado?
- ¿Cambió `JWT_ACCESS_SECRET`? Invalida todas las sesiones.
- ¿Reloj del servidor desfasado? Verificar NTP.

### 3.4 403 en un negocio

- ¿El usuario tiene `business_members.status = active`?
- ¿El `business_id` del path coincide con la membresía?
- ¿El rol/scope alcanza para el endpoint?
- ¿RLS está filtrando de más? Revisar `app.current_business_id`.

### 3.5 WebSocket no conecta

- ¿El token va en query o header válido?
- ¿CORS permite el origen?
- ¿El usuario tiene scope al room solicitado?
- ¿El hub está saturado? Ver `ws_connections_active`.

### 3.6 Upload falla

- ¿Tamaño dentro del límite (5 MB imagen / 10 MB documento)?
- ¿MIME permitido?
- ¿RustFS saludable?
- ¿Credenciales S3 correctas?
- ¿Signed URL expirada?

### 3.7 PDF no se genera

- ¿La orden existe y pertenece al negocio?
- ¿Fuentes disponibles en el contenedor?
- ¿Job en DLQ? Revisar `asynq_queue_latency_seconds`.

### 3.8 Sync offline rechaza eventos

- ¿`client_sync_id` duplicado? Es no-op.
- ¿El evento intenta escribir fuera del tenant? `403`.
- ¿El payload trae `trip_id`/`sold_by_user_id`? El servidor los ignora y deriva del token.
- ¿Cursor desactualizado? `GET /sync/changes`.

### 3.9 Ledger descuadrado

**Incidente crítico.** Ver §6.4.

---

## 4. Base de Datos

### 4.1 Verificar migraciones

```bash
cd apps/backend
make migrate-status
```

Si hay pendientes:

```bash
make migrate-up
```

### 4.2 Backup

```bash
docker compose exec -T postgres pg_dump -U nexored -Fc nexored \
  > backup-$(date +%F-%H%M).dump
```

### 4.3 Restore

```bash
pg_restore -U nexored -d nexored --clean --if-exists backup-2026-12-02.dump
```

> Probar el restore en staging antes de confiar en el backup.

### 4.4 Consultas de diagnóstico

```sql
-- Órdenes atascadas en reserved
SELECT id, business_id, expires_at
FROM orders
WHERE status = 'reserved' AND expires_at < now()
ORDER BY expires_at
LIMIT 50;

-- Transacciones descuadradas (no debería haber)
SELECT t.id, t.currency,
       SUM(CASE WHEN e.direction = 'debit' THEN e.amount ELSE 0 END) AS debits,
       SUM(CASE WHEN e.direction = 'credit' THEN e.amount ELSE 0 END) AS credits
FROM ledger_transactions t
JOIN ledger_entries e ON e.transaction_id = t.id
GROUP BY t.id, t.currency
HAVING SUM(CASE WHEN e.direction = 'debit' THEN e.amount ELSE 0 END)
    <> SUM(CASE WHEN e.direction = 'credit' THEN e.amount ELSE 0 END);

-- Pagos sin confirmar > 48 h
SELECT id, tenant_id, amount, currency, occurred_at
FROM payment_records
WHERE status = 'recorded' AND occurred_at < now() - interval '48 hours';

-- Outbox atascado
SELECT status, count(*), min(available_at)
FROM outbox_events
GROUP BY status;

-- Cola Asynq (si se persiste en Redis)
-- Usar la UI de Asynq o `asynq stats`.
```

---

## 5. Observabilidad (VictoriaMetrics)

### 5.1 Métricas

```bash
# Up
curl 'http://localhost:8428/api/v1/query?query=up'

# Errores 5xx
curl --get 'http://localhost:8428/api/v1/query' \
  --data-urlencode 'query=sum(rate(http_requests_total{status=~"5.."}[5m]))'

# Latencia p95
curl --get 'http://localhost:8428/api/v1/query' \
  --data-urlencode 'query=histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))'
```

### 5.2 Logs

```bash
curl --get 'http://localhost:9428/select/logsql/query' \
  --data-urlencode 'query=service.name:"nexored-api" AND level:"error"' \
  --data-urlencode 'limit=50'
```

Buscar por `trace_id`:

```bash
curl --get 'http://localhost:9428/select/logsql/query' \
  --data-urlencode 'query=trace_id:"<id>"'
```

### 5.3 Trazas

```bash
curl --get 'http://localhost:10428/select/traces/query' \
  --data-urlencode 'query=service.name:"nexored-api" AND duration:>500ms'
```

### 5.4 Alertas

```bash
# Reglas cargadas
curl http://localhost:8880/api/v1/rules

# Alertas activas
curl http://localhost:9093/api/v2/alerts
```

### 5.5 UI

- Métricas: `http://localhost:8428/vmui`
- Logs: `http://localhost:9428/select/vmui`
- Trazas: `http://localhost:10428/select/vmui`
- Acceso unificado: `http://localhost:8427` (vmauth)

---

## 6. Incidentes

### 6.1 PostgreSQL caída

1. `docker compose ps postgres`.
2. `docker compose logs --tail=200 postgres`.
3. Verificar disco: `df -h`.
4. Reiniciar: `docker compose restart postgres`.
5. Si no levanta, restaurar backup en instancia nueva.
6. Comunicar: API en `503`, worker pausado.

### 6.2 Redis caída

1. `docker compose exec redis redis-cli ping`.
2. Verificar memoria: `redis-cli INFO memory`.
3. Reiniciar: `docker compose restart redis`.
4. Impacto: colas Asynq pausadas, cache fría, rate limit en memoria.
5. Al volver: verificar backlog y DLQ.

### 6.3 Cola atascada

1. `asynq_queue_latency_seconds > 300`.
2. Revisar worker: `docker compose logs --tail=200 worker`.
3. ¿Job en loop? Revisar `attempts`.
4. ¿DB lenta? Revisar pool.
5. Escalar workers: `docker compose up -d --scale worker=3`.

### 6.4 Ledger descuadrado

**Severidad: crítica.**

1. Ejecutar la query de §4.4.
2. Identificar transacciones con `debits <> credits`.
3. **No editar entries.** Crear transacción de reverso.
4. Si el constraint diferido falló, revisar el trigger.
5. Abrir incidente y notificar a finanzas.
6. Métrica `ledger_imbalance_total` debe volver a 0.
7. Postmortem obligatorio.

### 6.5 Disco bajo

1. `df -h` y `du -sh /var/lib/docker/volumes/*`.
2. VictoriaMetrics/Logs: reducir retención o comprimir.
3. Limpiar imágenes: `docker image prune -f`.
4. Rotar logs de contenedores.
5. Alertar si < 15 %.

### 6.6 Fuga de datos o token

1. Revocar sesiones del usuario: `POST /auth/logout-all`.
2. Rotar `JWT_ACCESS_SECRET` y `JWT_REFRESH_SECRET`.
3. Rotar claves S3 y Ed25519 (`kid`).
4. Revisar `security_events`.
5. Notificar según protocolo legal.

---

## 7. Deploy y Rollback

### 7.1 Deploy

```bash
git tag v1.2.3
git push origin v1.2.3
# CI: build → test → image → deploy staging → smoke → aprobación → producción
```

### 7.2 Rollback

```bash
# Volver a la imagen anterior
docker compose -f docker-compose.prod.yml up -d --no-deps api worker

# Si hay migración incompatible: forward-fix, no rollback destructivo
```

**Regla:** las migraciones deben ser compatibles hacia atrás durante una ventana de deploy.

---

## 8. Contactos y Escalación

| Nivel | Responsable | Cuándo |
|---|---|---|
| L1 | On-call | Alerta automática |
| L2 | Backend lead | Incidente P1/P2 |
| L3 | Arquitectura | Ledger, seguridad, datos |
| Negocio | Producto | Impacto a usuarios |

**P1:** API caída, ledger descuadrado, pérdida de datos.
**P2:** latencia alta, cola atascada, sync degradado.
**P3:** bug funcional sin impacto financiero.

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Operaciones — NEXORED
