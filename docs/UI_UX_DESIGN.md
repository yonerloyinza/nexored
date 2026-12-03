# NEXORED — Sistema de Diseño UI/UX

> Tokens, componentes, vistas implementadas, estados y guía de contenido.
>
> **Fuente de verdad:** `apps/pwa-client/tailwind.config.js`, `apps/pwa-client/src/app/globals.css` y `apps/mobile-app/lib/shared/theme/app_theme.dart`.

---

## 1. Alcance Real

### 1.1 PWA (Next.js) — Cliente Final
- **Acceso**: Magic Link sin registro + OTP para historial
- **Funciones**: QR, tracking, chat, boleto PDF, cancelación
- **Offline**: Service Worker + IndexedDB
- **Instalable**: Sin tiendas
- **Peso**: < 150KB

### 1.1b Mobile App (Flutter) — Cliente Final
- **Acceso**: Mismo teléfono/OTP que la PWA
- **Funciones adicionales**: BLE, GPS tiempo real, push, historial completo, calificaciones
- **Offline-first**: SQLite + sync engine
- **Roles**: Pasajero

| Ruta | Pantalla | Estado |
|------|----------|--------|
| `/` | Redirige a `/history` | Implementado |
| `/t/[qrToken]` | Ticket público: QR, estado, tracking | Implementado |
| `/history` | Historial del cliente (OTP) | Implementado |
| `/a/[slug]` | Landing pública del agente + cita | Implementado |

> No hay dashboard de negocio en la PWA. El negocio opera desde la app móvil. No documentes pantallas que no existen.

### 1.2 Mobile (Flutter)

| Módulo | Pantallas | Estado |
|--------|-----------|--------|
| Auth | Login, OTP | Implementado |
| Business | Lista, detalle | Implementado |
| Orders | Lista, detalle, scanner | Implementado |
| Cuenta corriente | Cuenta corriente por moneda | Parcial (legado) |
| Chat | Chat | Implementado |
| Profile | Perfil | Implementado |
| Transporte | Cabina, manifiesto, venta de cupo | Pendiente |

> La app móvil es la superficie operativa de `owner`, `cashier`, `agent` y `courier`.

---

## 2. Tokens de Diseño

### 2.1 Color

La paleta real es **verde + ámbar sobre slate**. No uses azul: el código no lo define.

| Token | Hex | Uso |
|-------|-----|-----|
| `primary-600` | `#16A34A` | Acción principal, selección, éxito de marca |
| `primary-700` | `#15803D` | Hover de primario |
| `primary-50` | `#F0FDF4` | Fondo sutil de primario |
| `secondary-500` | `#F59E0B` | Acento, advertencia, estados intermedios |
| `secondary-600` | `#D97706` | Hover de acento |
| `slate-900` | `#0F172A` | Texto principal |
| `slate-700` | `#334155` | Texto de cuerpo |
| `slate-500` | `#64748B` | Texto secundario |
| `slate-400` | `#94A3B8` | Placeholder, deshabilitado |
| `slate-200` | `#E2E8F0` | Bordes |
| `slate-50` | `#F8FAFC` | Fondo de app |
| `white` | `#FFFFFF` | Superficie de tarjetas |
| `red-500` | `#EF4444` | Error, destructivo |
| `red-600` | `#DC2626` | Hover de destructivo |

**Semántica de estado (no confundir con marca):**

| Estado | Color | Token |
|--------|-------|-------|
| Éxito / completado | Verde | `primary-600` |
| En curso / advertencia | Ámbar | `secondary-500` |
| Error / cancelado | Rojo | `red-500` |
| Neutral / pendiente | Slate | `slate-400` |
| Informativo | Slate oscuro | `slate-700` |

> El verde es color de marca y de éxito. Para no ambiguar, los estados “en curso” usan ámbar y los “pendientes” usan slate con borde, no verde.

### 2.2 Tipografía

| Rol | Tamaño | Peso | Uso |
|-----|--------|------|-----|
| Display L | 32 px | 700 | Título de ticket o landing |
| Display M | 28 px | 700 | Título de pantalla |
| Headline | 22 px | 600 | Sección |
| Title L | 16 px | 600 | Título de tarjeta |
| Body L | 16 px | 400 | Texto principal |
| Body M | 14 px | 400 | Texto secundario |
| Label | 12 px | 600 | Botones, badges |
| Caption | 12 px | 400 | Ayudas, timestamps |

