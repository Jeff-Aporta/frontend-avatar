/**
 * schemas.ts — los tipos de `view/rrhh/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvAsistenciaDiaProps, FilaAsistencia, AvEmpleadoFormProps, AvGraficaProps, Asistencia, AvRrhhProps, Empleado, EmpleadoDatos, MarcaAsistencia, MiembroRrhh, Solicitud, SolicitudDatos, AvSolicitudFormProps } from '../../../src/js/consts/schemas.js';
import { ESTADOS_ASISTENCIA, EmpleadoDatosSchema, ESTADOS_EMPLEADO, AsistenciaSchema, EmpleadoSchema, MiembroRrhhSchema, ResumenRrhhSchema, SolicitudSchema, SolicitudDatosSchema, TIPOS_SOLICITUD } from '../../../src/js/consts/schemas.js';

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
