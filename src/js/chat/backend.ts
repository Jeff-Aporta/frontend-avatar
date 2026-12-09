/**
 * backend.ts — interfaz `ChatBackend` (HW-CHAT-01): lo único con lo que habla el shell `<av-chat>`. Dos
 * implementaciones: `backend-demo.ts` (memoria + BroadcastChannel, sin API) y `backend-avatar.ts` (API DER + sala).
 *
 * Contrato de tiempo real: `suscribir` entrega `EventoChat` (los mismos que aplica el reductor) ya filtrados por lo
 * que el usuario puede ver (W-CHAT-45), y aparte las señales de llamada (`alSenal`).
 */
import type {
  Adjunto, Aviso, Borrador, Chat, EventoChat, InfoLectura, MensajeChat, ModoEscritura, Preferencias, RegistroLlamada, ResultadoBusqueda, SenalLlamada, TemaChat,
  UsuarioChat,
} from './schemas.js';
import type { AccionMiembros, OpcionesSubida, DatosGrupo, FuenteAvisos, ChatBackend } from './schemas.js';

/** Acciones sobre los integrantes de un grupo (W-CHAT-35). */
/** Avisos persistentes de la persona (los pinta el centro de notificaciones). */
/** STUN público de Cloudflare (HS-CHAT-09). */
export const STUN_CLOUDFLARE: RTCIceServer = { urls: 'stun:stun.cloudflare.com:3478' };
