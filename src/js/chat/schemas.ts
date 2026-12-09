/**
 * tipos.ts — contrato del chat (sin DOM): usuarios, chats, mensajes, adjuntos, eventos del reductor, señales de llamada
 * y resultados de búsqueda. Todo con Zod: lo que llega de fuera (API, sala, BroadcastChannel, localStorage) se parsea
 * con `safeParse`; los tipos salen de `z.infer`.
 *
 * Identidad de un mensaje: `clave` (la `clave_cliente` que genera el front al redactar: estable desde el envío optimista
 * hasta la confirmación) y `id` (el que asigna el backend). Toda referencia a un mensaje (`ref`) admite cualquiera de
 * las dos (`coincide`).
 */
import { z } from '../base/zod.js';

import { Sala } from './sala.js';
import { MensajeApi } from './backend-avatar.js';
import { TEXTOS_ES } from './textos.js';

export const TipoChatSchema = z.enum(['directo', 'grupo', 'publico', 'privado']);

/** Tema del chat: predefinido por `id` o `propio` con sus colores. */
export const TemaChatSchema = z.object({ id: z.string(), color1: z.string().optional(), color2: z.string().optional(), angulo: z.number().optional(), fondo: z.string().optional() });
export type TemaChat = z.infer<typeof TemaChatSchema>;
export type TipoChat = z.infer<typeof TipoChatSchema>;

export const TipoMensajeSchema = z.enum(['texto', 'sistema', 'archivo', 'imagen', 'video', 'audio', 'llamada']);
export type TipoMensaje = z.infer<typeof TipoMensajeSchema>;

export const RolSchema = z.enum(['admin', 'miembro']);
export type Rol = z.infer<typeof RolSchema>;

export const ConexionSchema = z.enum(['conectado', 'conectando', 'desconectado']);
export type Conexion = z.infer<typeof ConexionSchema>;

/** Persona que puede chatear. `enLinea` mientras tiene un front abierto; si no, `ultimaVez` (ISO). */
export const UsuarioChatSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  foto: z.string().nullable().default(null),
  detalle: z.string().default(''),
  enLinea: z.boolean().default(false),
  ultimaVez: z.string().nullable().default(null),
});
export type UsuarioChat = z.infer<typeof UsuarioChatSchema>;

export const MiembroSchema = z.object({ id: z.string(), rol: RolSchema.default('miembro') });
export type Miembro = z.infer<typeof MiembroSchema>;

/** Marca de agua de entrega o lectura: `hasta` = ts del último mensaje alcanzado; `cuando` = cuándo ocurrió. */
export const MarcaSchema = z.object({ hasta: z.string().nullable().default(null), cuando: z.string().nullable().default(null) });
export type Marca = z.infer<typeof MarcaSchema>;

export const LecturaSchema = z.object({
  entregado: MarcaSchema.default({ hasta: null, cuando: null }),
  leido: MarcaSchema.default({ hasta: null, cuando: null }),
});
export type Lectura = z.infer<typeof LecturaSchema>;

/** Chat tal como lo ve el usuario de la sesión (preferencias propias incluidas); `ultimo` se agrega más abajo. */
const ChatBaseSchema = z.object({
  id: z.string(),
  tipo: TipoChatSchema,
  nombre: z.string().default(''),
  descripcion: z.string().default(''),
  foto: z.string().nullable().default(null),
  tema: TemaChatSchema.nullable().default(null),
  miembros: z.array(MiembroSchema).default([]),
  fijado: z.boolean().default(false),
  silenciado: z.boolean().default(false),
  archivado: z.boolean().default(false),
  marcadoNoLeido: z.boolean().default(false),
  noLeidos: z.number().int().default(0),
  mensajeFijado: z.string().nullable().default(null),
  actividad: z.string().default(''),
  creado: z.string().default(''),
  lecturas: z.record(z.string(), LecturaSchema).default({}),
});

/** Archivo subido (imagen, video, audio o documento). `onda`: alturas 0..1 de la nota de voz. */
export const AdjuntoSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  mime: z.string(),
  bytes: z.number(),
  url: z.string().default(''),
  ancho: z.number().nullable().default(null),
  alto: z.number().nullable().default(null),
  duracion: z.number().nullable().default(null),
  onda: z.array(z.number()).default([]),
});
export type Adjunto = z.infer<typeof AdjuntoSchema>;

export const ReaccionSchema = z.object({ usuario: z.string(), emoji: z.string() });
export type Reaccion = z.infer<typeof ReaccionSchema>;

