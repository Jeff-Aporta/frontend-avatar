/**
 * schemas.ts — los tipos de `tests/vistas` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

// ---- de admin.test.ts -----------------------------------------------

// ---- de asistente.test.ts -------------------------------------------

// ---- de canales.test.ts ---------------------------------------------

// ---- de chat.test.ts ------------------------------------------------
export type M = Record<string, unknown> & { clave: string; ts: string; autor: string };

// ---- de contrato-componentes.test.ts --------------------------------

// ---- de correos.test.ts ---------------------------------------------

// ---- de crm.test.ts -------------------------------------------------

// ---- de cuentas.test.ts ---------------------------------------------

// ---- de demos.test.ts -----------------------------------------------

// ---- de emojis-calidad.test.ts --------------------------------------
export type Marcada = { q: string; idioma: 'es' | 'en'; tipo: string; parte: 'ajuste' | 'prueba'; muy: string; algo: string };

// ---- de finanzas.test.ts --------------------------------------------

// ---- de gutter.test.ts ----------------------------------------------

// ---- de inicio.test.ts ----------------------------------------------

// ---- de inventario.test.ts ------------------------------------------

// ---- de notificaciones.test.ts --------------------------------------
export type Socket = { readyState: number; send(d: string): void; close(): void; onopen: ((e: unknown) => void) | null; onclose: ((e: unknown) => void) | null; onerror: ((e: unknown) => void) | null; onmessage: ((e: { data: unknown }) => void) | null };

// ---- de organizacion.test.ts ----------------------------------------

// ---- de panel.test.ts -----------------------------------------------

// ---- de plataforma.test.ts ------------------------------------------

// ---- de proyectos.test.ts -------------------------------------------

// ---- de registro.test.ts --------------------------------------------

// ---- de rrhh.test.ts ------------------------------------------------

// ---- de semantica.test.ts -------------------------------------------

// ---- de tabla.test.ts -----------------------------------------------
export type Config = { prefijo: string; entidad: string; idCampo: string; buscador: string; vacio: { titulo: string }; columnas: { field: string }[] };
