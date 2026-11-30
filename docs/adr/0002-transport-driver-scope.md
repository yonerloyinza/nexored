# ADR-0002 — Dominio de transporte con scope `driver_id`

- **Estado:** Aceptado
- **Fecha:** 2026-11-29
- **Decisores:** Principal Engineer, Backend Lead
- **Fase:** 2

---

## Contexto

NEXORED nace como SaaS multi-tenant por `business_id`. El transporte en ómnibus introduce un operador (chofer) que puede vender para varios negocios y trabajar con una red de agentes N:M. Reutilizar `business_id` para el transporte mezclaría dos modelos de tenancy y permitiría accesos cruzados.

## Decisión

1. El **tenant del transporte es `driver_id`**. Las tablas de transporte no tienen `business_id`.
2. El scope se resuelve:
   - Directo: `trips.driver_id = currentUser.id`.
   - Agente: `agent_network_links` (relación permanente) o `trip_agent_permissions` (override por viaje).
3. La jerarquía de agentes es **por viaje**, no global.
4. Las comisiones de transporte viven en `commission_ledger`, separadas de `wallet_transactions`.
5. El transporte **no** se modela como `ItemType`; es un dominio propio.

## Consecuencias

### Positivas

- Aislamiento claro entre SaaS y transporte.
- Un agente puede vender para varios choferes sin pertenecer a múltiples negocios.
- Ledger de comisiones independiente y auditable.

### Negativas / riesgos

- Dos modelos de autorización que mantener.
- `get_subordinate_agents()` debe migrarse para privacidad jerárquica.
- No hay módulo REST todavía; el esquema existe sin aplicación.

## Reglas derivadas

- Toda query de transporte filtra por `driver_id` o por la relación agente↔chofer.
- No agregues `business_id` a tablas de transporte.
- No mezcles `commission_ledger` con `wallet_transactions`.
- Un agente sin `agent_network_links` ni `trip_agent_permissions` no puede vender.

## Referencias

- `apps/backend/prisma/schema.prisma` (modelos `Trip`, `Booking`, `CommissionLedger`)
- `docs/ARCHITECTURE.md` §7
- `docs/COMMISSION_MODEL.md`