export const EstadoEnvioSchema = z.enum(['pendiente', 'enviado', 'fallido']);
export type EstadoEnvio = z.infer<typeof EstadoEnvioSchema>;

export const MensajeChatSchema = z.object({
  clave: z.string(),
  id: z.string().nullable().default(null),
  chat: z.string(),
  autor: z.string(),
  tipo: TipoMensajeSchema.default('texto'),
  texto: z.string().default(''),
  ts: z.string(),
  editado: z.string().nullable().default(null),
  eliminado: z.boolean().default(false),
  reenviado: z.boolean().default(false),
  respuestaA: z.string().nullable().default(null),
  adjunto: AdjuntoSchema.nullable().default(null),
  reacciones: z.array(ReaccionSchema).default([]),
  estado: EstadoEnvioSchema.default('enviado'),
  progreso: z.number().nullable().default(null),
  destacado: z.boolean().default(false),
  oculto: z.boolean().default(false),
  meta: z.record(z.string(), z.unknown()).default({}),
});
export type MensajeChat = z.infer<typeof MensajeChatSchema>;

/** Chat con su último mensaje visible (para la lista, aunque su historial no esté cargado). */
export const ChatSchema = ChatBaseSchema.extend({ ultimo: MensajeChatSchema.nullable().default(null) });
export type Chat = z.infer<typeof ChatSchema>;

export const ModoEscrituraSchema = z.enum(['texto', 'audio']);
export type ModoEscritura = z.infer<typeof ModoEscrituraSchema>;

export const PreferenciasSchema = z.object({
  fijado: z.boolean().optional(),
  silenciado: z.boolean().optional(),
  archivado: z.boolean().optional(),
  marcadoNoLeido: z.boolean().optional(),
});
export type Preferencias = z.infer<typeof PreferenciasSchema>;

/** Estado único del chat (lo produce el reductor de `estado.ts`). */
export const EstadoChatSchema = z.object({
  yo: z.string(),
  usuarios: z.record(z.string(), UsuarioChatSchema),
  chats: z.record(z.string(), ChatSchema),
  mensajes: z.record(z.string(), z.array(MensajeChatSchema)),
  hayMas: z.record(z.string(), z.boolean()),
  escribiendo: z.record(z.string(), z.record(z.string(), z.object({ modo: ModoEscrituraSchema, hasta: z.number() }))),
  conexion: ConexionSchema,
  activo: z.string().nullable(),
});
export type EstadoChat = z.infer<typeof EstadoChatSchema>;

const ChatParcialSchema = ChatSchema.partial().extend({ id: z.string() });

/** Eventos que aplica el reductor: los producen por igual las respuestas del backend, la sala y el propio front. */
export const EventoChatSchema = z.discriminatedUnion('tipo', [
  z.object({ tipo: z.literal('inicio'), yo: z.string(), usuarios: z.array(UsuarioChatSchema), chats: z.array(ChatSchema), reinicio: z.boolean().optional() }),
  z.object({ tipo: z.literal('usuarios'), usuarios: z.array(UsuarioChatSchema) }),
  z.object({ tipo: z.literal('chat'), chat: ChatParcialSchema }),
  z.object({ tipo: z.literal('chat.quitado'), chat: z.string() }),
  z.object({ tipo: z.literal('historial'), chat: z.string(), mensajes: z.array(MensajeChatSchema), hayMas: z.boolean() }),
  z.object({ tipo: z.literal('mensaje'), mensaje: MensajeChatSchema }),
  z.object({ tipo: z.literal('mensaje.confirmado'), chat: z.string(), clave: z.string(), id: z.string(), ts: z.string().optional() }),
  z.object({ tipo: z.literal('mensaje.fallido'), chat: z.string(), clave: z.string() }),
  z.object({ tipo: z.literal('mensaje.progreso'), chat: z.string(), clave: z.string(), progreso: z.number().nullable() }),
  z.object({ tipo: z.literal('mensaje.quitado'), chat: z.string(), clave: z.string() }),
  z.object({ tipo: z.literal('mensaje.editado'), chat: z.string(), ref: z.string(), texto: z.string(), editado: z.string() }),
  z.object({ tipo: z.literal('mensaje.eliminado'), chat: z.string(), ref: z.string(), paraTodos: z.boolean() }),
  z.object({ tipo: z.literal('reaccion'), chat: z.string(), ref: z.string(), usuario: z.string(), emoji: z.string().nullable() }),
  z.object({ tipo: z.literal('reacciones'), chat: z.string(), ref: z.string(), reacciones: z.array(ReaccionSchema) }),
  z.object({ tipo: z.literal('destacado'), chat: z.string(), ref: z.string(), valor: z.boolean() }),
  z.object({ tipo: z.literal('fijado'), chat: z.string(), ref: z.string().nullable() }),
  z.object({ tipo: z.literal('leido'), chat: z.string(), usuario: z.string(), hasta: z.string(), cuando: z.string() }),
  z.object({ tipo: z.literal('entregado'), chat: z.string(), usuario: z.string(), hasta: z.string(), cuando: z.string() }),
  z.object({ tipo: z.literal('escribiendo'), chat: z.string(), usuario: z.string(), modo: ModoEscrituraSchema.nullable(), ahora: z.number() }),
  z.object({ tipo: z.literal('presencia'), usuario: z.string(), enLinea: z.boolean(), ultimaVez: z.string().nullable() }),
  z.object({ tipo: z.literal('conexion'), estado: ConexionSchema }),
  z.object({ tipo: z.literal('activo'), chat: z.string().nullable() }),
]);
export type EventoChat = z.infer<typeof EventoChatSchema>;

