/**
 * schemas.ts — los tipos de `view/asistente/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvAsistenteProps } from '../../../src/js/consts/schemas.js';
import { ConsultaSchema } from '../../../src/js/consts/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-asistente.ts ---------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type AreaEl = HTMLElement & { value: string; focus(): void };
export type Host = HTMLElement & { get props(): AvAsistenteProps; set props(v: Partial<AvAsistenteProps>) };

// ---- de av-avo-mensaje.ts -------------------------------------------
