/**
 * schemas.ts — los tipos de `view/organizacion/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvOrganizacionProps, Empresa, EmpresaForm, Equipo, InvitarForm, Miembro, UsuarioMin } from '../../../src/js/consts/schemas/organizacion/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-empresa-form.ts ------------------------------------------
export type Campo = HTMLElement & { value: string };
export type Dialogo = HTMLElement & { open: boolean };

// ---- de av-equipos.ts -----------------------------------------------
export type CampoEquipos = HTMLElement & { value: string };
export type DialogoEquipos = HTMLElement & { open: boolean; show(): void; hide(): void };

// ---- de av-invitar-form.ts ------------------------------------------
export type CampoInvitarForm = HTMLElement & { value: string };
export type DialogoInvitarForm = HTMLElement & { open: boolean };

// ---- de av-miembros.ts ----------------------------------------------

// ---- de av-organizacion.ts ------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type Host = HTMLElement & { props: Partial<AvOrganizacionProps> };
