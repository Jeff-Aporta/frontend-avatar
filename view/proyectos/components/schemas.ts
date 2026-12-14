/**
 * schemas.ts — los tipos de `view/proyectos/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvProyectoFormProps, TareaTablero, AvProyectosProps, Columna, Comentario, ProyectosEquipo, ProyectosMiembro, Proyecto, ProyectoDatos, TareaDatos, AvTareaFormProps } from '../../../src/js/consts/schemas.js';
import { ProyectoDatosSchema, TableroSchema, ColumnaSchema, ComentarioSchema, ProyectosEquipoSchema, ProyectosMiembroSchema, ProyectoSchema, TareaDatosSchema } from '../../../src/js/consts/schemas.js';
import { z } from '../../../src/js/base/zod.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-proyecto-form.ts -----------------------------------------
export type DialogoEl = HTMLElement & { open: boolean };

// ---- de av-proyectos.ts ---------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type SelectEl = HTMLElement & { value: string };
export type Tablero = z.infer<typeof TableroSchema>;

// ---- de av-tablero.ts -----------------------------------------------

// ---- de av-tarea-detalle.ts -----------------------------------------
export type CampoEl = HTMLElement & { value: string };
export type DrawerEl = HTMLElement & { open: boolean };

// ---- de av-tarea-form.ts --------------------------------------------
export type DialogoElTareaForm = HTMLElement & { open: boolean };
