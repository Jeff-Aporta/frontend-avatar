/**
 * schemas.ts — los tipos de `src/js/components/av` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { MODULOS } from '../../consts/comandos.js';
import { abrir, alCambio, fijarPreferencia, marcarLeida, marcarTodas, pedirPermisoNavegador } from '../../notificaciones/centro.js';
import { TIPOS_AVISO } from '../../notificaciones/avisos.js';
import type { AvPerfilSelectorProps } from '../../consts/schemas/componentes/schemas.js';
import type { AvPerfilesListaProps } from '../../consts/schemas/componentes/schemas.js';
import type { AvTablaProps, FilaTabla } from '../../consts/schemas/componentes/schemas.js';
import type { Entrada, VistaCentro } from '../../notificaciones/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-app.ts ---------------------------------------------------
export type SesionEl = HTMLElement & { logged: boolean; loading: boolean; error: string; reset(): void };
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type Loader = { load(...tags: string[]): Promise<unknown> };
export type ConIdle = { requestIdleCallback?(fn: () => void, o?: { timeout: number }): number };

// ---- de av-boton-enlace.ts ------------------------------------------

// ---- de av-campana.ts -----------------------------------------------
export type Cajon = HTMLElement & { open: boolean };
export type Interruptor = HTMLElement & { checked: boolean };

// ---- de av-escena.ts ------------------------------------------------

// ---- de av-grafica.ts -----------------------------------------------
export type Grafica = HTMLElement & { config: unknown };

// ---- de av-link.ts --------------------------------------------------

// ---- de av-logo.ts --------------------------------------------------

// ---- de av-menu-lateral.ts ------------------------------------------
export type Item = { id: string; title: string };
export type Indice = HTMLElement & { items: unknown[]; current: string; textos: Record<string, string> };

// ---- de av-migas.ts -------------------------------------------------

// ---- de av-outlet.ts ------------------------------------------------
export type ConPropsOutlet = HTMLElement & { props: Record<string, unknown> };

// ---- de av-perfil-selector.ts ---------------------------------------
export type Dialogo = HTMLElement & { open: boolean };
export type Campo = HTMLElement & { value: string; focus(): void };
export type Host = HTMLElement & { props: Partial<AvPerfilSelectorProps> };
export type Pedido = { usuario: string; fin?: () => void };

// ---- de av-perfiles-lista.ts ----------------------------------------
export type HostPerfilesLista = HTMLElement & { props: Partial<AvPerfilesListaProps> };

// ---- de av-perfiles-tabla.ts ----------------------------------------
export type DialogoPerfilesTabla = HTMLElement & { open: boolean };

// ---- de av-pestanas.ts ----------------------------------------------
export type Grupo = HTMLElement & { active: string };

// ---- de av-reporte.ts -----------------------------------------------
export type DialogoReporte = HTMLElement & { open: boolean };
export type CampoReporte = HTMLElement & { value: string };
export type Modulo = typeof import('../../core/reporte.js');

// ---- de av-tabla.ts -------------------------------------------------
export type GridEl = HTMLElement & { columns: unknown[]; rows: unknown[] };
export type Celda = { value: unknown; data: FilaTabla };
export type ConPropsTabla = HTMLElement & { props: Record<string, unknown> };
export type CampoTabla = HTMLElement & { value: string };
