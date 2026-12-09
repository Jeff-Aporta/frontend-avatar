/**
 * schemas.ts — los tipos de `scripts/assets` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

// ---- de collages.ts -------------------------------------------------
export type PiezaCfg = { id: string; src: string; base?: boolean; cortar?: string[] };
export type EscenaCfg = { fuente: string; recorte: [number, number, number, number]; piezas: PiezaCfg[] };
export type Posicion = { pieza: string; x: number; y: number; w: number; h: number };
export type Retazo = { id: string; x: number; y: number; ancho: number; alto: number; anchos: number[] };
export type Collage = { proporcion: number; recorte: [number, number, number, number]; piezas: Retazo[] };

// ---- de extraer-por-color.ts ----------------------------------------

// ---- de fuentes.ts --------------------------------------------------

// ---- de marca.ts ----------------------------------------------------
