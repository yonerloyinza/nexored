# ADR 0001 — InsForge como proveedor de identidad

- **Estado:** Aceptado (revisado para backend Go)
- **Fecha:** 2026-11-29 · **Revisión:** 2026-12-02
- **Decisores:** Principal Engineer, Backend Lead
- **Reemplaza:** Cualquier decisión previa sobre Ory Kratos

---

## Contexto

NEXORED necesita autenticación, almacenamiento de archivos y tiempo real. El proyecto evaluó Ory Kratos y una implementación propia con JWT. Mantener tres sistemas de identidad genera duplicación, migraciones inconsistentes y superficies de ataque.

## Decisión

1. **InsForge Auth** es el proveedor primario de identidad: email/password, OTP, magic links y OAuth según configuración del proyecto.
2. El backend **Go** verifica los JWT de InsForge por **JWKS** con caché y rotación de claves.
3. **RustFS** (S3-compatible) es el storage por defecto en local y VPS; Cloudflare R2 es alternativa.
4. **Gorilla WebSocket** es el transporte de eventos de negocio. No se habilita InsForge Realtime para el mismo flujo.
5. El **fallback local argon2id + JWT** existe **solo** en `APP_ENV=development`. No es un proveedor paralelo y está prohibido en staging/producción.
6. **Ory Kratos queda descartado.** No se agregan dependencias, tablas ni endpoints de Kratos.

## Consecuencias

### Positivas

- Un solo proveedor de identidad gestionado.
- Menos código propio de auth que mantener.
- Verificación stateless por JWKS, adecuada para escalado horizontal.

### Negativas / riesgos

- Dependencia de disponibilidad de InsForge. Mitigación: caché de JWKS y reintentos.
- Si InsForge cae, no se emiten tokens nuevos; las sesiones vigentes siguen válidas hasta expirar.
- El contrato de InsForge debe validarse contra la versión desplegada.

## Reglas derivadas

- No agregues Kratos ni un segundo proveedor de identidad.
- No dupliques usuarios: el usuario local se sincroniza desde el claim `sub` de InsForge.
- El fallback local registra `security_event` y está bloqueado fuera de desarrollo.
- Los tokens de InsForge no se persisten en el cliente más allá de lo necesario.

## Referencias

- `docs/adr/0008-auth-sessions-devices.md`
- `docs/SECURITY_AND_AUDIT.md` §3
- `AGENTS.md` §11
