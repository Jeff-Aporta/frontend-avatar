/**
 * schemas.ts — los tipos de `view/correos/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { type AvCorreoRedactarProps, CorreoDatosSchema } from '../../../src/js/consts/schemas/correos/schemas.js';
import { type AvCorreosProps, type Bandeja, BandejaSchema, type CorreoBandeja, type CorreoDatos, type CorreoRelacionado, type MiembroCorreo, MiembroCorreoSchema, ResumenCorreoSchema } from '../../../src/js/consts/schemas/correos/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-correo-carpetas.ts ---------------------------------------

// ---- de av-correo-lector.ts -----------------------------------------

// ---- de av-correo-lista.ts ------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type Campo = HTMLElement & { value: string };

// ---- de av-correo-redactar.ts ---------------------------------------
export type DialogoEl = HTMLElement & { open: boolean };
export type CampoCorreoRedactar = HTMLElement & { value: string; values?: string[] };

// ---- de av-correos.ts -----------------------------------------------
export type ConPropsCorreos = HTMLElement & { props: Record<string, unknown> };
export type Detalle<T> = CustomEvent<T>;
