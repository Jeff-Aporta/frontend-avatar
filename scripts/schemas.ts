/**
 * `schemas.ts` — los tipos de los scripts del repo (los que no viven en `src/`): uno por línea, sin `interface`.
 *
 * Los tipos SOLO viven aquí (o en el `schemas.ts` de su carpeta): la lógica hace `import type`.
 */

/** Un nodo del diagrama (una vista). */
export type Nodo = { id: string; label: string; shape?: string; desc?: string };