- PWA: **Inter** (`next/font/google`).
- Mobile: fuente del sistema con `TextTheme` de Material 3.
- No uses más de dos pesos por pantalla.

### 2.3 Espaciado

Escala de 4 px:

| Token | Valor |
|-------|-------|
| `space-1` | 4 px |
| `space-2` | 8 px |
| `space-3` | 12 px |
| `space-4` | 16 px |
| `space-6` | 24 px |
| `space-8` | 32 px |
| `space-12` | 48 px |

- Padding de pantalla: 16 px mobile, 24 px tablet/desktop.
- Separación entre tarjetas: 12 px.
- Separación entre secciones: 24 px.

### 2.4 Radios

| Token | Valor | Uso |
|-------|-------|-----|
| `radius-sm` | 8 px | Badges, inputs pequeños |
| `radius-md` | 12 px | Botones, inputs |
| `radius-lg` | 16 px | Tarjetas |
| `radius-xl` | 24 px | Modales, bottom sheets |
| `radius-full` | 9999 px | Avatares, pills |

### 2.5 Sombras

| Token | Valor | Uso |
|-------|-------|-----|
| `shadow-sm` | `0 1px 2px rgba(15,23,42,0.06)` | Tarjetas en reposo |
| `shadow-md` | `0 4px 12px rgba(15,23,42,0.08)` | Tarjetas elevadas, dropdowns |
| `shadow-lg` | `0 12px 32px rgba(15,23,42,0.12)` | Modales, bottom sheets |

> Mobile usa `elevation: 0` con borde; no apiles sombras.

### 2.6 Movimiento

| Token | Duración | Curva | Uso |
|-------|----------|-------|-----|
| `motion-fast` | 150 ms | `ease-out` | Hover, focus |
| `motion-base` | 250 ms | `ease-out` | Aparición de tarjetas |
| `motion-slow` | 350 ms | `ease-in-out` | Bottom sheet, transición de pantalla |

Respeta `prefers-reduced-motion`: desactiva `slide-up` y `pulse-soft`.

---

## 3. Componentes

### 3.1 Botones (PWA, `globals.css`)

| Clase | Uso | Regla |
|-------|-----|-------|
| `.btn-primary` | Acción principal | Una sola por pantalla |
| `.btn-secondary` | Acción secundaria | Puede repetirse |
| `.btn-outline` | Acción terciaria | |
| `.btn-ghost` | Acción discreta | |
| `.btn-danger` | Destructivo | Requiere confirmación |

- Altura mínima: 44 px (touch target).
- Estado `disabled`: opacidad 50 %, `cursor-not-allowed`.
- Focus visible: `ring-2` con `primary-500`.
- Texto en verbo: “Confirmar pago”, no “Aceptar”.

### 3.2 Inputs

- Borde `slate-200`, radio 12 px, padding 16 px.
- Focus: borde `primary-600` de 2 px.
- Error: borde `red-500` + mensaje debajo, no solo color.
- `label` siempre visible; no uses placeholder como label.
- `inputMode` correcto: `tel` para teléfono, `numeric` para montos, `email` para email.

### 3.3 Tarjetas

- Fondo blanco, radio 16 px, borde `slate-100`, sombra `sm`.
- Título + metadata + acción.
- No anides tarjetas con sombra dentro de tarjetas con sombra.

### 3.4 Badges de estado

Siempre **texto + color**, nunca solo color.

| Estado de orden | Texto | Color |
|-----------------|-------|-------|
| `reserved` | Reservado | Slate |
| `at_counter` | En mostrador | Ámbar |
| `paid` | Pagado | Verde |
| `in_transit` | En camino | Ámbar |
| `completed` | Completado | Verde |
| `cancelled` | Cancelado | Rojo |
| `expired` | Expirado | Slate |

| Estado de viaje | Texto | Color |
|-----------------|-------|-------|
| `scheduled` | Programado | Slate |
| `boarding` | Abordando | Ámbar |
| `in_transit` | En ruta | Verde |
| `terminal_stop` | En terminal | Ámbar |
| `delayed` | Retrasado | Ámbar |
| `breakdown` | Avería | Rojo |
| `transferred` | Transbordado | Slate |
| `finished` | Finalizado | Verde |
| `cancelled` | Cancelado | Rojo |

