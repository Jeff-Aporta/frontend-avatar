/**
 * schemas.ts — los tipos de `view/panel/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvGraficaProps } from '../../../src/js/consts/schemas/componentes/schemas.js';
import type { AvPanelProps } from '../../../src/js/consts/schemas/panel/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-embudo-grafica.ts ----------------------------------------
export type Grafica = HTMLElement & { props: Partial<AvGraficaProps> };

// ---- de av-kpis.ts --------------------------------------------------
export type Grupo = HTMLElement & { props: Record<string, unknown> };

// ---- de av-notificaciones.ts ----------------------------------------

// ---- de av-panel.ts -------------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type Host = HTMLElement & { props: Partial<AvPanelProps> };

// ---- de av-tareas-grafica.ts ----------------------------------------
export type GraficaTareasGrafica = HTMLElement & { props: Partial<AvGraficaProps> };
