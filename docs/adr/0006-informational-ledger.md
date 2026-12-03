# ADR 0006 — Ledger informativo de doble entrada

- **Estado:** Aceptado
- **Fecha:** 2026-12-02
- **Decisores:** Arquitectura + Producto + Finanzas

## Contexto

El NestJS usa `Wallet` y `WalletTransaction` con saldos mutables (`balance`, `held_balance`), montos `Int` y semántica inconsistente (`holdAmount` descuenta dos veces). No hay estados de cuenta, descuentos, disputas ni cierres. Los pagos ocurren fuera de la plataforma.

## Decisión

Implementar un **ledger informativo de doble entrada, append-only**, por actor y moneda:

- `ledger_accounts`, `ledger_transactions`, `ledger_entries`.
- `statements`, `payment_records`, `discounts`, `ledger_disputes`, `cash_closings`, `period_closes`.
- Montos en `BIGINT` de unidad menor.
- Sin conversión de moneda.
- Sin custodia: la plataforma registra y concilia, no paga ni retiene.
- Corrección por reverso, nunca por `UPDATE`/`DELETE`.
- Idempotencia obligatoria y evidencia obligatoria en pagos.

## Consecuencias

**Positivas**

- Transparencia y auditabilidad para proveedor, gestor y mensajero.
- Invariantes verificables (`Σ débitos = Σ créditos`).
- Base sólida para comisiones, descuentos y conciliación.
- Menor riesgo regulatorio al no custodiar dinero.

**Negativas**

- Más tablas y complejidad que un wallet simple.
- Requiere disciplina contable y tests rigurosos.
- Los reportes deben separar monedas.

## Reglas

1. Append-only.
2. Doble entrada balanceada.
3. Idempotencia por tenant.
4. Evidencia en pagos.
5. Doble confirmación.
6. Sin confirmación offline.
7. Cierre de período con reapertura auditada.

## Referencias

- `docs/ACCOUNTING_MODEL.md`
- `docs/DATABASE.md` §4
- `docs/adr/0010-no-payment-gateways.md`
