/**
 * schemas.ts — los tipos de `view/panel/utils` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

// ---- de panel.ts ----------------------------------------------------
export type Kpi = { id: string; label: string; value: string; helper: string; icon: string; color: 'brand' | 'neutral' | 'success' | 'warning' | 'danger' };
