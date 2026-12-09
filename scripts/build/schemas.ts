/**
 * schemas.ts — los tipos de `scripts/build` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */
import { pca } from './aplanado-ajuste.js';
import { lda } from './aplanado-ajuste.js';
import { ajustar } from './aplanado-ajuste.ts';
import { metasDe, PAGINAS, SITIO, URL_PUBLICA } from '../../src/js/consts/paginas.ts';
import type { Aplanado, Cuantizacion } from '../../src/js/core/schemas.js';
import type { Pagina } from '../../src/js/consts/schemas.js';

// ---- de aplanado-ajuste.ts ------------------------------------------
export type Receta = { metodo: 'pca' | 'lda' | 'aleatoria' | 'truncado' | 'ninguno'; dims: number; blanqueo?: number; regularizacion?: number; semilla?: number; cuantizacion: Cuantizacion };
export type Muestras = { base: ArrayLike<number>[]; extra?: ArrayLike<number>[]; clases?: ArrayLike<number>[][] };
export type Eigen = { valores: Float64Array; vectores: Float64Array[] };

// ---- de catalogo-emojis.ts ------------------------------------------
export type Emojibase = { emoji: string; hexcode: string; label: string; tags?: string[]; group?: number; subgroup?: number; order?: number };
export type EmojiCatalogo = { id: string; k: string; categoria: string; grupo: string; es: string; en: string; tagsEs: string[]; tagsEn: string[] };

// ---- de corpus-emojis.ts --------------------------------------------
export type EmojiFuente = { k: string; grupo: string; es: string; en: string; tagsEs: string[]; tagsEn: string[] };

// ---- de embeddings.ts -----------------------------------------------
export type Item = { id: string; texto: string } & Record<string, unknown>;

// ---- de emojis-curados.ts -------------------------------------------

// ---- de paginas.ts --------------------------------------------------
export type Opciones = { jsonLd?: Record<string, unknown> | null; base: string; vista: string; titulo: string; descripcion: string; canonical: string | null; indexable: boolean; cuerpo: string; atributos?: string; explorador?: boolean };
export type PaginaEscrita = { archivo: string; vista: string; explorador: boolean };

// ---- de servir.ts ---------------------------------------------------
