/**
 * schemas.ts — los tipos de `view/acceso/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvAccesoProps } from '../../../src/js/consts/schemas/acceso/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-acceso.ts ------------------------------------------------
export type LoginEl = HTMLElement & { busy: boolean; reset(): void; focus(): void };
export type Host = HTMLElement & { props: Partial<AvAccesoProps> };