/** Aviso persistente para una persona (mención, reacción, llamada, tarea, correo, solicitud). `referencia`: a qué se refiere. */
export const AvisoSchema = z.object({
  id: z.string(),
  tipo: z.string(),
  titulo: z.string(),
  cuerpo: z.string().default(''),
  ts: z.string(),
  leida: z.boolean().default(false),
  referencia: z.record(z.string(), z.unknown()).default({}),
});
export type Aviso = z.infer<typeof AvisoSchema>;

/** Señales de llamada (WebRTC en malla): viajan por la sala; `front` identifica la pestaña emisora. */
export const SenalLlamadaSchema = z.object({
  tipo: z.enum(['llamada.invitar', 'llamada.unirse', 'llamada.oferta', 'llamada.respuesta', 'llamada.ice', 'llamada.colgar', 'llamada.rechazar']),
  llamada: z.string(),
  chat: z.string(),
  de: z.string(),
  front: z.string(),
  paraFront: z.string().nullable().default(null),
  medio: z.enum(['voz', 'video']).default('voz'),
  descripcion: z.object({ type: z.string(), sdp: z.string().optional() }).nullable().default(null),
  candidato: z.record(z.string(), z.unknown()).nullable().default(null),
});
export type SenalLlamada = z.infer<typeof SenalLlamadaSchema>;


export const ResultadoBusquedaSchema = z.object({
  chat: z.string(),
  ref: z.string(),
  autor: z.string(),
  ts: z.string(),
  texto: z.string(),
  puntaje: z.number().default(1),
});
export type ResultadoBusqueda = z.infer<typeof ResultadoBusquedaSchema>;

/** Fila de «Info del mensaje»: cuándo le llegó y cuándo lo leyó cada integrante. */
export const InfoLecturaSchema = z.object({ usuario: z.string(), entregado: z.string().nullable(), leido: z.string().nullable() });
export type InfoLectura = z.infer<typeof InfoLecturaSchema>;

/** Borrador que el front entrega al backend al enviar. */
export const BorradorSchema = z.object({
  clave: z.string(),
  chat: z.string(),
  tipo: TipoMensajeSchema.default('texto'),
  texto: z.string().default(''),
  respuestaA: z.string().nullable().default(null),
  adjunto: AdjuntoSchema.nullable().default(null),
  reenviado: z.boolean().default(false),
  meta: z.record(z.string(), z.unknown()).default({}),
});
export type Borrador = z.infer<typeof BorradorSchema>;

/** Registro de una llamada terminada (deja su mensaje en el chat). */
export const RegistroLlamadaSchema = z.object({
  chat: z.string(),
  medio: z.enum(['voz', 'video']),
  iniciador: z.string(),
  inicio: z.string(),
  fin: z.string(),
  duracion: z.number(),
  perdida: z.boolean(),
  participantes: z.array(z.string()),
  /** Id del registro abierto al empezar (si el backend lo lleva). */
  illamada: z.string().nullable().default(null),
});
export type RegistroLlamada = z.infer<typeof RegistroLlamadaSchema>;

/** ¿El mensaje es el referido? (`ref` = su clave o su id). */
export const coincide = (m: { clave: string; id: string | null }, ref: string | null | undefined): boolean => !!ref && (m.clave === ref || m.id === ref);

