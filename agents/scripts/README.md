---
title: Los scripts (las herramientas)
Estado: vigente
Autor: Jeff Aporta
tags: [agents, scripts]
aliases: [scripts]
---

# Los scripts (las herramientas)

Los **scripts** son las herramientas: escaneos, verificadores y pins. Con `--ayuda`, salida JSON y códigos 0/1/2.

> El estándar completo vive en el repo `dsh-homogenize`: `agents/specs/estandar-homogenizacion.md`.

## Los scripts

| Script | Qué hace | Cuándo |
| --- | --- | --- |
| `scripts/gate/check.mjs` | Typecheck del repo (`deno task check`): `deno check` de `src/js/`, `view/` y `tests/vistas/` con los `--allow-import` que necesitan los tipos del API. | always, antes de publicar. |
| `scripts/gate/detectar-tipado.mjs` | **Detector de tipado fuerte**: los tipos SOLO en `schemas.ts` (nada de `type`/`interface` en la lógica), sin `any`, sin `as unknown`, sin `@ts-ignore`/`@ts-nocheck`, sin `return await` y una sentencia por línea. Sale con 1 y dice el fichero y la línea de cada hallazgo. | always, en el gate (`deno task test:all`, paso `tipado`). |
| `scripts/gate/detectar-vendor.mjs` | Detector de vendor de DER: el front NO puede traer copia de DER, importarla ni redeclarar las entidades del contrato. | always, en el gate. |
| `scripts/gate/controllers-pin.mjs` | Actualiza los pines `@avatar/*` (los módulos que sirve el API) con el manifiesto que publica `GET /api/public-controllers`. | cuando el API despliega. |
| `scripts/gate/run-test-all.mjs` | La batería completa (`deno task test:all`): build → controllers:pin → check → pin → controllers → **tipado** → test:health → test:e2e. | always, antes de publicar. |
| `scripts/gate/test-health.mjs` | Las pruebas de `tests/` (sin navegador). | always. |
| `scripts/gate/e2e/run.ts` | Las pruebas de `tests/e2e/` (Stagehand + Chrome). | always (necesita Chrome y el API). |
| `agents/scripts/check-formato.mjs` | **Detector de FORMATO del autor** (11-dic-2026): una sentencia por línea, un type por línea y `type` en vez de `interface`. Node puro, sin dependencias. Sale con 1 y dice `archivo:línea` de cada violación. | always: la prueba `tests/estructura/formato.test.ts` lo corre (la regla falla sola). |
| `agents/scripts/codemod-formato.mjs` | Codemod de la regla 1: parte las líneas con varias sentencias (no toca la lógica). | al dejar de pasar el detector. |
| `agents/scripts/tipos-formato.mjs` | Codemod de las reglas 2 y 3: deja cada tipo en una línea y convierte `interface` en `type` (los comentarios de campo pasan a `/* … */` en línea). | al dejar de pasar el detector. |

## La regla del tipado (qué vigila el detector)

1. Los **tipos SOLO** en el `schemas.ts` de su carpeta: `src/js/consts/schemas.ts`, `src/js/<area>/schemas.ts`, `view/<vista>/components/schemas.ts`. La lógica hace `import type`.
2. Los tipos complejos se derivan de **Zod**: `export type X = z.infer<typeof XSchema>`.
3. **Nada de `as any` ni `as unknown`**: lo que llega de fuera se estrecha con una guarda o con `safeParse`.
4. **Nada de `@ts-ignore`/`@ts-nocheck`**: nada se silencia.
5. **Nada de `return await`**: el `await` va en su propia línea (`const v = await f(); return v;`).
6. **Una sentencia por línea**.

> El runbook del CÓMO (cómo se deja un repo así) vive en el perfil `dsh-iswc`, en su runbook `tipado-fuerte-repo.md`
> (repo `dsh-perfiles`); en este repo está [tipar-fuerte](../runbooks/tipar-fuerte.md). El estándar, en
> `agents/specs/TIPADO-FUERTE.md` del repo `dsh-agentes`.
