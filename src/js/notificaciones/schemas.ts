/**
 * schemas.ts — los tipos de `src/js/notificaciones` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { z } from '../base/zod.js';
import type { Aviso, Conexion, EstadoChat, EventoChat, MensajeChat, SenalLlamada } from '../chat/schemas.js';
import { chatDeAviso, destinoDeAviso, entradasDe, mensajeAvisable, porVista, tituloCon, totalDe } from './avisos.js';
import { conexion } from './centro.js';
import { preferencias } from './centro.js';
import type { ChatBackend } from '../chat/schemas.js';
export const DestinoSchema = z.object({ vista: z.string(), id: z.string().nullable() });
export const EntradaSchema = z.object({
  id: z.string(),
  tipo: z.enum(['mensaje', 'mencion', 'reaccion', 'llamada', 'tarea', 'correo', 'solicitud', 'aviso']),
  titulo: z.string(),
  cuerpo: z.string(),
  ts: z.string(),
  leida: z.boolean(),
  cuenta: z.number(),
  chat: z.string().nullable(),
  destino: DestinoSchema.nullable(),
});

// ---- de arranque.ts -------------------------------------------------

// ---- de avisos.ts ---------------------------------------------------
export type Destino = z.infer<typeof DestinoSchema>;
export type Entrada = z.infer<typeof EntradaSchema>;

// ---- de centro.ts ---------------------------------------------------
export type Preferencias = { sonido: boolean; navegador: boolean };
export type VistaCentro = { activo: boolean; entradas: Entrada[]; total: number; vistas: Record<string, number>; conexion: Conexion; preferencias: Preferencias };
export type Fuente = { clave: string; be: ChatBackend; vistaChat: string; bajas: Array<() => void>; lista: boolean };
