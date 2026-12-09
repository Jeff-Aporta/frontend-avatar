/**
 * schemas.ts — los tipos de `src/js/core` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { texto } from './bitacora.js';
import { COMANDOS, textoDe } from '../consts/comandos.js';
import { buscar, cargarCorpus } from './semantica.js';
import { z } from '../base/zod.js';
import { pieza } from './escenas.js';
import { enPx } from './escenas.js';
import { retazo } from './escenas.js';
import type { Perfil, Yo } from '../consts/schemas/api/schemas.js';
import type { Ruta } from '../consts/schemas/componentes/schemas.js';
import { empresaActiva, estado } from './estado.js';
import { abrirCorpus, aplanar } from './aplanado.js';
import { lexico } from './semantica.js';
import type { Comando } from '../consts/schemas.js';
export const HallazgoSchema = z.object({ entidad: z.string(), id: z.coerce.string(), score: z.number().nullable().optional() });

// ---- de api.ts ------------------------------------------------------

// ---- de aplanado.ts -------------------------------------------------
export type Cuantizacion = { tipo: 'int8' | 'int16' | 'bits' } | { tipo: 'decimales'; decimales: number };
export type Aplanado = { metodo: string; dims: number; media: Float32Array | null; matriz: Float32Array[] | null; cuantizacion: Cuantizacion; escala: number };
export type Empaque = { bits: 8 | 16; escalas: number[]; datos: string };
export type AplanadoJson = Omit<Aplanado, 'media' | 'matriz'> & { media: Empaque | null; matriz: Empaque | null };
export type ItemBuscable<M = Record<string, unknown>> = M & { id: string; clave: string; texto: string };
export type CorpusAplanadoJson<M = Record<string, unknown>> = { modelo: string; aplanado: AplanadoJson; items: ItemBuscable<M>[]; vectores: Empaque | number[][] };
export type CorpusAplanado<M = Record<string, unknown>> = { modelo: string; aplanado: Aplanado; items: ItemBuscable<M>[]; vectores: Float32Array[] };

// ---- de bitacora.ts -------------------------------------------------
export type Entrada = { nivel: 'error' | 'warn' | 'rechazo'; texto: string; ts: string };

// ---- de buscador.ts -------------------------------------------------
export type Hallazgo = { entidad: string; id: number; titulo: string; detalle: string; score: number };
export type BuscadorEl = HTMLElement & { props: Record<string, unknown> };

// ---- de busqueda-ia.ts ----------------------------------------------
export type HallazgoBusquedaIa = z.infer<typeof HallazgoSchema>;

// ---- de calibracion.ts ----------------------------------------------
export type AjusteAplanado = { metodo: 'pca' | 'lda' | 'aleatoria' | 'truncado' | 'ninguno'; dims: number; blanqueo: number; regularizacion: number; sinteticas: boolean; bitsMatriz: 8 | 16; cuantizacion: Cuantizacion };
export type AjusteOrden = { exacta: 'ninguna' | 'subcadena' | 'palabra' | 'palabra-clave'; minimoExacta: number; pesoLexico: number; pesoTexto: number; tipificar: boolean; umbral: number };
export type Calibracion = { aplanado: AjusteAplanado; orden: AjusteOrden };

// ---- de controllers.ts ----------------------------------------------

// ---- de cuentas.ts --------------------------------------------------
export type Claims = { sub?: string; exp?: number };

// ---- de datos.ts ----------------------------------------------------

// ---- de escenas.ts --------------------------------------------------
export type Animacion = 'flotar' | 'marea' | 'deriva' | 'mecer' | 'oscilar' | 'girar' | 'latir' | 'rebote' | 'alfa' | 'ninguna';
export type FormaColor = 'acento' | 'contraste' | 'marca' | 'suave';
export type Forma = 'circulo' | 'triangulo' | 'anillo' | 'zigzag' | 'puntos';
export type Dibujo = 'reticula' | 'punteado' | 'linea-h' | 'linea-v' | 'triangulo-linea' | 'triangulo-linea-abajo' | 'triangulo-abajo' | 'aro' | 'sombra' | 'tarjeta-comunidad' | 'tarjeta-video';
export type Movimiento = { z?: number; prof?: number; anim?: Animacion | Animacion[]; retraso?: number; giro?: number; radar?: 'radar' | 'ondas'; oscuro?: 'ocultar' | 'contorno' };
export type CapaPieza = Movimiento & { tipo: 'pieza'; pieza: string; x: number; y: number; ancho: number };
export type CapaForma = Movimiento & { tipo: 'forma'; forma: Forma; color: FormaColor; x: number; y: number; ancho: number };
export type CapaRetazo = Movimiento & { tipo: 'retazo'; id: string };
export type CapaVector = Movimiento & { tipo: 'vector'; src: string; x: number; y: number; ancho: number; alto: number };
export type CapaDibujo = Movimiento & { tipo: 'dibujo'; dibujo: Dibujo; x: number; y: number; ancho: number; alto: number };
export type Capa = CapaPieza | CapaForma | CapaRetazo | CapaVector | CapaDibujo;
export type Escena = { proporcion: number; collage?: string; capas: Capa[] };
export type Caja = ReturnType<ReturnType<typeof enPx>>;

// ---- de estado.ts ---------------------------------------------------
export type Estado = { token: string | null; yo: Yo | null; perfil: Perfil | null; empresa: number | null; ruta: Ruta; cargando: boolean };

// ---- de ia-local.ts -------------------------------------------------

// ---- de paralaje.ts -------------------------------------------------

// ---- de permisos.ts -------------------------------------------------

// ---- de reporte.ts --------------------------------------------------
export type Enviado = { ierror: number; token: string; estado: string };

// ---- de router.ts ---------------------------------------------------
export type Loader = { load(...tags: string[]): Promise<unknown> };

// ---- de semantica.ts ------------------------------------------------
export type CorpusHorneado<M = Record<string, unknown>> = { modelo: string; dims: number; escala: number; items: (M & { id: string; texto: string })[]; vectores: string };
export type Corpus<M = Record<string, unknown>> = { modelo: string; dims: number; items: (M & { id: string; texto: string })[]; vectores: Float32Array[] };
export type Resultado<M> = { item: M & { id: string; texto: string }; puntaje: number; semantico: number; lexico: number };
export type Vectorizador = (textos: string[]) => Promise<number[][]>;
export type IndiceItem = { clave: string[]; texto: string[]; plano: string };
export type ResultadoAplanado<M> = { item: ItemBuscable<M>; exacta: boolean; lexico: number; sentido: number; puntaje: number; relevante: boolean };
