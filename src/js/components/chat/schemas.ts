/**
 * schemas.ts — los tipos de `src/js/components/chat` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { cargarCatalogoEmojis, CATEGORIAS_EMOJI, ordenarEmojis, ordenarEmojisPorSentido, ordenarEmojisTolerante, recientes, usarEmoji } from '../../chat/emojis.js';
import type { AvChatListaProps, ItemChat } from '../../consts/schemas/chat/schemas.js';
import { agrupar, marcaDe, puedeEditar, puedeEliminarParaTodos, REACCIONES_RAPIDAS, resumenMensaje } from '../../chat/formato.js';
import { coincide, type MensajeChat } from '../../chat/schemas.js';
import { crearCola } from '../../chat/cola.js';
import { escribiendoEn, esAdmin, estadoInicial, filtrarChats, infoLectura, mensajePorRef, nombreChat, otroDe, primerNoLeido, reducir, ultimoDe } from '../../chat/estado.js';
import { crearTono, GestorLlamadas } from '../../chat/llamadas.js';
import { type Adjunto, type Borrador, type Chat, type EstadoChat, type EventoChat, type InfoLectura, nuevaClave, type Preferencias, type ResultadoBusqueda } from '../../chat/schemas.js';
import type { Cola, Emoji, EstadoLlamada, FiltroChats, ItemConversacion } from '../../chat/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-chat-adjunto.ts ------------------------------------------

// ---- de av-chat-audio.ts --------------------------------------------

// ---- de av-chat-burbuja.ts ------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };

// ---- de av-chat-busqueda.ts -----------------------------------------
export type Campo = HTMLElement & { value: string; focus(): void };

// ---- de av-chat-cabecera.ts -----------------------------------------

// ---- de av-chat-compositor.ts ---------------------------------------
export type Area = HTMLElement & { value: string; focus(): void };
export type ConPropsChatCompositor = HTMLElement & { props: Record<string, unknown> };
export type Pendiente = { id: string; archivo: File; url: string; error: string };
export type Host = HTMLElement & { agregar?: (files: File[]) => void; enfocar?: () => void };

// ---- de av-chat-emojis.ts -------------------------------------------
export type CampoChatEmojis = HTMLElement & { value: string; focus(): void };
export type Signo = { e: string; k: string };
export type PendienteChatEmojis = { grupo: HTMLElement; signos: Signo[] };
export type HostChatEmojis = HTMLElement & { enfocar?: () => void };

// ---- de av-chat-grupo-form.ts ---------------------------------------
export type Dialogo = HTMLElement & { open: boolean };
export type CampoChatGrupoForm = HTMLElement & { value: string; focus(): void };

// ---- de av-chat-info.ts ---------------------------------------------
export type HostChatInfo = HTMLElement & { __tab?: string };

// ---- de av-chat-item.ts ---------------------------------------------

// ---- de av-chat-lista.ts --------------------------------------------
export type Item = HTMLElement & { props: { chat?: ItemChat; activo?: boolean } };
export type CampoChatLista = HTMLElement & { value: string };

// ---- de av-chat-llamada.ts ------------------------------------------
export type HostChatLlamada = HTMLElement & { flujos?: Map<string, MediaStream>; local?: MediaStream | null; pantallaLocal?: MediaStream | null; __reloj?: ReturnType<typeof setInterval> };

// ---- de av-chat-mensajes.ts -----------------------------------------
export type ConPropsChatMensajes = HTMLElement & { props: Record<string, unknown> };
export type Desplegable = HTMLElement & { show(): void; hide(): void; open: boolean };

// ---- de av-chat-nuevo.ts --------------------------------------------
export type DialogoChatNuevo = HTMLElement & { open: boolean };
export type CampoChatNuevo = HTMLElement & { value: string; focus(): void };

// ---- de av-chat-reacciones.ts ---------------------------------------

// ---- de av-chat-reenviar.ts -----------------------------------------
export type DialogoChatReenviar = HTMLElement & { open: boolean };
export type CampoChatReenviar = HTMLElement & { value: string; focus(): void };

// ---- de av-chat-tema.ts ---------------------------------------------
export type CampoChatTema = HTMLElement & { value: string };

// ---- de av-chat-visor.ts --------------------------------------------
export type Caja = HTMLElement & { show(): void; hide(): void; recenter?(): void };

// ---- de av-chat.ts --------------------------------------------------
export type ConPropsChat = HTMLElement & { props: Record<string, unknown> };
export type DialogoChat = HTMLElement & { open: boolean };
export type Compositor = ConPropsChat & { agregar?: (f: File[]) => void; enfocar?: () => void };
export type Llamada = ConPropsChat & { flujos?: Map<string, MediaStream>; local?: MediaStream | null; pantallaLocal?: MediaStream | null };
export type Ui = {
  filtro: FiltroChats;
  q: string;
  archivados: boolean;
  panel: 'info' | 'busqueda' | null;
  infoMensaje: string | null;
  infoFilas: InfoLectura[];
  dialogo: 'nuevo' | 'grupo' | 'reenviar' | 'reaccion' | null;
  grupoModo: 'crear' | 'editar' | 'agregar';
  reenviarRef: string | null;
  reaccionRef: string | null;
  respuesta: string | null;
  edicion: string | null;
  visor: { refs: string[]; indice: number } | null;
  noLeido: { chat: string; clave: string | null } | null;
  resultados: ResultadoBusqueda[];
  buscando: boolean;
  buscado: string;
  cargandoAnteriores: boolean;
  resaltar: string | null;
  estrecho: boolean;
  listaOculta: boolean;
  cargando: boolean;
  guardando: boolean;
};

// ---- de marcas.ts ---------------------------------------------------
