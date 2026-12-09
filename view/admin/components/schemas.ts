/**
 * schemas.ts — los tipos de `view/admin/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvAdminProps, Rol, RolUsuario, Usuario, UsuarioForm } from '../../../src/js/consts/schemas/admin/schemas.js';
import { type ClienteIdentity, type ClientePermisos, type Controlador } from '../../../src/js/consts/schemas/controllers/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-admin.ts -------------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type Host = HTMLElement & { props: Partial<AvAdminProps> };
export type Campo = HTMLElement & { value: string };

// ---- de av-almacenamiento.ts ----------------------------------------
export type CampoAlmacenamiento = HTMLElement & { value: string };

// ---- de av-roles.ts -------------------------------------------------
export type CampoRoles = HTMLElement & { value: string };

// ---- de av-usuario-form.ts ------------------------------------------
export type CampoUsuarioForm = HTMLElement & { value: string };
export type Interruptor = HTMLElement & { checked: boolean };
export type Dialogo = HTMLElement & { open: boolean };

// ---- de av-usuarios.ts ----------------------------------------------
export type Grid = HTMLElement & { columns: unknown[]; rows: Record<string, unknown>[] };
export type CampoUsuarios = HTMLElement & { value: string };
