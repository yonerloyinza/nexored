# ADR-0001 — InsForge como proveedor canónico de auth, storage y realtime

- **Estado:** Aceptado
- **Fecha:** 2026-11-29
- **Decisores:** Principal Engineer, Backend Lead
- **Reemplaza:** Cualquier decisión previa sobre Ory Kratos

---

## Contexto

NEXORED necesita autenticación, almacenamiento de archivos y tiempo real. El proyecto evaluó Ory Kratos y una implementación propia con JWT. Mantener tres sistemas de identidad genera duplicación, migraciones inconsistentes y superficies de ataque.

## Decisión

1. **InsForge Auth** es el proveedor primario de autenticación: email/password, OTP, magic links y OAuth según configuración del proyecto.
2. **InsForge Storage** (S3-compatible) es el storage por defecto; RustFS se usa en local y Cloudflare R2 como alternativa.
3. **InsForge Realtime** está disponible, pero el backend usa **Socket.io** para los eventos de negocio. No se habilitan ambos para el mismo flujo.
4. El **JWT local** queda como fallback de login cuando InsForge no está disponible. No es un proveedor paralelo.
5. **Ory Kratos queda descartado.** No se agregan dependencias, tablas ni endpoints de Kratos.

## Consecuencias

### Positivas

- Un solo proveedor de identidad gestionado.
- Menos código propio de auth que mantener.
- Storage y auth comparten configuración de proyecto.

### Negativas / riesgos

- Dependencia de disponibilidad de InsForge. Mitigación: fallback local de login.
- El fallback de **refresh** no está implementado; si InsForge cae, las sesiones no se renuevan.
- El adaptador actual (`insforge-auth.service.ts`) asume endpoints `/auth/*`; debe validarse contra la versión de InsForge desplegada.

## Reglas derivadas

- No agregues Kratos.
- No dupliques usuarios: el usuario local se sincroniza desde InsForge (`syncUserFromInsforge`).
- El fallback local debe registrar un `security_event`; hoy solo loguea (deuda).
- Los tokens de InsForge no se persisten en el cliente más allá de lo necesario.

## Referencias

- `apps/backend/src/insforge/`
- `apps/backend/src/auth/auth.service.ts`
- `docs/SECURITY_AND_AUDIT.md` §2
