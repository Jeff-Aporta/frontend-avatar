/**
 * schemas.ts — los tipos de `view/canales/utils` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

// ---- de canales.ts --------------------------------------------------
export type EstadoCanales = 'sin-empresa' | 'sin-permiso' | 'listo';
