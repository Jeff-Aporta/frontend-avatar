---
title: Qué es frontend-avatar
Estado: vigente
Autor: Jeff Aporta
tags: [docs, general]
aliases: [que es, general]
---

# Qué es frontend-avatar

App de web components vanilla sobre el kit iswc-base: chat en tiempo real, proyectos kanban, CRM, finanzas, inventario, RRHH y el asistente AVO. Los datos vienen del API `api-avatar` (DER en Cloudflare Workers).

Es una app estática: HTML y módulos ES servidos tal cual, sin framework ni bundler en runtime. La UI se hace con los tags `iswc-*` del kit y con componentes propios `av-*`; el front nunca hace `fetch` a mano: usa por CDN el vendor de la API (`@avatar/vendor`).

## Cómo se usa

| Comando | Qué hace |
|---|---|
| `deno task build:scss` | deno run -A scripts/build/build-scss.mjs |
| `deno task diagramas` | deno run -A scripts/diagramas.ts (el mapa de vistas del front, en SVG y PNG) |
| `deno task icons` | deno run -A --reload=https://raw.githubusercontent.com/Jeff-Aporta/is-webcomponents/ asset |
| `deno task build` | deno task icons ; deno task build:scss && deno run -A src/utils/build.ts |
| `deno task paginas` | deno run -A src/utils/build.ts |
| `deno task embeddings` | deno run -A scripts/build/embeddings.ts |
| `deno task bench:embeddings` | deno run -A scripts/bench/embeddings-bench.ts |
| `deno task dev` | deno run -A src/utils/build.ts --watch |
| `deno task serve` | deno run -A scripts/build/servir.ts |
| `deno task check` | deno run -A scripts/gate/check.mjs |
| `deno task pin` | deno run -A --config deno.json https://cdn.jsdelivr.net/gh/Jeff-Aporta/is-webcomponents@<sha40>/dist/cdn/vendor-distributions/shared/tools/pin-update.mjs --repo=Jeff-Aporta/is-webcomponents  |
| `deno task test` | deno task build && deno run -A scripts/gate/test-health.mjs |
| `deno task test:health` | deno run -A scripts/gate/test-health.mjs |
| `deno task test:e2e` | deno run -A scripts/gate/e2e/run.ts |
| `deno task test:all` | deno run -A scripts/gate/run-test-all.mjs |
| `deno task test:all:halt` | deno run -A scripts/gate/run-test-all.mjs --halt |
| `deno task sync:entregable` | deno run -A scripts/gate/sync-to-entregable.mjs |
| `deno task collages` | deno run -A scripts/assets/collages.ts |
| `deno task marca` | deno run -A scripts/assets/marca.ts |
| `deno task fuentes` | deno run -A scripts/assets/fuentes.ts |

## Qué manda

- El estándar de estructura vive en el repo `dsh-homogenize` (`agents/specs/estandar-homogenizacion.md`): `docs/`, `agents/` y `AGENTS.md`.
- [El índice de la documentación](../README.md).
- `AGENTS.md` (en la raíz): el índice maestro, sin huérfanos.
