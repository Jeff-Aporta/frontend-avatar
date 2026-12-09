/**
 * schemas.ts — los tipos de `src/js/consts` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

// ---- de collages.ts -------------------------------------------------
export type Retazo = { id: string; x: number; y: number; ancho: number; alto: number; anchos: number[] };
export type Collage = { proporcion: number; recorte: [number, number, number, number]; piezas: Retazo[] };

// ---- de comandos.ts -------------------------------------------------
export type Modulo = { id: string; title: string; group: string; icon: string; keywords: string[]; hint: string };
export type Comando = { id: string; title: string; group: string; icon: string; hint: string; keywords: string[]; vista?: string; intencion?: string; global?: 'tema' | 'salir' | 'paleta' };

// ---- de config.ts ---------------------------------------------------

// ---- de estados.ts --------------------------------------------------

// ---- de paginas.ts --------------------------------------------------
export type Parte = { id: string; titulo: string; descripcion: string };
export type Pagina = { vista: string; ruta: string; shell: string; titulo: string; descripcion: string; privada: boolean; indexable: boolean; escena?: string; partes?: Parte[]; registros?: boolean; jsonLd?: Record<string, unknown>; layout?: 'normal' | 'completo' };
export type Metas = { ruta: string; titulo: string; descripcion: string; indexable: boolean; jsonLd: Record<string, unknown> | null };
export type EnlacePie = { titulo: string; vista?: string; id?: string; ruta?: string };
export type ColumnaPie = { titulo: string; enlaces: EnlacePie[] };

// ---- de valores.ts --------------------------------------------------
