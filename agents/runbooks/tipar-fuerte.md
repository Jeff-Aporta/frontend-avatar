---
title: Tipar fuerte el repo (el CÓMO)
Estado: vigente
Autor: Jeff Aporta
tags: [agents, runbooks, tipado]
aliases: [runbooks, tipado]
---

# Tipar fuerte el repo (el CÓMO)

Dejar el repo con el **check de tipos en verde en modo strict**, sin `any` evitable, sin `as unknown`, sin
`return await`, con los tipos **solo** en `schemas.ts` y con las pruebas en verde.

> El estándar (QUÉ) vive en `agents/specs/TIPADO-FUERTE.md` del repo `dsh-agentes`; el runbook general (el CÓMO de
> todos los repos del ecosistema) en el perfil `dsh-iswc`, en su runbook `tipado-fuerte-repo.md` (vive en el repo
> `dsh-perfiles`, no en este repo).

## Pasos

1. **Worktree desde `origin/main`** (nunca en `main`): `git worktree add -b wt-tipado <ruta-hermana> origin/main`.
   - Verifica: `git log --oneline -n 1` = `git rev-parse origin/main`.
2. **Línea base**: `deno task check` + `deno task test:health` + el medidor
   (`check-tipado.mjs --raiz <raiz> --solo <carpeta>`). Guarda la fila y el número de pruebas verdes.
   - Verifica: la fila del medidor es la del repo (no 0 ficheros).
3. **Los tipos a su `schemas.ts`**: cada `type`/`interface` de un fichero de lógica se va al `schemas.ts` de su
   carpeta (`src/js/<area>/schemas.ts`, `view/<vista>/components/schemas.ts`, `scripts/<area>/schemas.ts`); los
   esquemas Zod **locales** que derivan de ellos se mudan con ellos (y se exportan).
   - Verifica: la columna `tiposFuera` del medidor es 0 y el check sigue verde.
4. **Los `*.schemas.ts` a `<dominio>/schemas.ts`** (la convención ISWC): `src/js/consts/schemas/<dominio>.schemas.ts`
   → `src/js/consts/schemas.ts` (un solo fichero por carpeta), con los imports reescritos (absolutos y relativos).
   - Verifica: `deno check` verde; **los tests que importan el dist** se actualizan a la ruta nueva
     (`dist/cdn/js/consts/schemas.min.mjs`).
5. **Fuera los `as unknown`**: cada cast se sustituye por el contrato real (una guarda `x is T`, un esquema Zod en
   la frontera, o el tipo que el elemento ya tiene).
   - Verifica: `asUnk` en 0 y el check verde.
6. **Config**: `strict`, `noUncheckedIndexedAccess`, `noImplicitReturns` y `noFallthroughCasesInSwitch` en
   `deno.json` **y** `tsconfig.json`. `exactOptionalPropertyTypes` **solo si ya pasa** (aquí no: el codigo del kit, que se
   consume por CDN con pin, la incumple y no se toca).
   - Verifica: el check sigue verde tras activarlas.
7. **Una sentencia por línea** y **sin `return await`** (dentro de un `try`, `const v = await f(); return v;`).
8. **El detector propio** (para que el tipado no se degrade): `scripts/gate/detectar-tipado.mjs` + la tarea
   `deno task tipado` + un paso en `scripts/gate/run-test-all.mjs`.
   - Verifica: `deno task tipado` sale con 0; sembrando un `as any` sale con 1 y dice el fichero y la línea.
9. **Build y pruebas**: `deno task build` (el `dist/cdn/` se versiona) y `deno task test:health`.
   - Verifica: los mismos verdes de la línea base o más.
10. **Commit selectivo** (nunca `git add -A`), sin `Co-Authored-By`, merge a `main`, push, y borrar la rama y el
    worktree.

## Informe

- RESULTADO (verde/rojo/parcial) · fila del medidor antes y después · errores de tipos antes/después ·
  pruebas antes/después · ficheros tocados · commits y hashes · qué NO se tocó.
