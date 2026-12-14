/**
 * schemas.ts — los tipos de `view/canales/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvCanalesProps } from '../../../src/js/consts/schemas.js';
import { EquipoOpcionSchema } from '../../../src/js/consts/schemas.js';
import type { ChatBackend } from '../../../src/js/chat/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-canal-form.ts --------------------------------------------
export type CampoEl = HTMLElement & { value: string };
export type DialogoEl = HTMLElement & { open: boolean };

// ---- de av-canales.ts -----------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type ChatEl = ConProps & { backend: ChatBackend | null; recargar(abrir?: string | null): Promise<void>; abrirPanel(p: 'nuevo' | 'grupo'): void };
export type Host = HTMLElement & { props: Partial<AvCanalesProps>; __backend?: ChatBackend | null; __empresa?: number | null; __ruta?: (e: Event) => void };
