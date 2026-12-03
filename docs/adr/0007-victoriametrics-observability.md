# ADR 0007 — Observabilidad con VictoriaMetrics

- **Estado:** Aceptado
- **Fecha:** 2026-12-02
- **Decisores:** Arquitectura + Operaciones

## Contexto

El plan anterior proponía Prometheus + Grafana + Loki + Tempo. Esa combinación implica múltiples bases de datos, consumo alto de memoria y operación compleja para un VPS. Se busca un stack único, eficiente y de bajo costo para métricas, logs y trazas.

## Decisión

Adoptar **VictoriaStack** como backend de observabilidad:

| Señal | Componente | Puerto |
|---|---|---|
| Métricas | VictoriaMetrics | 8428 |
| Métricas | vmagent | 8429 |
| Logs | VictoriaLogs | 9428 |
| Logs | vlagent | 9429 |
| Trazas | VictoriaTraces | 10428 |
| Trazas | vtagent | 10429 |
| Alertas | vmalert | 8880 |
| Acceso | vmauth | 8427 |
| Notificación | Alertmanager | 9093 |

- **OpenTelemetry** como estándar de instrumentación en Go.
- **vmauth** como punto único de entrada.
- **Grafana o Perses** solo como UI opcional; no son dependencia.
- **Prohibido** Prometheus Server, Grafana Loki, Grafana Tempo, Jaeger y Elasticsearch como backend de observabilidad.

## Consecuencias

**Positivas**

- Un solo stack para las tres señales.
- Menor consumo de RAM/CPU y disco.
- Consultas rápidas y retención configurable.
- Alertas como código con `vmalert`.

**Negativas**

- Ecosistema menos conocido que Prometheus/Grafana.
- Algunas integraciones requieren adaptadores.
- El equipo debe aprender PromQL/MetricsQL y LogsQL.

## Reglas

- Métricas RED por endpoint y USE por recurso.
- Logs JSON con `trace_id`, `span_id`, `request_id`, `tenant_id`.
- Trazas W3C `traceparent`.
- Retención: métricas 90 d, logs 30 d, trazas 7 d.
- SLOs: p95 < 300 ms, error rate < 1 %, disponibilidad 99.5 %.

## Referencias

- `AGENTS.md` §9
- `docs/ARCHITECTURE.md` §11
- `docs/ENVIRONMENTS.md`
- VictoriaStack: <https://docs.victoriametrics.com/victoriastack/>
