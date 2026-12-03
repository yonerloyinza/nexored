# Backend Go — NEXORED

Scaffold de la Etapa 0. La API real se construye en la Etapa 1.

## Layout

| Ruta | Contenido |
|---|---|
| `cmd/api` | Proceso HTTP |
| `cmd/worker` | Proceso de jobs Asynq |
| `internal/platform` | Config, logging, DB, Redis, colas, observabilidad |
| `api/` | Contrato OpenAPI y configuración de generación |
| `migrations/` | Migraciones SQL versionadas |
| `test/` | Utilidades y fixtures de integración |

## Comandos

```bash
make build      # compila api y worker
make test       # go test ./...
make lint       # golangci-lint
make run        # API en :8080
```

## Prerrequisitos

- Go 1.25+
- `golangci-lint` (v1.64 o superior)
- `golang-migrate` (`migrate`) para migraciones
- `spectral` para validar OpenAPI
- `oapi-codegen` para generar tipos

> `go build ./...`, `go test ./...` y `golangci-lint run` deben pasar antes de cada commit.
