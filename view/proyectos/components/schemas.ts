/**
 * schemas.ts — los tipos de `view/proyectos/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { type AvProyectoFormProps, ProyectoDatosSchema } from '../../../src/js/consts/schemas/proyectos/schemas.js';
import { z } from '../../../src/js/base/zod.js';
import { TableroSchema, type TareaTablero } from '../../../src/js/consts/schemas/api/schemas.js';
import { type AvProyectosProps, type Columna, ColumnaSchema, type Comentario, ComentarioSchema, type Equipo, EquipoSchema, type Miembro, MiembroSchema, type Proyecto, type ProyectoDatos, ProyectoSchema, type TareaDatos } from '../../../src/js/consts/schemas/proyectos/schemas.js';
import { type AvTareaFormProps, TareaDatosSchema } from '../../../src/js/consts/schemas/proyectos/schemas.js';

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
