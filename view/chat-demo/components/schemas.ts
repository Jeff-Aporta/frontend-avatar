/**
 * schemas.ts — los tipos de `view/chat-demo/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */
import { crearBackendDemo, personasDemo } from '../../../src/js/chat/backend-demo.js';
import type { BackendDemo, ChatBackend } from '../../../src/js/chat/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-chat-demo.ts ---------------------------------------------
export type ChatEl = HTMLElement & { backend: ChatBackend | null; props: Record<string, unknown> };
export type Campo = HTMLElement & { value: string };
export type Host = HTMLElement & { __backend?: ChatBackend | null };
