# NEXORED — Runbook Operativo

> Operación diaria, diagnóstico y respuesta a incidentes.

---

## 1. Servicios

| Servicio | Contenedor | Health |
|----------|------------|--------|
| Backend | `nexored-backend` | `GET /api/v1/health` |
| PWA | `nexored-pwa` | `GET /` |
| PostgreSQL | `nexored-postgres` | `pg_isready` |
| Redis | `nexored-redis` | `redis-cli ping` |
| RustFS | `nexored-rustfs` | `/minio/health/live` |
| Nginx | `nexored-nginx` | `nginx -t` |

---

## 2. Comandos Frecuentes

```bash
# Estado
docker compose ps
docker compose logs -f backend
docker compose logs --tail=200 postgres

# Reiniciar
docker compose restart backend
docker compose up -d --build backend

# Base de datos
docker compose exec postgres psql -U nexored -d nexored
pnpm --filter @nexored/backend db:migrate:deploy
pnpm --filter @nexored/backend db:generate

# Redis
docker compose exec redis redis-cli INFO
docker compose exec redis redis-cli KEYS 'cache:*'

# Storage
docker compose exec rustfs ls /data
```

---

## 3. Diagnóstico Rápido

### 3.1 Backend no responde

1. `docker compose ps` → ¿está `Up`?
2. `docker compose logs --tail=200 backend`.
3. `curl -v http://localhost:3010/api/v1/health`.
4. ¿DB accesible? `docker compose exec postgres pg_isready`.
5. ¿Migraciones aplicadas? `prisma migrate status`.
6. ¿Puerto ocupado? `ss -lptn 'sport = :3010'`.

### 3.2 500 en todas las requests

- Revisar logs: ¿error de Prisma? ¿conexión a DB?
- ¿`JWT_SECRET` definido?
- ¿`DATABASE_URL` apunta al host correcto dentro del contenedor?

### 3.3 401 masivo

- ¿Expiró el access token? El cliente debe refrescar.
- ¿Refresh token revocado?
- ¿`JWT_SECRET` cambió? Invalida todas las sesiones.
- ¿Reloj del servidor desfasado?

### 3.4 403 en un negocio

- ¿El usuario tiene `business_members.status = ACTIVE`?
- ¿El `businessId` del path coincide con la membresía?
- ¿El rol alcanza para el endpoint?

### 3.5 WebSocket no conecta

- ¿El namespace es correcto? Hoy es literal `/business/:businessId` (bug conocido).
- ¿CORS permite el origen?
- ¿El token va en `handshake.auth.token`?
- ¿El usuario es miembro del negocio?

### 3.6 Upload falla

- ¿Tamaño dentro del límite (5 MB imagen / 10 MB documento)?
- ¿MIME permitido?
- ¿RustFS saludable?
- ¿Credenciales S3 correctas?

### 3.7 PDF no se genera

- ¿`pdfkit` instalado?
- ¿La orden existe y pertenece al negocio?
- ¿Hay fuentes disponibles en el contenedor?

---

## 4. Base de Datos

### 4.1 Verificar migraciones

```bash
docker compose exec backend npx prisma migrate status
```

Si hay migraciones pendientes:

```bash
docker compose exec backend npx prisma migrate deploy
```

### 4.2 Backup

```bash
docker compose exec -T postgres pg_dump -U nexored nexored \
  | gzip > backup-$(date +%F-%H%M).sql.gz
```

### 4.3 Restore

```bash
gunzip -c backup-2026-11-29.sql.gz \
  | docker compose exec -T postgres psql -U nexored -d nexored
```

> Probar el restore en staging antes de confiar en el backup.

### 4.4 Consultas de diagnóstico

```sql
-- Órdenes atascadas en RESERVED
SELECT id, business_id, expires_at
FROM orders
WHERE status = 'RESERVED' AND expires_at < now()
ORDER BY expires_at
LIMIT 50;

-- Wallets con saldo negativo (no debería ocurrir)
SELECT id, business_id, user_id, currency, balance, held_balance
FROM wallets
WHERE balance < 0 OR held_balance < 0;

-- Settlements en MARKED_PAID hace más de 7 días
SELECT id, business_id, amount, currency, marked_paid_at
FROM settlements
WHERE status = 'MARKED_PAID'
  AND marked_paid_at < now() - interval '7 days';

-- Discrepancia de ledger
SELECT w.id, w.balance, COALESCE(SUM(t.amount), 0) AS ledger
FROM wallets w
LEFT JOIN wallet_transactions t ON t.wallet_id = w.id
GROUP BY w.id, w.balance
HAVING w.balance <> COALESCE(SUM(t.amount), 0);
```