/** Clave de cliente única (idempotencia del envío). */
export function nuevaClave(prefijo = 'c'): string {
  const aleatorio = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID().replace(/-/g, '').slice(0, 16) : Math.random().toString(36).slice(2, 14);
  return `${prefijo}${Date.now().toString(36)}${aleatorio}`;
}

export const PrefsSchema = z.object({ fijado: z.boolean().default(false), silenciado: z.boolean().default(false), archivado: z.boolean().default(false), marcadoNoLeido: z.boolean().default(false) });
export const ChatDemoSchema = ChatSchema.omit({ fijado: true, silenciado: true, archivado: true, marcadoNoLeido: true, noLeidos: true, ultimo: true });
export const MensajeDemoSchema = MensajeChatSchema.omit({ destacado: true, oculto: true, progreso: true });
export const AvisoDemoSchema = AvisoSchema.extend({ para: z.string() });
export const AlmacenSchema = z.object({
  version: z.literal(4),
  /** Fecha de la semilla (la fija la sala) y última operación de la sala aplicada. */
  origen: z.number(),
  seq: z.number(),
  avisos: z.array(AvisoDemoSchema),
  usuarios: z.array(UsuarioChatSchema),
  chats: z.array(ChatDemoSchema),
  mensajes: z.array(MensajeDemoSchema),
  prefs: z.record(z.string(), z.record(z.string(), PrefsSchema)),
  destacados: z.record(z.string(), z.array(z.string())),
  ocultos: z.record(z.string(), z.array(z.string())),
  secuencia: z.number(),
});
export const PendienteSchema = BorradorSchema.extend({ ts: z.string(), autor: z.string(), intentos: z.number().default(0) });

// ---- de backend-avatar.ts -------------------------------------------
export type MensajeApiT = z.infer<typeof MensajeApi>;
export type Op = (...args: unknown[]) => Promise<unknown>;
export type Plugin = Record<string, unknown>;
export type OpcionesAvatar = { iempresa: number; plugin?: Plugin; crearSocket?: ConstructorParameters<typeof Sala>[0]['crearSocket'] };

// ---- de backend-demo.ts ---------------------------------------------
export type ChatDemo = z.infer<typeof ChatDemoSchema>;
export type MensajeDemo = z.infer<typeof MensajeDemoSchema>;
export type AvisoDemo = z.infer<typeof AvisoDemoSchema>;
export type Almacen = z.infer<typeof AlmacenSchema>;
export type OpBackendDemo =
  | { op: 'mensaje'; m: MensajeDemo; blob?: Blob | null }
  | { op: 'editar'; chat: string; ref: string; texto: string; editado: string }
  | { op: 'eliminar'; chat: string; ref: string; paraTodos: boolean; usuario: string }
  | { op: 'reaccion'; chat: string; ref: string; usuario: string; emoji: string | null }
  | { op: 'destacar'; chat: string; ref: string; usuario: string; valor: boolean }
  | { op: 'fijar'; chat: string; ref: string | null }
  | { op: 'lectura'; campo: 'leido' | 'entregado'; chat: string; usuario: string; hasta: string; cuando: string }
  | { op: 'chat'; chat: ChatDemo }
  | { op: 'prefs'; usuario: string; chat: string; p: Preferencias }
  | { op: 'escribiendo'; chat: string; usuario: string; modo: ModoEscritura | null }
  | { op: 'presencia'; usuario: string; front: string; enLinea: boolean; ts: string; fijo?: boolean }
  | { op: 'notif'; n: AvisoDemo }
  | { op: 'notif.leer'; usuario: string; ids: string[] | null }
  | { op: 'hola'; front: string }
  | { op: 'senal'; s: SenalLlamada }
  | { op: 'reiniciar' };
export type Canal = { postMessage(d: unknown): void; close(): void; onmessage: ((ev: { data: unknown }) => void) | null };
export type OpcionesDemo = {
  yo: string;
  /** Nombre del BroadcastChannel (pruebas: uno por caso). */
  canal?: string;
  almacen?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> | null;
  crearCanal?: (nombre: string) => Canal | null;
  /** Bot y presencia periódica (en pruebas se apagan). */
  vivo?: boolean;
  /** Raíz `ws(s)://` del API para usar la sala pública; sin ella, solo el mismo navegador. */
  sala?: string;
  /** Socket propio (pruebas). */
  crearSocket?: ConstructorParameters<typeof Sala>[0]['crearSocket'];
  ahora?: () => number;
};
export type BackendDemo = ChatBackend & { reiniciar(): void; personas(): UsuarioChat[]; enLinea(): string[]; simular(tipo: 'tarea' | 'correo' | 'solicitud', para: string): void };

