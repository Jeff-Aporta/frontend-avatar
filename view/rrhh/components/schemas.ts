/**
 * schemas.ts — los tipos de `view/rrhh/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { type AvAsistenciaDiaProps, ESTADOS_ASISTENCIA, type FilaAsistencia } from '../../../src/js/consts/schemas/rrhh/schemas.js';
import { type AvEmpleadoFormProps, EmpleadoDatosSchema, ESTADOS_EMPLEADO } from '../../../src/js/consts/schemas/rrhh/schemas.js';
import type { AvGraficaProps } from '../../../src/js/consts/schemas/componentes/schemas.js';
import { type Asistencia, AsistenciaSchema, type AvRrhhProps, type Empleado, type EmpleadoDatos, EmpleadoSchema, type MarcaAsistencia, type MiembroRrhh, MiembroRrhhSchema, ResumenRrhhSchema, type Solicitud, type SolicitudDatos, SolicitudSchema } from '../../../src/js/consts/schemas/rrhh/schemas.js';
import { type AvSolicitudFormProps, SolicitudDatosSchema, TIPOS_SOLICITUD } from '../../../src/js/consts/schemas/rrhh/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-asistencia-dia.ts ----------------------------------------
export type Campo = HTMLElement & { value: string };

// ---- de av-empleado-form.ts -----------------------------------------
export type DialogoEl = HTMLElement & { open: boolean };

// ---- de av-rrhh-grafica.ts ------------------------------------------
export type Grafica = HTMLElement & { props: Partial<AvGraficaProps> };

// ---- de av-rrhh.ts --------------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type Detalle<T> = CustomEvent<T>;
export type Entidad = 'empleados' | 'asistencias';

// ---- de av-solicitud-form.ts ----------------------------------------
export type DialogoElSolicitudForm = HTMLElement & { open: boolean };

// ---- de av-solicitudes.ts -------------------------------------------
export type ConPropsSolicitudes = HTMLElement & { props: Record<string, unknown> };
