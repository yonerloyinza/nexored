# ADR 0002 — Dominio de transporte con scope `driver_id`

- **Estado:** Aceptado (revisado para backend Go)
- **Fecha:** 2026-11-29 · **Revisión:** 2026-12-02
- **Decisores:** Principal Engineer, Backend Lead
- **Etapa:** 4

---

## Contexto

NEXORED nace como SaaS multi-tenant por `business_id`. El transporte en ómnibus introduce un operador (chofer) que puede vender para varios negocios y trabajar con una red de agentes N:M. Reutilizar `business_id` para el transporte mezclaría dos modelos de tenancy y permitiría accesos cruzados.

## Decisión

1. El **tenant del transporte es `driver_id`**. Las tablas de transporte no tienen `business_id`.
2. El scope se resuelve:
   - Directo: `trips.driver_id = currentUser.id`.
   - Agente: `agent_network_links` (relación permanente) o `trip_agent_permissions` (override por viaje).
3. La jerarquía de agentes es **por viaje**, no global.
4. Las comisiones de transporte viven en `commission_ledger` y se reflejan en `ledger_transactions` tipo `commission`, con una cuenta por beneficiario y moneda.
5. El transporte **no** se modela como `ItemType`; es un dominio propio.
6. RLS con `SET LOCAL app.current_driver_id` dentro de la transacción.

## Consecuencias

### Positivas

- Aislamiento claro entre SaaS y transporte.
- Un agente puede vender para varios choferes sin pertenecer a múltiples negocios.
- Comisiones auditables con una fila por beneficiario y nivel.

### Negativas / riesgos

- Dos modelos de autorización que mantener.
- `get_subordinate_agents()` debe implementarse en PostgreSQL antes de la privacidad jerárquica.
- El vertical de transporte es el más grande del roadmap (Etapa 4).

## Reglas derivadas

- Toda query de transporte filtra por `driver_id` o por la relación agente↔chofer.
- No agregues `business_id` a tablas de transporte.
- No mezcles cuentas de negocio con cuentas de agente/chofer.
- Un agente sin `agent_network_links` ni `trip_agent_permissions` no puede vender.
- El servidor deriva `driver_id` y `sold_by_user_id` del token, nunca del payload.

## Referencias

- `docs/ARCHITECTURE.md` §7
- `docs/COMMISSION_MODEL.md`
- `docs/DATABASE.md` §6
- `docs/adr/0006-informational-ledger.md`