// ---- de backend.ts --------------------------------------------------
export type AccionMiembros = 'agregar' | 'quitar' | 'admin' | 'miembro' | 'salir';
export type OpcionesSubida = { progreso?: (fraccion: number) => void; senal?: AbortSignal };
export type DatosGrupo = { nombre: string; descripcion?: string; miembros: string[]; foto?: string | null };
export interface FuenteAvisos {
  listar(): Promise<Aviso[]>;
  /** Marca leídos (`null` = todos). */
  leer(ids: string[] | null): Promise<void>;
  /** Aviso nuevo en tiempo real. */
  alAviso(fn: (a: Aviso) => void): () => void;
  /** Otra pestaña o dispositivo marcó leídos. */
  alLeidas(fn: (ids: string[] | null) => void): () => void;
}
export interface ChatBackend {
  /** Usuario de la sesión. */
  readonly yo: string;
  /** Identificador de este front (pestaña): separa las señales de llamada entre fronts del mismo usuario. */
  readonly front: string;
  /** Carga inicial: personas visibles y chats del usuario. */
  iniciar(): Promise<{ usuarios: UsuarioChat[]; chats: Chat[] }>;
  /** Tiempo real: eventos del reductor. Devuelve la función para dejar de escuchar. */
  suscribir(fn: (e: EventoChat) => void): () => void;
  /** Señales de llamada que llegan por la sala. */
  alSenal(fn: (s: SenalLlamada) => void): () => void;
  /** Mensajes anteriores a `antes` (ISO), del más viejo al más nuevo. */
  historial(chat: string, antes?: string | null, limite?: number): Promise<{ mensajes: MensajeChat[]; hayMas: boolean }>;
  /** Publica un mensaje (idempotente por `clave`). Devuelve el id y el ts del servidor. */
  enviar(b: Borrador): Promise<{ id: string; ts: string }>;
  /** Sube un archivo (al R2 por el API en producción) y devuelve el adjunto listo para enviar. */
  subir(archivo: Blob & { name?: string }, o?: OpcionesSubida): Promise<Adjunto>;
  editar(chat: string, ref: string, texto: string): Promise<void>;
  eliminar(chat: string, ref: string, paraTodos: boolean): Promise<void>;
  reaccionar(chat: string, ref: string, emoji: string | null): Promise<void>;
  destacar(chat: string, ref: string, valor: boolean): Promise<void>;
  fijar(chat: string, ref: string | null): Promise<void>;
  info(chat: string, ref: string): Promise<InfoLectura[]>;
  leido(chat: string, hasta: string): Promise<void>;
  entregado(chat: string, hasta: string): Promise<void>;
  escribiendo(chat: string, modo: ModoEscritura | null): void;
  preferencias(chat: string, p: Preferencias): Promise<void>;
  directo(usuario: string): Promise<Chat>;
  grupo(d: DatosGrupo): Promise<Chat>;
  editarGrupo(chat: string, d: { nombre?: string; descripcion?: string; foto?: string | null }): Promise<void>;
  /** Cambia el tema del chat para todos sus integrantes (`null` vuelve al de la app). */
  tema(chat: string, tema: TemaChat | null): Promise<void>;
  miembros(chat: string, accion: AccionMiembros, usuarios: string[]): Promise<void>;
  buscar(q: string, chat?: string | null): Promise<ResultadoBusqueda[]>;
  /** Envía una señal de llamada por la sala. */
  senal(s: SenalLlamada): void;
  /** Servidores ICE (STUN de Cloudflare + TURN si el backend lo da). */
  iceServers(): Promise<RTCIceServer[]>;
  /** Abre el registro de una llamada al empezar (opcional): devuelve su id para cerrarlo en `registrarLlamada`. */
  iniciarLlamada?(chat: string, medio: 'voz' | 'video'): Promise<string | null>;
  /** Deja el mensaje de la llamada en el chat (W-CHAT-38). */
  registrarLlamada(r: RegistroLlamada): Promise<void>;
  /** Avisos persistentes (mención, tarea, correo…), si el backend los lleva. */
  readonly avisos?: FuenteAvisos;
  /** ¿Está reponiendo lo que faltó? (lo que llega así no se avisa uno por uno). */
  reproduciendo?(): boolean;
  /** Cierra la sala y libera recursos. */
  cerrar(): void;
}

