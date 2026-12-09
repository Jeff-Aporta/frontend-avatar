/**
 * schemas.ts — los tipos de `scripts/bench` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { armarCatalogo } from '../build/catalogo-emojis.ts';
import { aplanar, desempacarAplanado, empacarAplanado, empacarVectores } from '../../src/js/core/aplanado.ts';
import { CALIBRACION } from '../../src/js/core/calibracion.ts';
import { ajustar } from '../build/aplanado-ajuste.ts';
import { cargarConsultas, cargarEmojis, ROOT, Vectores } from './datos.ts';
import { acuerdo, medir, promedio } from './metricas.ts';
import { muestras } from './embeddings-bench.js';
import type { EmojiCatalogo, Emojibase, Muestras, Receta } from '../build/schemas.js';
import type { AjusteOrden, Cuantizacion } from '../../src/js/core/schemas.js';

// ---- de datos.ts ----------------------------------------------------
export type Consulta = { q: string; idioma: 'es' | 'en'; tipo: string; parte: 'ajuste' | 'prueba'; muy: string[]; algo: string[] };
export type Extractor = (t: string, o: object) => Promise<{ data: Float32Array }>;

// ---- de embeddings-bench.ts -----------------------------------------
export type Punto = { nombre: string; receta: Receta; muestras: Muestras; bitsMatriz: 8 | 16; sinMatriz?: boolean };
export type Medida = { nombre: string; m: Metricas; mOrden: Metricas; acuerdo: number; bytes: number; gzip: number; bytesMatriz: number; msAjuste: number; msConsulta: number };

// ---- de metricas.ts -------------------------------------------------
export type Marcada = { muy: string[]; algo: string[] };
export type Metricas = { recall: number; mrr: number; ndcg: number };