> La última consulta es orientativa: `balance` puede incluir ajustes sin transacción. Úsala para investigar, no como verdad absoluta.

---

## 5. Incidentes

### 5.1 Severidades

| Nivel | Ejemplo | Respuesta |
|-------|---------|-----------|
| P0 | Fuga entre tenants, robo de wallet, caída total | Inmediata |
| P1 | Settlement duplicado, auth caído | < 4 h |
| P2 | Error en un endpoint, lentitud | < 24 h |
| P3 | Bug cosmético | Sprint |

### 5.2 P0 — Acceso cruzado

1. Identificar endpoint y `business_id` afectados.
2. Revocar sesiones sospechosas:
   ```sql
   UPDATE refresh_tokens SET revoked_at = now()
   WHERE user_id = '<uuid>' AND revoked_at IS NULL;
   ```
3. Deshabilitar el endpoint (feature flag o rollback).
4. Corregir filtro/guard; agregar test de regresión.
5. Notificar a los afectados.
6. Post-mortem en 48 h.

### 5.3 P0 — Token comprometido

1. Revocar refresh tokens del usuario.
2. Rotar `JWT_SECRET` si el alcance es global.
3. Revisar `security_events` y logs.
4. Forzar re-login.

### 5.4 P1 — Wallet descuadrada

1. No modificar datos en caliente.
2. Congelar settlements del negocio.
3. Exportar `wallets` + `wallet_transactions` + `settlements`.
4. Reconciliar manualmente.
5. Corregir con transacción de ajuste auditada.
6. Agregar alerta.

### 5.5 P1 — DB caída

1. `docker compose ps postgres`.
2. Revisar disco: `df -h`.
3. Reiniciar: `docker compose restart postgres`.
4. Si no levanta, restaurar backup en una instancia nueva.
5. Apuntar `DATABASE_URL` a la nueva instancia.

---

## 6. Alertas Recomendadas

| Alerta | Umbral | Acción |
|--------|--------|--------|
| Error rate 5xx | > 5 % en 5 min | Revisar logs |
| Latencia p95 | > 1 s en 10 min | Revisar DB/Redis |
| DB connections | > 80 % del pool | Escalar/revisar leaks |
| Redis memoria | > 90 % | Revisar TTL/keys |
| Disco | > 85 % | Limpiar/expandir |
| Órdenes RESERVED vencidas | > 100 | Worker TTL |
| Settlements MARKED_PAID > 7 d | > 10 | Contactar owners |
| Sync failures | > 5 % | Revisar mobile/backend |

> Las alertas no están implementadas; este es el objetivo de Fase 4.

---

## 7. Mantenimiento

### 7.1 Diario

- Revisar health checks.
- Revisar errores 5xx.
- Revisar backups.

### 7.2 Semanal

- Revisar crecimiento de DB.
- Revisar tokens expirados.
- Revisar logs de seguridad.

### 7.3 Mensual

- Probar restore.
- Rotar secretos según política.
- Revisar dependencias (`pnpm audit`).
- Revisar capacidad.

---

## 8. Contactos

| Rol | Responsabilidad |
|-----|-----------------|
| On-call backend | API, DB, Redis |
| On-call mobile | App Flutter |
| On-call frontend | PWA |
| Security Lead | Incidentes P0 |
| Product Owner | Comunicación externa |

> Completar con nombres y canales antes de producción.

---

## 9. Limitaciones Conocidas

- No hay worker TTL: las órdenes expiradas no se liberan solas.
- No hay alertas automáticas.
- No hay backups automatizados documentados.
- No hay RLS: el aislamiento depende de la aplicación.
- El namespace de WebSocket es literal (bug).
- El refresh token usa el mismo secreto que el access token.

Ver [`SECURITY_AND_AUDIT.md`](SECURITY_AND_AUDIT.md) §13 y [`AGENTS.md`](../AGENTS.md) §11.

---

**Última actualización**: 2026-11-29
**Versión**: 2.0.0
**Owner**: DevOps — NEXORED