// ---- de cola.ts -----------------------------------------------------
export type Pendiente = z.infer<typeof PendienteSchema>;
export type AlmacenCola = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export type Cola = {
  leer(): Pendiente[];
  poner(p: Borrador & { ts: string; autor: string; intentos?: number }): void;
  quitar(clave: string): void;
  intento(clave: string): void;
  vaciar(): void;
};

// ---- de emojis.ts ---------------------------------------------------
export type Emoji = { e: string; k: string };
export type CategoriaEmoji = { id: string; nombre: string; icono: string };
export type CatalogoEmojis = Record<string, Emoji[]>;

// ---- de estado.ts ---------------------------------------------------
export type FiltroChats = 'todos' | 'noleidos' | 'grupos' | 'directos';

// ---- de formato.ts --------------------------------------------------
/** `Intl.Segmenter` (grafemas): no esta en la lib de TypeScript; este es su contrato. */
export type Segmenter = new (locales?: string, opciones?: { granularity: 'grapheme' | 'word' | 'sentence' }) => {
  segment(texto: string): Iterable<{ segment: string }>;
};
export type ItemConversacion =
  | { clave: string; tipo: 'dia'; rotulo: string }
  | { clave: 'noleidos'; tipo: 'noleidos'; n: number }
  | { clave: string; tipo: 'mensaje'; mensaje: MensajeChat; primero: boolean; ultimo: boolean };
export type MarcaEnvio = 'pendiente' | 'fallido' | 'enviado' | 'entregado' | 'leido';

// ---- de llamadas.ts -------------------------------------------------
export type FaseLlamada = 'entrante' | 'saliente' | 'activa' | 'terminada';
export type Medio = 'voz' | 'video';
export type ParticipanteLlamada = { front: string; usuario: string; video: boolean; silenciado: boolean; hablando: boolean; conectado: boolean };
export type EstadoLlamada = {
  id: string;
  chat: string;
  medio: Medio;
  fase: FaseLlamada;
  iniciador: string;
  /** Quién invita (para la llamada entrante). */
  de: string;
  participantes: ParticipanteLlamada[];
  inicio: number | null;
  local: { mic: boolean; cam: boolean; pantalla: boolean; hablando: boolean };
  aviso: string;
  simulado: boolean;
};
export type Par = { pc: RTCPeerConnection; cortes: boolean; haciendoOferta: boolean; ignorarOferta: boolean; flujo: MediaStream; usuario: string };
export type OpcionesLlamadas = {
  yo: string;
  front: string;
  enviar: (s: SenalLlamada) => void;
  iceServers: () => Promise<RTCIceServer[]>;
  alCambio: (e: EstadoLlamada | null) => void;
  registrar?: (r: RegistroLlamada) => void;
  /** Abre el registro al empezar (quien llama); el id vuelve en `registrar`. */
  iniciar?: (chat: string, medio: Medio) => Promise<string | null>;
  /** Medio sintético si no hay dispositivos (demo). */
  simular?: boolean;
  textos?: { sinMicrofono: string; sinCamara: string; medioSimulado: string; maxLlamada: (n: number) => string };
  esperaMs?: number;
};

// ---- de sala.ts ----------------------------------------------------
/** El socket del API: el contrato minimo que usa la sala. */
export type SocketLike = {
  readyState: number;
  send(data: string): void;
  close(code?: number, reason?: string): void;
  onopen: ((ev: unknown) => void) | null;
  onclose: ((ev: unknown) => void) | null;
  onerror: ((ev: unknown) => void) | null;
  onmessage: ((ev: { data: unknown }) => void) | null;
};
export type OpcionesSala = {
  url: () => Promise<string>;
  alMensaje: (datos: unknown) => void;
  alEstado?: (estado: Conexion, intento: number) => void;
  /** Al reconectar tras una caída (para pedir lo que faltó). */
  alReconectar?: () => void;
  crearSocket?: (url: string) => SocketLike;
  retardoBase?: number;
  retardoMax?: number;
  latidoMs?: number;
  azar?: () => number;
};

// ---- de temas.ts ----------------------------------------------------
export type TemaPredefinido = { id: string; nombre: string; color1: string; color2: string; angulo: number };

// ---- de textos.ts ---------------------------------------------------
export type Textos = typeof TEXTOS_ES;
