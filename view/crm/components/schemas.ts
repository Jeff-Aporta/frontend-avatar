/**
 * schemas.ts — los tipos de `view/crm/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { type AvClienteFormProps, ClienteDatosSchema, ETAPAS_CRM } from '../../../src/js/consts/schemas/crm/schemas.js';
import { type AvCrmProps, type Cliente, type ClienteDatos, ClienteSchema, type MiembroCrm, MiembroCrmSchema } from '../../../src/js/consts/schemas/crm/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-cliente-form.ts ------------------------------------------
export type DialogoEl = HTMLElement & { open: boolean };

// ---- de av-crm.ts ---------------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };

// ---- de av-embudo.ts ------------------------------------------------
