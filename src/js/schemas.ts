/**
 * schemas.ts — los tipos de `src/js` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { APP_TAGS } from './kit-tags.js';
import { VIEW_TAGS } from './kit-tags.js';
import { FAMILIA_TAGS } from './kit-tags.js';

// ---- de arranque.ts -------------------------------------------------
export type Loader = { load(...tags: string[]): Promise<unknown>; ensure(tag: string): Promise<unknown> };

// ---- de boot.ts -----------------------------------------------------
  export type Estado = { theme?: unknown; palette?: unknown };

// ---- de iswc.ts -----------------------------------------------------

// ---- de kit-tags.ts -------------------------------------------------
export type AppTag = (typeof APP_TAGS)[number] | (typeof VIEW_TAGS)[keyof typeof VIEW_TAGS][number] | (typeof FAMILIA_TAGS)[keyof typeof FAMILIA_TAGS][number];
export type Vista = keyof typeof VIEW_TAGS;
