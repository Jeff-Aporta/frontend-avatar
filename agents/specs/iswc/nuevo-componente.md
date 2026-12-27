---
name: nuevo-componente
description: Crear un componente av-* en una app iswc. Úsala cada vez que nace una pieza visible nueva o se migra una existente al estándar.
---

# Nuevo componente `av-<x>`

Referencia viva: `<av-hola>` (`view/hola/components/`). Copia su forma.

## 1. Antes de escribir

0. **Todo es componente**: cualquier estructura de UI (figura, fila de metadatos, pie, paginador, caja vacía) es un componente; nunca HTML suelto en vistas, renders ni `index.html`.
1. ¿El kit ya lo resuelve? Busca la intención en [`kit/catalog.md`](kit/catalog.md) y [`kit/reference.md`](kit/reference.md) (intención → componente). Botones, campos, diálogos, tablas, toasts, iconos, formatos: **siempre `iswc-*`**. Un `av-*` traduce datos de la app a esos controles.
2. ¿Dónde vive? Si lo usa una sola vista → `view/<vista>/components/`; si lo usan varias → `src/js/components/av/`. Una vista no importa componentes de otra.
3. Antes de crear un componente, revisa el catálogo del ecosistema (https://github.com/Jeff-Aporta/is-webcomponents/blob/main/agents/skills/iswc-base/references/ecosistema.md) y reutiliza por plugin con SHA fijado; crear, cambiar o borrar un componente regenera ese catálogo (vigilante del VPS).
4. Escribe su WHAT en la spec fundación (`agents/specs/foundation/20-…` o la del dominio) con IDs `[W-CAT-NN]`.

## 2. Los cuatro archivos hermanos (mismo nombre base, misma carpeta)

| Archivo | Contenido |
| --- | --- |
| `av-<x>.ts` | Lógica de pintado y eventos. Nada de CSS dentro. Lógica de dominio en `utils/` |
| `av-<x>.scss` | Estilos: `@use "tokens" as t; @use "mixins" as m;`, colores solo `--iswc-*`, anidado, `prefers-reduced-motion` si anima |
| `av-<x>.md` | Ficha: front matter `name`/`description` y H2 exactos `Anatomía`, `Atributos observados`, `Props`, `Eventos`, `Slots`, `Ejemplos` (excluir con `<!-- exclude: X -->`; Anatomía nunca) |
| `av-<x>.json` | Playground `iswc-preview/v1` (ver [`demo-componente.md`](demo-componente.md)) |

## 3. El `.ts`

```ts
import { crearComponente, define, emitir, html } from '../../../src/js/base/componente.js';
import type { AvXProps } from '../../../src/js/consts/schemas.js';

const AvX = crearComponente<AvXProps>(import.meta.url, 'av-x', { /* defaults */ }, (root, props, host) => {
  root.append(html`<iswc-button oniswc-click=${() => emitir(host, 'av-x-accion', { /* detail */ })}>…</iswc-button>`);
});
define('av-x', AvX);
```

- El string del tag en `define` es exactamente el nombre del archivo.
- Eventos `av-<dominio>-<acción>` con `emitir` (bubbles + composed), `detail` mínimo.
- Clase a mano (sin `crearComponente`): `precargarCss` al importar, `adoptCss(root, import.meta.url, '<tag>')` tras cada pintado y `adoptarPropsTardias(this)` al final de `connectedCallback`.

## 4. Props con Zod

1. Schema en `src/js/consts/schemas.ts`: `export const AvXPropsSchema = z.object({...})` y su `type … = z.infer<…>`.
2. Registro en `src/js/base/props-registro.ts`: `registrarClaves('av-x', AvXPropsSchema)`.
3. Datos de fuera (API, URL, almacenamiento): `safeParse`, nunca `as`.

## 5. Registro (una vez)

- `src/js/kit-tags.ts`: en `APP_TAGS` (transversal) o en `VIEW_TAGS.<vista>`. Si usa un `iswc-*` nuevo, añádelo a `KIT_TAGS`.
- Barril: `import('./av-x.js')` en el `all.ts` de su carpeta (hijos antes que el shell).
- Galería: su línea en `view/demo/manifest.json`, con demo y playground (`controls`); el guardián de demos falla si falta.
- ¿Es general (sin dominio de la app)? Marca en su `.json`: `"reuso": { "candidato": "iswc-base", "motivo": "…", "propuesta": "iswc-…" }`.

## 6. Cierre

Pruebas WHAT de su comportamiento (`tests/componentes/` o `tests/vistas/`, formato común) y
`deno task test:all` en verde. Actualiza la spec (`W2H.md`).
