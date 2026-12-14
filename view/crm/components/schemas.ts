/**
 * schemas.ts — los tipos de `view/crm/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvClienteFormProps, AvCrmProps, Cliente, ClienteDatos, MiembroCrm } from '../../../src/js/consts/schemas.js';
import { ClienteDatosSchema, ETAPAS_CRM, ClienteSchema, MiembroCrmSchema } from '../../../src/js/consts/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-cliente-form.ts ------------------------------------------
export type DialogoEl = HTMLElement & { open: boolean };

// ---- de av-crm.ts ---------------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };

// ---- de av-embudo.ts ------------------------------------------------
