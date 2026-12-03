# ADR 0003 — Dinero en enteros de unidades menores

- **Estado:** Aceptado (revisado para backend Go)
- **Fecha:** 2026-11-29 · **Revisión:** 2026-12-02
- **Decisores:** Principal Engineer, Backend Lead

---

## Contexto

NEXORED opera con CUP, MLC, USD y EUR. Usar `float` o `decimal` para montos introduce errores de redondeo, comparaciones inconsistentes y dificulta la idempotencia. El ledger informativo y los reportes de conciliación necesitan valores exactos.

## Decisión

1. Todos los montos se almacenan como **`BIGINT` en unidades menores** (`amount_minor`, `base_price_minor`, etc.).
2. La conversión a formato legible ocurre solo en la capa de presentación.
3. Nunca se usa `float`/`real`/`double` para dinero.
4. Cada cuenta del ledger está atada a **una sola `currency`**; no hay conversión implícita.
5. Los porcentajes se expresan en **basis points** (`bps`) enteros: `10 % = 1000 bps`.
6. El redondeo se aplica **una sola vez**, al final del cálculo, con la regla documentada en `docs/ACCOUNTING_MODEL.md`.

## Consecuencias

### Positivas

- Aritmética exacta y reproducible.
- Idempotencia y comparaciones confiables.
- Compatible con ledger, reportes y exportaciones.

### Negativas / riesgos

- `BIGINT` permite valores muy altos; la app debe validar overflow al convertir.
- Los clientes deben formatear; un error de formato puede mostrar 100× o 0.01×.
- La regla de redondeo debe ser idéntica en backend y tests.

## Reglas derivadas

- Prohibido `float`/`decimal` en columnas financieras.
- Toda API que recibe montos usa el sufijo `_minor` y documenta la unidad.
- Los tests usan montos límite: `0`, `1`, `math.MaxInt64` (rechazo de overflow).
- Cambiar la unidad o el tipo requiere ADR y migración explícita.

## Referencias

- `docs/ACCOUNTING_MODEL.md`
- `docs/DATABASE.md` §1
- `docs/COMMISSION_MODEL.md` §4.2
- `AGENTS.md` §3
