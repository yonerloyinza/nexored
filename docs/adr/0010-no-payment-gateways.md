# ADR 0010 — Sin pasarelas de pago

- **Estado:** Aceptado
- **Fecha:** 2026-12-02
- **Decisores:** Producto + Arquitectura + Legal

## Contexto

El mercado objetivo es Cuba. Las pasarelas disponibles son limitadas, la conectividad es intermitente y el marco regulatorio de custodia de dinero es complejo. El producto no necesita procesar pagos para aportar valor: necesita que las partes vean y concilien lo que se debe y lo que se pagó.

## Decisión

**NEXORED no integra pasarelas de pago y no custodia dinero.**

- Los pagos ocurren fuera: efectivo, transferencia bancaria, acuerdo directo.
- La plataforma registra pagos externos con método, referencia, fecha, actor y **evidencia**.
- Liquidación con **doble confirmación**: quien paga marca, quien cobra confirma.
- Descuentos y ajustes son movimientos del ledger, no reembolsos de pasarela.
- Suscripciones y cobros SaaS son **informativos**; la cobranza es manual con evidencia.
- No hay checkout con tarjeta, recargas, saldo retirable ni payout.

## Consecuencias

**Positivas**

- Sin PCI DSS, sin webhooks de pago, sin chargebacks.
- Menor riesgo regulatorio y de fraude.
- Menor complejidad técnica.
- Foco en transparencia y conciliación, que es el valor real.

**Negativas**

- La cobranza depende de procesos humanos.
- Hay que educar al usuario a registrar pagos.
- Las disputas requieren evidencia y resolución manual.

## Reglas

1. Prohibido integraciones de pasarela (Transfermóvil, Enzona, Stripe, Mercado Pago, etc.).
2. Prohibido el vocabulario "wallet", "recarga", "saldo retirable", "payout".
3. Todo pago externo exige evidencia.
4. Toda confirmación es server-side.
5. La UI y los términos deben declarar que NEXORED no custodia dinero.

## Referencias

- `AGENTS.md` §8
- `docs/ACCOUNTING_MODEL.md`
- `docs/API_SPEC.md` §4
- `docs/adr/0006-informational-ledger.md`
