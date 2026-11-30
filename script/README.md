# NEXORED Test Scripts

Scripts en Python para probar todos los endpoints y verificar que los servicios estén healthy.

## Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `health_check.py` | Verifica que todos los servicios estén running y healthy |
| `test_all.py` | Test completo de todos los endpoints (auth, business, items, orders, wallet, chat, agent-landing, storage, pdf) |
| `test_order_flow.py` | Test del flujo completo de orden (crear → escanear → pagar → completar) |
| `test_delivery_flow.py` | Test del flujo de entrega (doble QR: recogida + entrega) |
| `test_agent_landing.py` | Test de landing page de agente y agendamiento de citas |

## Uso

### 1. Health Check (primero)

```bash
python3 script/health_check.py
```

Verifica: PostgreSQL, Redis, RustFS, Backend API, PWA Client

### 2. Test Completo de Endpoints

```bash
python3 script/test_all.py
# Con URL personalizada:
python3 script/test_all.py --base-url http://localhost:3010 --pwa-url http://localhost:3011
```

### 3. Test de Flujo de Orden

```bash
python3 script/test_order_flow.py
```

Flujo: Login → Crear orden (PICKUP) → Escanear QR → Pagar → Completar → Verificar eventos → Generar PDF

### 4. Test de Flujo de Entrega (Doble QR)

```bash
python3 script/test_delivery_flow.py
```

Flujo: Login → Crear orden (DELIVERY) → Escanear en mostrador → Pagar (COD) → Scan #1 (recogida) → Scan #2 (entrega) → Verificar eventos

### 5. Test de Agent Landing

```bash
python3 script/test_agent_landing.py
```

Flujo: Login → Crear landing → Promocionar item → Ver landing pública → Crear cita → Confirmar → Completar → Eliminar landing

## Prerrequisitos

```bash
# Instalar dependencias Python
pip install requests

# Opcional: PIL para test de upload de imágenes
pip install Pillow
```

## Orden de Ejecución Recomendado

1. `python3 script/health_check.py` — Verificar servicios
2. `python3 script/test_order_flow.py` — Probar flujo básico
3. `python3 script/test_delivery_flow.py` — Probar flujo de entrega
4. `python3 script/test_agent_landing.py` — Probar landing de agente
5. `python3 script/test_all.py` — Test completo de todos los endpoints

## Notas

- Los scripts usan los datos de seed (usuarios de prueba)
- Las contraseñas por defecto son `password123`
- Los scripts crean y eliminan datos de prueba automáticamente
- Si un test falla, los scripts continúan con los siguientes
- El script `test_all.py` genera un resumen al final con estadísticas