| Estado de booking | Texto | Color |
|-------------------|-------|-------|
| `reserved` | Reservado | Slate |
| `boarded` | Abordado | Verde |
| `alighted` | Descendido | Verde |
| `no_show` | No se presentó | Rojo |
| `cancelled` | Cancelado | Rojo |
| `transferred` | Transbordado | Slate |

> **No mezcles** estados de orden con estados de viaje. Son máquinas distintas.

### 3.5 Navegación

- Mobile: `NavigationBar` inferior, máximo 5 destinos.
- PWA: sin barra persistente; cada pantalla es autónoma y se comparte por link.
- Títulos de pantalla en una línea; si no cabe, usa `ellipsis` y un subtítulo.

---

## 4. Vistas Implementadas

### 4.1 PWA `/t/[qrToken]` — Ticket

**Objetivo:** que el cliente muestre el QR y vea el estado sin instalar nada.

| Zona | Contenido |
|------|-----------|
| Header | Nombre del negocio, logo, estado |
| Ticket | QR grande (mín. 240 px), código legible, vencimiento |
| Detalle | Ítems, total, moneda, tipo de entrega |
| Acciones | Compartir, cancelar (si aplica), ver historial |
| Footer | Soporte y política |

Estados:

- **Loading:** skeleton del QR y del detalle; nunca un spinner de pantalla completa.
- **Error:** “No encontramos este ticket” + acción “Ir al historial”.
- **Expirado:** QR en gris con sello “Expirado” y CTA “Contactar al negocio”.
- **Cancelado:** sello “Cancelado”, sin acciones de pago.
- **Completado:** comprobante con fecha y hora.

### 4.2 PWA `/history` — Historial

- Entrada por OTP de 6 dígitos (email/SMS).
- Lista de compras con negocio, fecha, monto, estado.
- Filtro por estado y por negocio.
- Empty: “Aún no tienes compras” + CTA “Escanear un QR”.
- Error de OTP: mensaje específico (“Código incorrecto”, “Código expirado”), no un genérico.

### 4.3 PWA `/a/[slug]` — Landing del agente

- Avatar, nombre, bio, contacto (WhatsApp/teléfono).
- Ítems promocionados con precio y CTA.
- Formulario de cita: nombre, teléfono, fecha, motivo.
- Confirmación con código de cita y link de chat.
- Empty: “Este agente aún no publicó productos”.

### 4.4 Mobile — Login / OTP

- Login por email/teléfono + password.
- OTP de 6 dígitos con auto-avance y reenvío en 60 s.
- Error inline; no uses toast para errores de campo.
- Loading en el botón, no en toda la pantalla.

### 4.5 Mobile — Órdenes

- Lista con tabs por estado y búsqueda por teléfono/código.
- Detalle con timeline de `order_events`.
- Scanner con permiso de cámara; fallback a entrada manual del código.
- Acciones por rol: cajero (cobrar, cancelar), courier (recoger, entregar), agente (crear, cancelar).

### 4.6 Mobile — Cuenta corriente

- Saldo informativo por moneda en tarjetas separadas (`CUP`, `MLC`, `USD`, `EUR`).
- Extracto con concepto, monto, moneda y fecha.
- Registrar pago externo con método, referencia y evidencia.
- Estado del pago con los dos pasos de la doble confirmación (`recorded → confirmed`).
- Aviso visible: “NEXORED no custodia dinero; el pago se realizó fuera de la plataforma”.

### 4.7 Mobile — Chat

- Lista de hilos por orden.
- Mensajes con timestamp y estado de envío.
- Adjuntar imagen (máx. 5 MB).
- Empty: “No hay mensajes todavía”.

---

## 5. Estados de Pantalla

Toda pantalla con datos remotos debe definir los cinco estados:

| Estado | Regla |
|--------|-------|
| **Loading** | Skeleton con la forma del contenido. Sin layout shift. |
| **Empty** | Ilustración simple + texto + CTA. Nunca una tabla vacía. |
| **Error** | Qué pasó, qué puede hacer el usuario, botón “Reintentar”. |
| **Partial** | Datos disponibles + aviso de que falta algo (ej. sin conexión). |
| **Success** | Contenido completo, sin banner de “éxito” persistente. |

