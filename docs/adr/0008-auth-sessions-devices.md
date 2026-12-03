# ADR 0008 — Auth, sesiones y dispositivos

- **Estado:** Aceptado
- **Fecha:** 2026-12-02
- **Decisores:** Arquitectura + Seguridad

## Contexto

El NestJS usa InsForge Auth con fallback local, pero el refresh token se firma con el mismo secreto que el access token, no hay rotación, no hay detección de reuso y no hay registro de dispositivos. Esto permite robo de sesión y replay.

## Decisión

- **InsForge Auth** como proveedor principal; verificación de JWT por JWKS con caché y rotación.
- **Fallback local argon2id + JWT** solo en `APP_ENV=development`.
- **Refresh token** con:
  - Secreto separado del access token.
  - Hash en base de datos (nunca en claro).
  - Familia (`family_id`) y rotación en cada uso.
  - Detección de reuso: revoca toda la familia.
- **`device_sessions`** con `device_id`, IP, user-agent, expiración y revocación.
- **OTP** de 6 dígitos con TTL, intentos y rate limit.
- **Magic link** de un solo uso para clientes finales.
- **Logout** y **logout-all**.

## Consecuencias

**Positivas**

- Sesiones revocables y auditables.
- Detección de robo de refresh.
- Base para anti-sharing y device binding.

**Negativas**

- Más tablas y lógica de rotación.
- Requiere coordinación con InsForge para claims y JWKS.
- El fallback local debe quedar estrictamente fuera de producción.

## Reglas

1. El refresh token nunca se acepta como Bearer.
2. El refresh token nunca se guarda en claro.
3. Reuso ⇒ revocación de familia + `security_event`.
4. Access token 15 min; refresh 30 días.
5. `X-Device-Id` obligatorio en login y refresh mobile.
6. Sin PII en logs de auth.

## Referencias

- `AGENTS.md` §11
- `docs/API_SPEC.md` §2
- `docs/DATABASE.md` §3.4
- `docs/SECURITY_AND_AUDIT.md`
