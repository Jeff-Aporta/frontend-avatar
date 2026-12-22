/**
 * `scripts/schemas.ts` — los tipos de los scripts del repo (los del producto, uno por carpeta).
 */

/** Un nodo del diagrama (una vista). */
export type Nodo = { id: string; label: string; shape?: string; desc?: string };
