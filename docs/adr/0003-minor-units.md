# ADR-0003 — Dinero en enteros de unidades menores

- **Estado:** Aceptado
- **Fecha:** 2026-11-29
- **Decisores:** Principal Engineer, Backend Lead

---

## Contexto

NEXORED opera con CUP, MLC, USD y EUR. Usar `Float` o `Decimal` para montos introduce errores de redondeo, comparaciones inconsistentes y dificulta la idempotencia. Las pasarelas y los reportes contables necesitan valores exactos.

## Decisión

1. Todos los montos se almacenan como **`Int` en unidades menores** (centavos, centavos de CUP, etc.).
2. La conversión a formato legible ocurre en la capa de presentación.
3. Nunca se usa `Float`/`Decimal` para dinero.
4. Cada wallet está atada a una `currency`; no hay conversión implícita.
5. La conversión solo ocurre en un settlement explícito y queda auditada.

## Consecuencias

### Positivas

- Aritmética exacta.
- Idempotencia y comparaciones confiables.
- Compatible con ledgers y reportes.

### Negativas / riesgos

- `Int` de PostgreSQL es de 32 bits (~2.147 millones de unidades menores). Montos altos requieren `BigInt`.
- No hay validación de overflow en los servicios.
- Los clientes deben formatear; un error de formato puede mostrar 100× o 0.01×.

## Reglas derivadas

- Prohibido `Float`/`Decimal` en columnas financieras.
- Toda API que recibe montos documenta que son unidades menores.
- Los tests usan montos límite (0, 1, máximo `Int`).
- Si se migra a `BigInt`, hacerlo con ADR y migración explícita.

## Referencias

- `docs/DATABASE.md` §6
- `docs/SECURITY_AND_AUDIT.md` §5.2
- `AGENTS.md` §1.3