### 5.1 Offline

- Mobile: banner superior “Sin conexión. Los cambios se guardarán.” con icono `cloud-off`.
- PWA: banner “Estás viendo una copia offline” en tickets cacheados.
- No bloquees la navegación por falta de red.

### 5.2 Errores de API

| HTTP | Mensaje al usuario |
|------|--------------------|
| 401 | “Tu sesión expiró. Vuelve a iniciar sesión.” |
| 403 | “No tienes permiso para esta acción.” |
| 404 | “No encontramos lo que buscas.” |
| 409 | “Esta acción ya no está disponible. Actualiza la pantalla.” |
| 422 | “Revisa los datos marcados.” |
| 500 | “Algo salió mal. Intenta de nuevo.” |

Nunca muestres el `code` técnico ni el stack.

---

## 6. Iconografía

- **PWA:** `lucide-react` (ya es dependencia).
- **Mobile:** `Icons.*` de Material.
- **Prohibido:** emojis como iconos de interfaz. Un emoji no es un icono accesible ni consistente entre plataformas.
- Tamaños: 16 px inline, 20 px en botones, 24 px en navegación.
- Todo icono interactivo necesita `aria-label` o `tooltip`.

---

## 7. Accesibilidad

- Contraste mínimo **4.5:1** para texto normal y **3:1** para texto grande.
- No uses color como único indicador; agrega texto o icono.
- Touch targets ≥ 44×44 px.
- Focus visible en todos los interactivos.
- Formularios con `label` asociado y `aria-describedby` para ayudas.
- Imágenes con `alt`; decorativas con `alt=""`.
- Respeta `prefers-reduced-motion`.
- La PWA debe funcionar con teclado y lector de pantalla.

---

## 8. Responsive

| Breakpoint | Ancho | Uso |
|------------|-------|-----|
| `sm` | 640 px | Móvil grande |
| `md` | 768 px | Tablet |
| `lg` | 1024 px | Desktop |
| `xl` | 1280 px | Desktop amplio |

- Mobile-first. La PWA se diseña primero a 375 px.
- Máximo ancho de contenido: 720 px en ticket, 960 px en landing.
- No uses hover como única acción; en touch no existe.

---

## 9. Contenido y Tono

- **Idioma:** español (Cuba). No hay framework i18n; los strings están hardcodeados. Agregar `next-intl`/`flutter_localizations` es deuda.
- **Voz:** directa, operativa, sin marketing vacío.
- **Botones:** verbo + objeto (“Confirmar pago”, “Registrar pago”).
- **Errores:** qué pasó + qué hacer.
- **Montos:** siempre con moneda (`1 250 CUP`), separador de miles y dos decimales solo si la divisa los usa.
- **Fechas:** `dd MMM yyyy, HH:mm` en zona del negocio (`America/Havana` por defecto).
- **No uses** “éxito” como texto de botón ni “OK” como confirmación.

### 9.1 Glosario de UI

| Término | Uso |
|---------|-----|
| Negocio | `Business` |
| Gestor / Agente | `agent` |
| Mensajero | `courier` |
| Orden | Compra en el SaaS |
| Viaje | `Trip` de transporte |
| Cupo | `Booking` de transporte |
| Encomienda | `Parcel` |
| Liquidación | Confirmación de pago externo |
| Cuenta corriente | Cuenta por actor y moneda (reemplaza “billetera”) |

---

## 10. Deuda de UI/UX

| # | Problema | Impacto |
|---|----------|---------|
| 1 | Sin framework i18n | Strings hardcodeados; difícil traducir |
| 2 | Sin design tokens compartidos entre PWA y Flutter | Deriva visual |
| 3 | Sin tests visuales | Regresiones no detectadas |
| 4 | Sin modo oscuro | Bajo contraste en exteriores |
| 5 | Sin componentes de tabla/skeleton reutilizables | Duplicación |
| 6 | Landing del agente sin editor visual | Depende de API |
| 7 | Sin pantallas de transporte | Feature no usable |
| 8 | Iconografía mixta (lucide + Material) | Inconsistencia entre plataformas |

Plan: [`ROADMAP.md`](ROADMAP.md) Etapas 3 y 4.

---

**Última actualización**: 2026-12-02
**Versión**: 3.0.0
**Owner**: Principal Engineer — NEXORED
