// @contexto INDICE.md · src/js/consts/README.md
/**
 * schemas.ts — los tipos y los schemas de `src/js/consts` y de los dominios de la app.
 *
 * Un solo fichero: aquí viven los tipos y los schemas de los módulos de al lado.
 * Regla: los tipos salen de `z.infer<>`; lo que llega de fuera se PARSEA con su schema (`safeParse`), nunca se castea con `as`.
 */

import { z } from '../base/zod.js';
import { MODOS_CHAT, PESTANA_ADMIN_INICIAL, PESTANAS_ADMIN, PESTANAS_ORGANIZACION, ROL_EMPRESA_INICIAL, ROLES_EMPRESA, TIPO_AJUSTE, TIPOS_MOVIMIENTO, TIPOS_PEDIDO } from './valores.js';
import { AdjuntoSchema, ChatSchema, ConexionSchema, MensajeChatSchema, TemaChatSchema, TipoChatSchema } from '../chat/schemas.js';
import type { Cliente as ClienteArchivosServido, ConfigCliente } from '@avatar/archivos';
import type { Cliente as ClienteDominioServido } from '@avatar/dominio';
import type { Cliente as ClienteErroresServido } from '@avatar/errores';
import type { Cliente as ClienteIdentityServido } from '@avatar/identity';
import type { Cliente as ClientePermisosServido } from '@avatar/permissions';

export { TIPOS_MOVIMIENTO } from './valores.js';
export { TIPOS_PEDIDO } from './valores.js';
export { ROLES_EMPRESA } from './valores.js';
export { ROLES_EQUIPO } from './valores.js';

// ---- de schemas.ts (consts) -------------------------------------------------
// ---- de collages.ts -------------------------------------------------
export type Retazo = { id: string; x: number; y: number; ancho: number; alto: number; anchos: number[] };
export type Collage = { proporcion: number; recorte: [number, number, number, number]; piezas: Retazo[] };

// ---- de comandos.ts -------------------------------------------------
export type Modulo = { id: string; title: string; group: string; icon: string; keywords: string[]; hint: string };
export type Comando = { id: string; title: string; group: string; icon: string; hint: string; keywords: string[]; vista?: string; intencion?: string; global?: 'tema' | 'salir' | 'paleta' };

// ---- de config.ts ---------------------------------------------------

// ---- de estados.ts --------------------------------------------------

// ---- de paginas.ts --------------------------------------------------
export type Parte = { id: string; titulo: string; descripcion: string };
export type Pagina = { vista: string; ruta: string; shell: string; titulo: string; descripcion: string; privada: boolean; indexable: boolean; escena?: string; partes?: Parte[]; registros?: boolean; jsonLd?: Record<string, unknown>; layout?: 'normal' | 'completo' };
export type Metas = { ruta: string; titulo: string; descripcion: string; indexable: boolean; jsonLd: Record<string, unknown> | null };
export type EnlacePie = { titulo: string; vista?: string; id?: string; ruta?: string };
export type ColumnaPie = { titulo: string; enlaces: EnlacePie[] };

// ---- de valores.ts --------------------------------------------------

// ---- de api.schemas.ts ---------------------------------------------
/**
 * schemas.ts — forma de lo que llega del API fuera de los POJOs de DER (paths que devuelven JSON).
 * Los POJOs (empresas, tareas, mensajes…) ya los valida el `ClientController` de DER; aquí solo los JSON de los flujos.
 * Todo lo externo se PARSEA con `safeParse`, nunca se castea con `as`.
 */

/** `GET empresas/yo`: el usuario de la sesión, sus empresas y notificaciones sin leer. */
export const YoSchema = z.object({
  iusuario: z.string(),
  nombre: z.string().nullable(),
  email: z.string().nullable(),
  empresas: z.array(z.object({ iempresa: z.number(), nombre: z.string(), rol: z.string() })),
  sin_leer: z.number(),
});
export type Yo = z.infer<typeof YoSchema>;

/** `GET permisos`: perfil de permisos (rol efectivo y vector de acciones). */
export const PerfilSchema = z.object({
  usuario: z.string().nullable(),
  irol: z.string(),
  igrupo: z.string(),
  roles: z.array(z.string()),
  perms: z.record(z.string(), z.unknown()),
});
export type Perfil = z.infer<typeof PerfilSchema>;

/** `GET empresa/{iempresa}/resumen`: KPIs del dashboard. */
export const ResumenSchema = z.object({
  iempresa: z.number(),
  nombre: z.string(),
  miembros: z.number(),
  equipos: z.number(),
  canales: z.number(),
  proyectos: z.number(),
  tareas: z.object({ total: z.number(), abiertas: z.number(), en_progreso: z.number(), en_revision: z.number(), cerradas: z.number(), vencidas: z.number() }),
  clientes: z.object({ total: z.number(), por_etapa: z.record(z.string(), z.number()), valor_pipeline: z.number() }),
  mensajes_hoy: z.number(),
});
export type Resumen = z.infer<typeof ResumenSchema>;

/** `GET canales/mios`: canal visible con no leídos y último mensaje. */
export const CanalMioSchema = z.object({
  icanal: z.number(),
  iempresa: z.number(),
  iequipo: z.number().nullable(),
  nombre: z.string(),
  tipo: z.string(),
  descripcion: z.string().nullable(),
  sin_leer: z.number(),
  ultimo: z.object({ contenido: z.string(), iusuario: z.string(), creado: z.string() }).nullable(),
});
export type CanalMio = z.infer<typeof CanalMioSchema>;

/** Tarea tal como viaja dentro del tablero (JSON plano del POJO). */
export const TareaTableroSchema = z.object({
  itarea: z.number(),
  codigo: z.string().nullable().optional(),
  iproyecto: z.number(),
  icolumna: z.number(),
  titulo: z.string(),
  descripcion: z.string().nullable().optional(),
  prioridad: z.string(),
  estado: z.string(),
  asignado_a: z.string().nullable().optional(),
  creado_por: z.string().nullable().optional(),
  fvence: z.string().nullable().optional(),
  orden: z.number().nullable().optional(),
  etiquetas: z.unknown().optional(),
  asignado: z.object({ iusuario: z.string(), nombre: z.string().nullable().optional() }).nullable().optional(),
});
export type TareaTablero = z.infer<typeof TareaTableroSchema>;

/** `GET proyecto/{iproyecto}/tablero`: columnas con sus tareas. */
export const TableroSchema = z.object({
  iproyecto: z.number(),
  nombre: z.string(),
  columnas: z.array(z.object({ icolumna: z.number(), nombre: z.string(), orden: z.number(), color: z.string().nullable(), limite: z.number().nullable(), tareas: z.array(TareaTableroSchema) })),
});
export type Tablero = z.infer<typeof TableroSchema>;

/** `POST consultas/preguntar`: respuesta del asistente AVO. */
export const RespuestaAsistenteSchema = z.object({ iconsulta: z.number(), pregunta: z.string(), respuesta: z.string(), sugerencias: z.array(z.string()) });
export type RespuestaAsistente = z.infer<typeof RespuestaAsistenteSchema>;

/** Notificación (lista de `notificaciones/mias`). */
export const NotificacionSchema = z.object({
  inotificacion: z.number(),
  iusuario: z.string(),
  tipo: z.string(),
  titulo: z.string(),
  cuerpo: z.string().nullable().optional(),
  leida: z.boolean().nullable().optional(),
  referencia: z.unknown().optional(),
  creado: z.union([z.string(), z.date()]).nullable().optional(),
});
export type Notificacion = z.infer<typeof NotificacionSchema>;

/** Perfil de prueba público (`GET perfiles/lista`): el PIN va en claro a propósito hasta tener MVP. */
export const PerfilPruebaSchema = z.object({ iusuario: z.string(), nombre: z.string(), pin: z.string(), rol: z.string(), descripcion: z.string(), prueba: z.boolean().optional() });
export type PerfilPrueba = z.infer<typeof PerfilPruebaSchema>;

// ---- de acceso.schemas.ts ---------------------------------------------
/**
 * schemas.ts — props de la vista `acceso` (login).
 */

/** `<av-acceso>` (shell): estado del formulario. */
export const AvAccesoPropsSchema = z.object({ ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvAccesoProps = z.infer<typeof AvAccesoPropsSchema>;

/** Props de la vista, por tag. */
export const ACCESO_PROPS = {
  'av-acceso': AvAccesoPropsSchema,
} as const;

// ---- de admin.schemas.ts ---------------------------------------------
/**
 * schemas.ts — props de los componentes de la vista `admin` (`view/admin/components/`) y la forma de lo que
 * llega de los módulos de identidad y permisos que sirve el API (las personas, los roles, las acciones, el catálogo y las sesiones). Lo externo se
 * parsea con `safeParse`; el mapa `ADMIN_PROPS` (tag → schema) lo lee `props-registro.ts`.
 */

/** Usuario del plugin de identidad (POJO plano, sin hash). */
export const UsuarioSchema = z.object({ iusuario: z.string(), nombre: z.string().nullable().optional(), email: z.string().nullable().optional(), bactivo: z.boolean().nullable().optional(), creado: z.union([z.string(), z.date()]).nullable().optional() });
export type Usuario = z.infer<typeof UsuarioSchema>;

/** Rol del plugin de permisos. */
export const RolSchema = z.object({ irol: z.string(), igrupo: z.string(), nombre: z.string().nullable().optional(), bactivo: z.boolean().nullable().optional() });
export type Rol = z.infer<typeof RolSchema>;

/** Rol asignado a un usuario. */
export const RolUsuarioSchema = z.object({ iusuario: z.string(), irol: z.string(), bprincipal: z.boolean().nullable().optional(), finicial: z.union([z.string(), z.date()]).nullable().optional(), ffinal: z.union([z.string(), z.date()]).nullable().optional() });
export type RolUsuario = z.infer<typeof RolUsuarioSchema>;

/** Acción de un rol (valor JSON: true/false/objeto por verbo). */
export const AccionRolSchema = z.object({ irol: z.string(), iaccion: z.string(), valor: z.unknown().optional() });
export type AccionRol = z.infer<typeof AccionRolSchema>;

/** Entrada del catálogo de acciones (`GET /permisos?catalogo=1`). */
export const CatalogoEntradaSchema = z.object({ id: z.string(), routes: z.array(z.object({ id: z.string().optional(), method: z.string().optional(), path: z.string().optional() })).default([]) });
export type CatalogoEntrada = z.infer<typeof CatalogoEntradaSchema>;

/** Sesión vigente (`GET usuario/sessions`). */
export const SesionSchema = z.object({ jti: z.string().optional(), id: z.string().optional(), ip: z.string().nullable().optional(), dispositivo: z.string().nullable().optional(), so: z.string().nullable().optional(), navegador: z.string().nullable().optional(), ultimo_acceso: z.union([z.string(), z.date()]).nullable().optional(), emitido: z.union([z.string(), z.date()]).nullable().optional(), expira: z.union([z.string(), z.date()]).nullable().optional(), actual: z.boolean().nullable().optional() });
export type Sesion = z.infer<typeof SesionSchema>;

/** Datos del formulario de usuario. */
export const UsuarioFormSchema = z.object({ nuevo: z.boolean().default(true), iusuario: z.string().default(''), nombre: z.string().default(''), email: z.string().default(''), password: z.string().default(''), bactivo: z.boolean().default(true) });
export type UsuarioForm = z.infer<typeof UsuarioFormSchema>;

/** `<av-admin>` (shell): id de la ruta, pestaña y versión para recargar. */
export const AvAdminPropsSchema = z.object({ id: z.string().nullable().default(null), pestana: z.enum(PESTANAS_ADMIN).default(PESTANA_ADMIN_INICIAL), version: z.number().default(0) });
export type AvAdminProps = z.infer<typeof AvAdminPropsSchema>;

/** `<av-usuario-form>`: diálogo crear/editar usuario. Emite `av-usuario-guardar { datos }` y `av-usuario-cerrar`. */
export const AvUsuarioFormPropsSchema = z.object({ abierto: z.boolean().default(false), datos: UsuarioFormSchema.default({ nuevo: true, iusuario: '', nombre: '', email: '', password: '', bactivo: true }), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvUsuarioFormProps = z.infer<typeof AvUsuarioFormPropsSchema>;

/** `<av-usuarios>`: lista de usuarios con su rol principal. Emite `av-usuario-nuevo`, `av-usuario-editar`, `av-usuario-eliminar`, `av-usuario-rol`. */
export const AvUsuariosPropsSchema = z.object({ items: z.array(UsuarioSchema).default([]), roles: z.array(RolSchema).default([]), asignaciones: z.array(RolUsuarioSchema).default([]), cargando: z.boolean().default(false) });
export type AvUsuariosProps = z.infer<typeof AvUsuariosPropsSchema>;

/** `<av-roles>`: roles con sus acciones y catálogo. Emite `av-rol-crear`, `av-accion-poner`, `av-accion-quitar`. */
export const AvRolesPropsSchema = z.object({ roles: z.array(RolSchema).default([]), acciones: z.array(AccionRolSchema).default([]), catalogo: z.array(CatalogoEntradaSchema).default([]), cargando: z.boolean().default(false), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvRolesProps = z.infer<typeof AvRolesPropsSchema>;

/** Props de la vista, por tag. */
/** `<av-almacenamiento>`: límite por archivo y uso del almacenamiento; emite `av-almacenamiento-guardar { max_mb }`. */
export const AvAlmacenamientoPropsSchema = z.object({ maxMb: z.number().default(30), topeMb: z.number().default(95), archivos: z.number().nullable().default(null), bytes: z.number().nullable().default(null), ocupado: z.boolean().default(false) });
export type AvAlmacenamientoProps = z.infer<typeof AvAlmacenamientoPropsSchema>;

export const ADMIN_PROPS = {
  'av-almacenamiento': AvAlmacenamientoPropsSchema,
  'av-admin': AvAdminPropsSchema,
  'av-usuario-form': AvUsuarioFormPropsSchema,
  'av-usuarios': AvUsuariosPropsSchema,
  'av-roles': AvRolesPropsSchema,
} as const;

// ---- de asistente.schemas.ts ---------------------------------------------
/**
 * schemas.ts — props de los componentes de la vista `asistente` (`view/asistente/components/`): burbuja y
 * shell del chat con AVO. Un schema por tag y el mapa `ASISTENTE_PROPS` que lee `props-registro.ts`.
 */

/** Un turno del chat: quién habla, texto y hora. */
export const TurnoSchema = z.object({ id: z.string(), quien: z.enum(['yo', 'avo']), texto: z.string(), creado: z.string().nullable().default(null) });
export type Turno = z.infer<typeof TurnoSchema>;

/** Consulta guardada (el historial del asistente). */
export const ConsultaSchema = z.object({ iconsulta: z.number(), iusuario: z.string(), iempresa: z.number().nullable().optional(), pregunta: z.string(), respuesta: z.string().nullable().optional(), creado: z.union([z.string(), z.date()]).nullable().optional() });
export type Consulta = z.infer<typeof ConsultaSchema>;

/** `<av-avo-mensaje>`: una burbuja (usuario o AVO). */
export const AvAvoMensajePropsSchema = z.object({ turno: TurnoSchema.nullable().default(null), nombre: z.string().default('') });
export type AvAvoMensajeProps = z.infer<typeof AvAvoMensajePropsSchema>;

/** `<av-asistente>` (shell): id de la ruta, turnos, sugerencias y estado. */
export const AvAsistentePropsSchema = z.object({ id: z.string().nullable().default(null), version: z.number().default(0), turnos: z.array(TurnoSchema).default([]), sugerencias: z.array(z.string()).default([]), pensando: z.boolean().default(false), cargando: z.boolean().default(true), error: z.string().default('') });
export type AvAsistenteProps = z.infer<typeof AvAsistentePropsSchema>;

/** Props de la vista, por tag. */
export const ASISTENTE_PROPS = {
  'av-asistente': AvAsistentePropsSchema,
  'av-avo-mensaje': AvAvoMensajePropsSchema,
} as const;

// ---- de canales.schemas.ts ---------------------------------------------
/**
 * schemas.ts — props de los componentes de la vista de canales (`view/canales/components/`): el shell (que monta
 * el chat de `src/js/components/chat/`) y el diálogo de canal nuevo. Un schema por tag y el mapa `CANALES_PROPS` que lee
 * `props-registro.ts`. Lo externo se parsea con `safeParse`.
 */

/** Equipo (para el selector del formulario de canal). */
export const EquipoOpcionSchema = z.object({ iequipo: z.number(), nombre: z.string() });
export type EquipoOpcion = z.infer<typeof EquipoOpcionSchema>;

/** `<av-canales>` (shell): id del chat de la ruta, diálogo de canal nuevo y aviso (p. ej. «usando el demo local»). */
export const AvCanalesPropsSchema = z.object({ id: z.string().nullable().default(null), formulario: z.boolean().default(false), aviso: z.string().default('') });
export type AvCanalesProps = z.infer<typeof AvCanalesPropsSchema>;

/** `<av-canal-form>`: diálogo de canal nuevo. Emite `av-canal-crear { nombre, tipo, descripcion, iequipo }` y `av-canal-form-cerrar`. */
export const AvCanalFormPropsSchema = z.object({ abierto: z.boolean().default(false), equipos: z.array(EquipoOpcionSchema).default([]), guardando: z.boolean().default(false), error: z.string().default('') });
export type AvCanalFormProps = z.infer<typeof AvCanalFormPropsSchema>;

/** Props de la vista, por tag. */
export const CANALES_PROPS = {
  'av-canales': AvCanalesPropsSchema,
  'av-canal-form': AvCanalFormPropsSchema,
} as const;

// ---- de chat.schemas.ts ---------------------------------------------
/**
 * schemas.ts — props de la familia de componentes del chat (`src/js/components/chat/`). Los datos del dominio
 * (lo que se envía, los chats y los adjuntos) salen de `src/js/chat/tipos.ts`; aquí van las formas que cada pieza pinta (modelos de
 * vista) y el mapa `CHAT_PROPS` que lee `props-registro.ts`.
 */

export const MarcaEnvioSchema = z.enum(['pendiente', 'fallido', 'enviado', 'entregado', 'leido']);

/** Persona tal como la pintan las piezas (lista, nuevo chat, integrantes). */
export const PersonaVistaSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  foto: z.string().nullable().default(null),
  detalle: z.string().default(''),
  enLinea: z.boolean().default(false),
  color: z.number().default(0),
  rol: z.string().default(''),
});
export type PersonaVista = z.infer<typeof PersonaVistaSchema>;

/** Fila de la lista de chats. */
export const ItemChatSchema = z.object({
  id: z.string(),
  tipo: TipoChatSchema,
  nombre: z.string(),
  foto: z.string().nullable().default(null),
  iniciales: z.string().default(''),
  color: z.number().default(0),
  ultimo: z.string().default(''),
  autorUltimo: z.string().default(''),
  hora: z.string().default(''),
  marca: MarcaEnvioSchema.nullable().default(null),
  noLeidos: z.number().default(0),
  fijado: z.boolean().default(false),
  silenciado: z.boolean().default(false),
  archivado: z.boolean().default(false),
  marcadoNoLeido: z.boolean().default(false),
  escribiendo: z.string().default(''),
  enLinea: z.boolean().default(false),
});
export type ItemChat = z.infer<typeof ItemChatSchema>;

export const FiltroSchema = z.enum(['todos', 'noleidos', 'grupos', 'directos']);

export const AvChatListaPropsSchema = z.object({
  chats: z.array(ItemChatSchema).default([]),
  activo: z.string().nullable().default(null),
  filtro: FiltroSchema.default('todos'),
  q: z.string().default(''),
  archivados: z.boolean().default(false),
  cantidadArchivados: z.number().default(0),
  conexion: ConexionSchema.default('conectado'),
  titulo: z.string().default(''),
  cargando: z.boolean().default(false),
});
export type AvChatListaProps = z.infer<typeof AvChatListaPropsSchema>;

export const AvChatItemPropsSchema = z.object({ chat: ItemChatSchema.nullable().default(null), activo: z.boolean().default(false) });
export type AvChatItemProps = z.infer<typeof AvChatItemPropsSchema>;

export const AvChatCabeceraPropsSchema = z.object({
  id: z.string().nullable().default(null),
  tipo: TipoChatSchema.default('directo'),
  nombre: z.string().default(''),
  foto: z.string().nullable().default(null),
  iniciales: z.string().default(''),
  color: z.number().default(0),
  estado: z.string().default(''),
  activo: z.boolean().default(false),
  integrantes: z.number().default(0),
  puedeLlamar: z.boolean().default(true),
  volver: z.boolean().default(false),
});
export type AvChatCabeceraProps = z.infer<typeof AvChatCabeceraPropsSchema>;

/** Autor visible (nombre y color estable). */
export const AutorVistaSchema = z.object({ nombre: z.string(), color: z.number().default(0) });

export const AvChatMensajesPropsSchema = z.object({
  chat: ChatSchema.nullable().default(null),
  mensajes: z.array(MensajeChatSchema).default([]),
  yo: z.string().default(''),
  autores: z.record(z.string(), AutorVistaSchema).default({}),
  primerNoLeido: z.string().nullable().default(null),
  hayMas: z.boolean().default(false),
  cargandoAnteriores: z.boolean().default(false),
  resaltar: z.string().nullable().default(null),
});
export type AvChatMensajesProps = z.infer<typeof AvChatMensajesPropsSchema>;

export const ReaccionVistaSchema = z.object({ emoji: z.string(), n: z.number(), nombres: z.array(z.string()).default([]), mia: z.boolean().default(false) });
export type ReaccionVista = z.infer<typeof ReaccionVistaSchema>;

export const CitaVistaSchema = z.object({ ref: z.string(), autor: z.string(), color: z.number().default(0), texto: z.string(), miniatura: z.string().nullable().default(null) });
export type CitaVista = z.infer<typeof CitaVistaSchema>;

export const AvChatBurbujaPropsSchema = z.object({
  mensaje: MensajeChatSchema.nullable().default(null),
  propio: z.boolean().default(false),
  primero: z.boolean().default(true),
  ultimo: z.boolean().default(true),
  autor: AutorVistaSchema.nullable().default(null),
  marca: MarcaEnvioSchema.nullable().default(null),
  cita: CitaVistaSchema.nullable().default(null),
  menciones: z.array(z.string()).default([]),
  reacciones: z.array(ReaccionVistaSchema).default([]),
  resaltado: z.boolean().default(false),
});
export type AvChatBurbujaProps = z.infer<typeof AvChatBurbujaPropsSchema>;

export const AvChatReaccionesPropsSchema = z.object({ ref: z.string().default(''), reacciones: z.array(ReaccionVistaSchema).default([]), propio: z.boolean().default(false) });
export type AvChatReaccionesProps = z.infer<typeof AvChatReaccionesPropsSchema>;

export const AvChatEmojisPropsSchema = z.object({ destino: z.string().default('') });
export type AvChatEmojisProps = z.infer<typeof AvChatEmojisPropsSchema>;

export const AvChatCompositorPropsSchema = z.object({
  chat: z.string().nullable().default(null),
  respuesta: CitaVistaSchema.nullable().default(null),
  edicion: z.object({ ref: z.string(), texto: z.string() }).nullable().default(null),
  deshabilitado: z.boolean().default(false),
  motivo: z.string().default(''),
});
export type AvChatCompositorProps = z.infer<typeof AvChatCompositorPropsSchema>;

export const AvChatAdjuntoPropsSchema = z.object({
  adjunto: AdjuntoSchema.nullable().default(null),
  modo: z.enum(['burbuja', 'previa']).default('burbuja'),
  progreso: z.number().nullable().default(null),
  propio: z.boolean().default(false),
  error: z.string().default(''),
});
export type AvChatAdjuntoProps = z.infer<typeof AvChatAdjuntoPropsSchema>;

export const AvChatAudioPropsSchema = z.object({ url: z.string().default(''), duracion: z.number().nullable().default(null), onda: z.array(z.number()).default([]), propio: z.boolean().default(false) });
export type AvChatAudioProps = z.infer<typeof AvChatAudioPropsSchema>;

export const ItemVisorSchema = z.object({ ref: z.string(), url: z.string(), tipo: z.enum(['imagen', 'video']), nombre: z.string().default(''), autor: z.string().default(''), ts: z.string().default('') });
export type ItemVisor = z.infer<typeof ItemVisorSchema>;

export const AvChatVisorPropsSchema = z.object({ abierto: z.boolean().default(false), items: z.array(ItemVisorSchema).default([]), indice: z.number().default(0) });
export type AvChatVisorProps = z.infer<typeof AvChatVisorPropsSchema>;

export const ResultadoVistaSchema = z.object({ chat: z.string(), chatNombre: z.string(), ref: z.string(), autor: z.string(), color: z.number().default(0), ts: z.string(), fragmento: z.string() });
export type ResultadoVista = z.infer<typeof ResultadoVistaSchema>;

export const AvChatBusquedaPropsSchema = z.object({
  abierto: z.boolean().default(false),
  chat: z.string().nullable().default(null),
  chatNombre: z.string().default(''),
  resultados: z.array(ResultadoVistaSchema).default([]),
  cargando: z.boolean().default(false),
  buscado: z.string().default(''),
});
export type AvChatBusquedaProps = z.infer<typeof AvChatBusquedaPropsSchema>;

export const AvChatNuevoPropsSchema = z.object({ abierto: z.boolean().default(false), personas: z.array(PersonaVistaSchema).default([]) });
export type AvChatNuevoProps = z.infer<typeof AvChatNuevoPropsSchema>;

export const AvChatGrupoFormPropsSchema = z.object({
  abierto: z.boolean().default(false),
  modo: z.enum(['crear', 'editar', 'agregar']).default('crear'),
  personas: z.array(PersonaVistaSchema).default([]),
  excluir: z.array(z.string()).default([]),
  nombre: z.string().default(''),
  descripcion: z.string().default(''),
  foto: z.string().nullable().default(null),
  guardando: z.boolean().default(false),
  error: z.string().default(''),
});
export type AvChatGrupoFormProps = z.infer<typeof AvChatGrupoFormPropsSchema>;

export const ElementoInfoSchema = z.object({ ref: z.string(), titulo: z.string().default(''), detalle: z.string().default(''), url: z.string().default(''), tipo: z.string().default(''), bytes: z.number().default(0), color: z.number().default(0) });
export type ElementoInfo = z.infer<typeof ElementoInfoSchema>;

/** `<av-chat-tema>`: elige el tema del chat; emite `av-chat-tema { tema }`. */
export const AvChatTemaPropsSchema = z.object({ tema: TemaChatSchema.nullable().default(null) });
export type AvChatTemaProps = z.infer<typeof AvChatTemaPropsSchema>;

export const AvChatInfoPropsSchema = z.object({
  tema: TemaChatSchema.nullable().default(null),
  abierto: z.boolean().default(false),
  modo: z.enum(MODOS_CHAT).default('chat'),
  id: z.string().nullable().default(null),
  tipo: TipoChatSchema.default('directo'),
  nombre: z.string().default(''),
  descripcion: z.string().default(''),
  foto: z.string().nullable().default(null),
  iniciales: z.string().default(''),
  color: z.number().default(0),
  estado: z.string().default(''),
  yo: z.string().default(''),
  soyAdmin: z.boolean().default(false),
  miembros: z.array(PersonaVistaSchema).default([]),
  fijado: z.boolean().default(false),
  silenciado: z.boolean().default(false),
  archivado: z.boolean().default(false),
  multimedia: z.array(ElementoInfoSchema).default([]),
  archivos: z.array(ElementoInfoSchema).default([]),
  enlaces: z.array(ElementoInfoSchema).default([]),
  destacados: z.array(ElementoInfoSchema).default([]),
  mensaje: z.object({ texto: z.string(), ts: z.string(), filas: z.array(z.object({ usuario: z.string(), nombre: z.string(), color: z.number().default(0), entregado: z.string().nullable(), leido: z.string().nullable() })) }).nullable().default(null),
});
export type AvChatInfoProps = z.infer<typeof AvChatInfoPropsSchema>;

export const AvChatReenviarPropsSchema = z.object({ abierto: z.boolean().default(false), ref: z.string().nullable().default(null), chats: z.array(ItemChatSchema).default([]) });
export type AvChatReenviarProps = z.infer<typeof AvChatReenviarPropsSchema>;

export const ParticipanteVistaSchema = z.object({ front: z.string(), nombre: z.string(), iniciales: z.string().default(''), color: z.number().default(0), video: z.boolean().default(false), hablando: z.boolean().default(false), conectado: z.boolean().default(false) });
export type ParticipanteVista = z.infer<typeof ParticipanteVistaSchema>;

export const AvChatLlamadaPropsSchema = z.object({
  fase: z.enum(['entrante', 'saliente', 'activa']).nullable().default(null),
  medio: z.enum(['voz', 'video']).default('voz'),
  chatNombre: z.string().default(''),
  de: z.string().default(''),
  iniciales: z.string().default(''),
  color: z.number().default(0),
  participantes: z.array(ParticipanteVistaSchema).default([]),
  inicio: z.number().nullable().default(null),
  mic: z.boolean().default(true),
  cam: z.boolean().default(false),
  pantalla: z.boolean().default(false),
  hablando: z.boolean().default(false),
  aviso: z.string().default(''),
  rev: z.number().default(0),
});
export type AvChatLlamadaProps = z.infer<typeof AvChatLlamadaPropsSchema>;

/** `<av-chat>`: `demo` = id de una persona de muestra → sin `backend` asignado, usa el backend de memoria hablando como ella. */
export const AvChatPropsSchema = z.object({ titulo: z.string().default(''), chat: z.string().nullable().default(null), clave: z.string().default('av-chat'), demo: z.string().default('') });
export type AvChatProps = z.infer<typeof AvChatPropsSchema>;

/** `<av-chat-demo>` (vista `chat-demo`): persona con la que se habla (`?como=`); sin valor, la primera libre. */
export const AvChatDemoPropsSchema = z.object({ como: z.string().nullable().default(null), id: z.string().nullable().default(null) });
export type AvChatDemoProps = z.infer<typeof AvChatDemoPropsSchema>;

/** Props de la familia (y del demo del chat), por tag. */
export const CHAT_PROPS = {
  'av-chat': AvChatPropsSchema,
  'av-chat-lista': AvChatListaPropsSchema,
  'av-chat-item': AvChatItemPropsSchema,
  'av-chat-cabecera': AvChatCabeceraPropsSchema,
  'av-chat-mensajes': AvChatMensajesPropsSchema,
  'av-chat-burbuja': AvChatBurbujaPropsSchema,
  'av-chat-reacciones': AvChatReaccionesPropsSchema,
  'av-chat-emojis': AvChatEmojisPropsSchema,
  'av-chat-compositor': AvChatCompositorPropsSchema,
  'av-chat-adjunto': AvChatAdjuntoPropsSchema,
  'av-chat-audio': AvChatAudioPropsSchema,
  'av-chat-visor': AvChatVisorPropsSchema,
  'av-chat-busqueda': AvChatBusquedaPropsSchema,
  'av-chat-nuevo': AvChatNuevoPropsSchema,
  'av-chat-grupo-form': AvChatGrupoFormPropsSchema,
  'av-chat-info': AvChatInfoPropsSchema,
  'av-chat-tema': AvChatTemaPropsSchema,
  'av-chat-reenviar': AvChatReenviarPropsSchema,
  'av-chat-llamada': AvChatLlamadaPropsSchema,
  'av-chat-demo': AvChatDemoPropsSchema,
} as const;

// ---- de controllers.schemas.ts ---------------------------------------------
/**
 * schemas.ts — tipos de los controllers de cliente que sirve el API (`GET {api}/public-controllers`): el
 * manifiesto (Zod) y los tipos que publica el API en el `.d.ts` de cada módulo (las filas, los controllers y las ops).
 * El front no declara las entidades: las lee del `.d.ts` que sirve el API (el pin de `deno.json`).
 */

/** El cliente del módulo del dominio (el que declara el `.d.ts` que sirve el API). */
export type ClienteDominio = ClienteDominioServido;
/** El cliente del módulo de identidad. */
export type ClienteIdentity = ClienteIdentityServido;
/** El cliente del módulo de permisos. */
export type ClientePermisos = ClientePermisosServido;
/** El cliente del módulo de archivos. */
export type ClienteArchivos = ClienteArchivosServido;
/** El cliente del módulo de reportes de error. */
export type ClienteErrores = ClienteErroresServido;

/** El manifiesto que sirve el API: la versión, el núcleo y los módulos (cada uno con su URL con hash). */
export const ZManifiestoControllers = z.object({
  version: z.string(),
  basePath: z.string(),
  core: z.object({ url: z.string(), etag: z.string(), bytes: z.number() }),
  modulos: z.array(z.object({ nombre: z.string(), url: z.string(), tipos: z.string(), entidades: z.array(z.string()) })),
});

/** Los filtros de `query` (los declara el front: el `.d.ts` que sirve el API describe las filas, no los filtros). */
export type FiltrosQuery = { where?: Record<string, unknown>; orderBy?: string; pageSize?: number; include?: Record<string, boolean> };

/** Las filas de un controller, según su tipo. */
export type FilasDe<C> = C extends { list(): Promise<(infer F)[]> } ? F : never;
/**
 * Un controller del API: el que declara el `.d.ts` del módulo más `query` (con filtros) y `pojo` (la fila), que el
 * `.d.ts` no declara (el módulo sí los tiene).
 */
export type Controlador<C> = C & { query(filtros?: FiltrosQuery, ctx?: { include?: Record<string, boolean> }): Promise<FilasDe<C>[]>; pojo(fila?: Partial<FilasDe<C>>): FilasDe<C>; };
/** Los controllers de las entidades del módulo del dominio, por su clave del contrato. */
export type ControladoresDominio = ClienteDominio['controllers'];
/** La clave de un controller del módulo del dominio (la del contrato: `avatar.<entidad>`). */
export type ClaveDominio = keyof ControladoresDominio;

/** ¿El valor trae la fábrica de clientes que publica el módulo? */
function esModulo(v: unknown): boolean {
  return typeof v === 'object' && v !== null && 'crear' in v && typeof v.crear === 'function';
}

/** El módulo del dominio: su cliente es el que declara el `.d.ts` que sirve el API. */
export const ZModuloDominio = z.custom<{ crear(config: ConfigCliente): ClienteDominio }>(esModulo);
/** El módulo de identidad (login, sesiones, usuarios). */
export const ZModuloIdentity = z.custom<{ crear(config: ConfigCliente): ClienteIdentity }>(esModulo);
/** El módulo de permisos (roles, acciones, perfil). */
export const ZModuloPermisos = z.custom<{ crear(config: ConfigCliente): ClientePermisos }>(esModulo);
/** El módulo de archivos (subir, URL, árbol). */
export const ZModuloArchivos = z.custom<{ crear(config: ConfigCliente): ClienteArchivos }>(esModulo);
/** El módulo de reportes de error. */
export const ZModuloErrores = z.custom<{ crear(config: ConfigCliente): ClienteErrores }>(esModulo);

// ---- de componentes.schemas.ts ---------------------------------------------
/**
 * schemas.ts — forma de las `props` de los componentes TRANSVERSALES (`src/js/components/av/`) y tipos
 * auxiliares de la base. Cada vista tiene su propio `<vista>/schemas.ts` en esta carpeta con las props de sus piezas.
 *
 * Regla: los tipos salen de `z.infer<>`; no hay `type`/`interface` sueltos fuera de `schemas.ts`.
 * Datos que vienen de fuera (API, URL, almacenamiento) se PARSEAN con su schema (`safeParse`), nunca se castean con `as`.
 */

/** Ruta de la app: vista (una página real por vista) e id opcional del registro abierto (viaja en el historial). */
export const RutaSchema = z.object({ vista: z.string(), id: z.string().nullable() });
export type Ruta = z.infer<typeof RutaSchema>;

/** `<av-app>`: el shell. Recibe la ruta activa (la fija el router) y si la sesión ya se restauró. */
export const AvAppPropsSchema = z.object({
  vista: z.string().default('inicio'),
  id: z.string().nullable().default(null),
  listo: z.boolean().default(false),
  /** Sube al cambiar de empresa: remonta solo el contenido de la vista. */
  version: z.number().default(0),
});
export type AvAppProps = z.infer<typeof AvAppPropsSchema>;

/** Familia de navegación. */
export const AvLinkPropsSchema = z.object({ vista: z.string().default(''), registro: z.string().nullable().default(null), estado: z.union([z.string(), z.record(z.string(), z.unknown())]).nullable().default(null) });
export type AvLinkProps = z.infer<typeof AvLinkPropsSchema>;
export const AvSpaRedirectPropsSchema = z.object({ estado: z.union([z.string(), z.record(z.string(), z.unknown())]).nullable().default(null), raiz: z.string().default(''), sinRedirigir: z.boolean().default(false) });
export type AvSpaRedirectProps = z.infer<typeof AvSpaRedirectPropsSchema>;
export const AvBotonEnlacePropsSchema = AvLinkPropsSchema.extend({ variant: z.string().default('outlined compact'), color: z.string().default('brand') });
export type AvBotonEnlaceProps = z.infer<typeof AvBotonEnlacePropsSchema>;
export const AvMenuLateralPropsSchema = z.object({ items: z.array(z.unknown()).default([]), compacto: z.boolean().default(false) });
export type AvMenuLateralProps = z.infer<typeof AvMenuLateralPropsSchema>;
export const AvPestanasPropsSchema = z.object({ vista: z.string().default('') });
export type AvPestanasProps = z.infer<typeof AvPestanasPropsSchema>;
export const AvReportePropsSchema = z.object({});
export type AvReporteProps = z.infer<typeof AvReportePropsSchema>;
export const AvCampanaPropsSchema = z.object({});
export type AvCampanaProps = z.infer<typeof AvCampanaPropsSchema>;
export const AvMigasPropsSchema = z.object({});
export type AvMigasProps = z.infer<typeof AvMigasPropsSchema>;
export const AvOutletPropsSchema = z.object({ vista: z.string().default(''), id: z.string().nullable().default(null), sesion: z.boolean().default(false), version: z.number().default(0) });
export type AvOutletProps = z.infer<typeof AvOutletPropsSchema>;

/** `<av-logo>`: logo de Avatar en SVG con los tokens de la paleta; `wordmark` agrega el nombre; `animado` hace orbitar el satélite. */
export const AvLogoPropsSchema = z.object({
  wordmark: z.boolean().default(false),
  animado: z.boolean().default(false),
});
export type AvLogoProps = z.infer<typeof AvLogoPropsSchema>;

/** Un indicador (KPI) para `<iswc-stat-group>`: lo que devuelven los `indicadores*` de cada vista. */
export const IndicadorSchema = z.object({
  id: z.string(),
  label: z.string(),
  value: z.string(),
  helper: z.string().default(''),
  icon: z.string().default(''),
  color: z.enum(['brand', 'neutral', 'success', 'warning', 'danger']).default('brand'),
  trend: z.string().default(''),
  trendDirection: z.enum(['up', 'down', 'flat', '']).default(''),
});
export type Indicador = z.infer<typeof IndicadorSchema>;

/** `<av-escena>`: ilustración Memphis por capas (`core/escenas.ts`); `etiqueta` la vuelve informativa para lectores de pantalla. */
export const AvEscenaPropsSchema = z.object({
  escena: z.string().default('bienvenida'),
  etiqueta: z.string().default(''),
});
export type AvEscenaProps = z.infer<typeof AvEscenaPropsSchema>;

/** `<av-perfil-selector>`: cambia de perfil; sin sesión guardada para ese perfil pide su PIN. */
/** <av-grafica>: tarjeta con una gráfica del kit y sus estados; `config` la arma la vista. */
export const AvGraficaPropsSchema = z.object({
  tipo: z.enum(['barras', 'dona']).default('barras'),
  titulo: z.string().default(''),
  icono: z.string().default('mdi:chart-bar'),
  detalle: z.string().default(''),
  etiqueta: z.string().default(''),
  leyenda: z.boolean().default(true),
  config: z.unknown().default(null),
  cargando: z.boolean().default(false),
  vacio: z.object({ icono: z.string(), titulo: z.string(), texto: z.string() }).default({ icono: 'mdi:chart-bar', titulo: 'Sin datos', texto: '' }),
});
export type AvGraficaProps = z.infer<typeof AvGraficaPropsSchema>;

export const AvPerfilSelectorPropsSchema = z.object({ perfiles: z.array(PerfilPruebaSchema).default([]), activo: z.string().default('') });
export type AvPerfilSelectorProps = z.infer<typeof AvPerfilSelectorPropsSchema>;
/** `<av-perfiles-lista>`: filas de perfiles de prueba; `ocupado` es el que está entrando. */
export const AvPerfilesListaPropsSchema = z.object({ modo: z.enum(['lista', 'select']).default('lista'), perfiles: z.array(PerfilPruebaSchema).default([]), activo: z.string().default(''), ocupado: z.string().default(''), error: z.string().default('') });
export type AvPerfilesListaProps = z.infer<typeof AvPerfilesListaPropsSchema>;
/** `<av-perfiles-tabla>`: diálogo del pie con la lista de perfiles de prueba. */
export const AvPerfilesTablaPropsSchema = z.object({ abierto: z.boolean().default(false) });
export type AvPerfilesTablaProps = z.infer<typeof AvPerfilesTablaPropsSchema>;

/** Fila plana de `<av-tabla>`. */
export const FilaTablaSchema = z.record(z.string(), z.unknown());
export type FilaTabla = z.infer<typeof FilaTablaSchema>;

/** Acción por fila (botón con ícono). `mostrar` decide si aplica a esa fila. */
export const AccionFilaSchema = z.object({ accion: z.string(), label: z.string(), icono: z.string(), mostrar: z.custom<(fila: FilaTabla) => boolean>().optional() });
export type AccionFila = z.infer<typeof AccionFilaSchema>;

/** Columna: lo que la tabla usa del contrato del grid del kit, más `acciones` propias. Las funciones no llegan desde JSON. */
export const ColumnaTablaSchema = z.object({
  field: z.string(),
  headerName: z.string(),
  type: z.string().optional(),
  flex: z.number().optional(),
  minWidth: z.number().optional(),
  width: z.number().optional(),
  sortable: z.boolean().optional(),
  valueFormatter: z.custom<(p: { value: unknown }) => string>().optional(),
  renderCell: z.custom<(p: { value: unknown; row: FilaTabla }) => Node | string | { html: string }>().optional(),
  acciones: z.array(AccionFilaSchema).optional(),
});
export type ColumnaTabla = z.infer<typeof ColumnaTablaSchema>;

/** Lo que pinta un `<iswc-empty-state>`: los presets compartidos están en `consts/estados.ts`. */
export const EstadoVacioSchema = z.object({ icono: z.string(), titulo: z.string(), texto: z.string() });
export type EstadoVacio = z.infer<typeof EstadoVacioSchema>;

/** `<av-tabla>`: buscador + grid + vacío. La configuración es fija por tabla; `filas`, `cargando` y `texto` refrescan sin repintar. */
export const AvTablaPropsSchema = z.object({
  prefijo: z.string().default('av-tabla'),
  entidad: z.string().default(''),
  columnas: z.array(ColumnaTablaSchema).default([]),
  idCampo: z.string().default('id'),
  buscador: z.string().default('Buscar…'),
  vacio: EstadoVacioSchema.default({ icono: 'mdi:inbox-outline', titulo: 'Nada por aquí', texto: '' }),
  porPagina: z.number().default(10),
  filas: z.array(FilaTablaSchema).default([]),
  cargando: z.boolean().default(false),
  texto: z.string().default(''),
  puedeEscribir: z.boolean().default(false),
});
export type AvTablaProps = z.infer<typeof AvTablaPropsSchema>;
/** Configuración fija de una tabla: lo que cada vista declara en sus `utils`. */
export type ConfigTabla = Omit<AvTablaProps, 'filas' | 'cargando' | 'texto' | 'puedeEscribir' | 'porPagina'> & { porPagina?: number };

/** Props de los transversales, por tag (lo lee `props-registro.ts`). */
export const APP_PROPS = {
  'av-app': AvAppPropsSchema,
  'av-logo': AvLogoPropsSchema,
  'av-link': AvLinkPropsSchema,
  'av-spa-redirect': AvSpaRedirectPropsSchema,
  'av-boton-enlace': AvBotonEnlacePropsSchema,
  'av-menu-lateral': AvMenuLateralPropsSchema,
  'av-pestanas': AvPestanasPropsSchema,
  'av-migas': AvMigasPropsSchema,
  'av-reporte': AvReportePropsSchema,
  'av-campana': AvCampanaPropsSchema,
  'av-outlet': AvOutletPropsSchema,
  'av-escena': AvEscenaPropsSchema,
  'av-grafica': AvGraficaPropsSchema,
  'av-perfil-selector': AvPerfilSelectorPropsSchema,
  'av-perfiles-lista': AvPerfilesListaPropsSchema,
  'av-perfiles-tabla': AvPerfilesTablaPropsSchema,
  'av-tabla': AvTablaPropsSchema,
} as const;

/** Base (`componente.ts`): atributos e hijos del helper `el()`. */
export type Atributos = Record<string, unknown>;
export type Hijos = Array<Node | string | null | undefined> | Node | string | null | undefined;

// ---- de correos.schemas.ts ---------------------------------------------
/**
 * schemas.ts — DUO eMail (`view/correos/`): forma de la bandeja y el resumen que devuelven los flujos
 * `correos/bandeja` y `correos/resumen`, del borrador que se envía por `correos/enviar` y de las props de los
 * componentes de la vista. Lo externo se parsea con `safeParse`.
 */

/** Carpetas del buzón, en orden. */
export const CARPETAS_CORREO = ['entrada', 'enviados', 'archivados', 'papelera'] as const;
export type CarpetaCorreo = (typeof CARPETAS_CORREO)[number];

/** Un correo visto desde el buzón del usuario. */
export const CorreoBandejaSchema = z.object({
  ibuzon: z.number(),
  icorreo: z.number(),
  carpeta: z.string(),
  leido: z.boolean(),
  destacado: z.boolean(),
  remitente: z.string(),
  destinatarios: z.array(z.string()).default([]),
  cc: z.array(z.string()).default([]),
  asunto: z.string(),
  cuerpo: z.string(),
  etiquetas: z.array(z.string()).default([]),
  respuesta_a: z.number().nullable().default(null),
  creado: z.string(),
});
export type CorreoBandeja = z.infer<typeof CorreoBandejaSchema>;

/** `GET correos/bandeja`: correos de la carpeta, no leídos de la entrada y conteo por carpeta. */
export const BandejaSchema = z.object({ iempresa: z.number(), carpeta: z.string(), no_leidos: z.number(), por_carpeta: z.record(z.string(), z.number()), correos: z.array(CorreoBandejaSchema) });
export type Bandeja = z.infer<typeof BandejaSchema>;

/** `GET correos/resumen`: no leídos, destacados, total en entrada y enviados hoy. */
export const ResumenCorreoSchema = z.object({ iempresa: z.number(), no_leidos: z.number(), destacados: z.number(), entrada: z.number(), enviados_hoy: z.number() });
export type ResumenCorreo = z.infer<typeof ResumenCorreoSchema>;

/** Miembro de la empresa (destinatario posible) con su nombre. */
export const MiembroCorreoSchema = z.object({ iusuario: z.string(), usuario: z.object({ iusuario: z.string(), nombre: z.string().nullable().optional() }).nullable().optional() });
export type MiembroCorreo = z.infer<typeof MiembroCorreoSchema>;

/** Borrador del formulario de redacción (lo que va a `correos/enviar`, sin `iempresa`). */
export const CorreoDatosSchema = z.object({
  destinatarios: z.array(z.string().min(1)).min(1),
  cc: z.array(z.string().min(1)).default([]),
  asunto: z.string().trim().min(1).max(200),
  cuerpo: z.string().trim().min(1).max(20000),
  etiquetas: z.array(z.string().min(1).max(40)).max(10).default([]),
  respuesta_a: z.number().nullable().default(null),
});
export type CorreoDatos = z.infer<typeof CorreoDatosSchema>;

/** Borrador inicial (redactar, responder, reenviar): campos sueltos, aún sin validar. */
export const BorradorCorreoSchema = z.object({
  destinatarios: z.array(z.string()).default([]),
  cc: z.array(z.string()).default([]),
  asunto: z.string().default(''),
  cuerpo: z.string().default(''),
  etiquetas: z.array(z.string()).default([]),
  respuesta_a: z.number().nullable().default(null),
});
export type BorradorCorreo = z.infer<typeof BorradorCorreoSchema>;

/** Una carpeta con su conteo para la navegación. */
export const CarpetaInfoSchema = z.object({ carpeta: z.string(), label: z.string(), icono: z.string(), total: z.number(), noLeidos: z.number() });
export type CarpetaInfo = z.infer<typeof CarpetaInfoSchema>;

/** Correo relacionado (misma conversación o parecido). */
export const CorreoRelacionadoSchema = z.object({ ibuzon: z.number(), asunto: z.string(), remitente: z.string(), creado: z.string() });
export type CorreoRelacionado = z.infer<typeof CorreoRelacionadoSchema>;

/** `<av-correos>` (shell): carpeta de la ruta y versión para recargar. */
export const AvCorreosPropsSchema = z.object({ id: z.string().nullable().default(null), version: z.number().default(0) });
export type AvCorreosProps = z.infer<typeof AvCorreosPropsSchema>;

/** `<av-correo-carpetas>`: carpetas con conteo y la activa. */
export const AvCorreoCarpetasPropsSchema = z.object({ carpetas: z.array(CarpetaInfoSchema).default([]), activa: z.string().default('entrada') });
export type AvCorreoCarpetasProps = z.infer<typeof AvCorreoCarpetasPropsSchema>;

/** `<av-correo-lista>`: correos de la carpeta (ya filtrados por la búsqueda), el abierto y nombres por usuario. */
export const AvCorreoListaPropsSchema = z.object({
  correos: z.array(CorreoBandejaSchema).default([]),
  activo: z.number().nullable().default(null),
  carpeta: z.string().default('entrada'),
  nombres: z.record(z.string(), z.string()).default({}),
  texto: z.string().default(''),
  cargando: z.boolean().default(false),
  puedeMarcar: z.boolean().default(false),
});
export type AvCorreoListaProps = z.infer<typeof AvCorreoListaPropsSchema>;

/** `<av-correo-lector>`: el correo abierto, nombres, permiso y relacionados (se ocultan si no hay). */
export const AvCorreoLectorPropsSchema = z.object({
  correo: CorreoBandejaSchema.nullable().default(null),
  nombres: z.record(z.string(), z.string()).default({}),
  puedeMarcar: z.boolean().default(false),
  relacionados: z.array(CorreoRelacionadoSchema).default([]),
});
export type AvCorreoLectorProps = z.infer<typeof AvCorreoLectorPropsSchema>;

/** `<av-correo-redactar>`: diálogo de redacción. */
export const AvCorreoRedactarPropsSchema = z.object({
  abierto: z.boolean().default(false),
  borrador: BorradorCorreoSchema.default({ destinatarios: [], cc: [], asunto: '', cuerpo: '', etiquetas: [], respuesta_a: null }),
  miembros: z.array(MiembroCorreoSchema).default([]),
  yo: z.string().default(''),
  ocupado: z.boolean().default(false),
  error: z.string().default(''),
});
export type AvCorreoRedactarProps = z.infer<typeof AvCorreoRedactarPropsSchema>;

/** Props de la vista, por tag. */
export const CORREOS_PROPS = {
  'av-correos': AvCorreosPropsSchema,
  'av-correo-carpetas': AvCorreoCarpetasPropsSchema,
  'av-correo-lista': AvCorreoListaPropsSchema,
  'av-correo-lector': AvCorreoLectorPropsSchema,
  'av-correo-redactar': AvCorreoRedactarPropsSchema,
} as const;

// ---- de crm.schemas.ts ---------------------------------------------
/**
 * schemas.ts — props de los componentes de la vista `crm` (`view/crm/components/`) y la forma de los clientes y
 * miembros que llegan del API. Lo externo se parsea con `safeParse`.
 */

/** Etapas del embudo, en orden. */
export const ETAPAS_CRM = ['contacto', 'propuesta', 'negociacion', 'cerrado', 'perdido'] as const;

/** Cliente (la fila que devuelve el API). */
export const ClienteSchema = z.object({
  icliente: z.number(),
  iempresa: z.number(),
  nombre: z.string(),
  organizacion: z.string().nullable().optional(),
  email: z.string().nullable().optional(),
  telefono: z.string().nullable().optional(),
  etapa: z.string(),
  valor: z.coerce.number().nullable().optional(),
  responsable: z.string().nullable().optional(),
  notas: z.string().nullable().optional(),
  creado: z.union([z.string(), z.date()]).nullable().optional(),
});
export type Cliente = z.infer<typeof ClienteSchema>;

/** Miembro de la empresa (responsable posible). */
export const MiembroCrmSchema = z.object({ iusuario: z.string(), usuario: z.object({ iusuario: z.string(), nombre: z.string().nullable().optional() }).nullable().optional() });
export type MiembroCrm = z.infer<typeof MiembroCrmSchema>;

/** Datos del formulario de cliente. */
export const ClienteDatosSchema = z.object({
  icliente: z.number().nullable().default(null),
  nombre: z.string().min(1),
  organizacion: z.string().nullable().default(null),
  email: z.string().email().nullable().default(null),
  telefono: z.string().nullable().default(null),
  etapa: z.enum(ETAPAS_CRM).default('contacto'),
  valor: z.number().min(0).default(0),
  responsable: z.string().nullable().default(null),
  notas: z.string().nullable().default(null),
});
export type ClienteDatos = z.infer<typeof ClienteDatosSchema>;

/** Totales de una etapa. */
export const EtapaTotalSchema = z.object({ etapa: z.string(), label: z.string(), cantidad: z.number(), valor: z.number() });
export type EtapaTotal = z.infer<typeof EtapaTotalSchema>;

/** `<av-crm>` (shell): id de la ruta y versión para forzar recarga. */
export const AvCrmPropsSchema = z.object({ id: z.string().nullable().default(null), version: z.number().default(0) });
export type AvCrmProps = z.infer<typeof AvCrmPropsSchema>;

/** `<av-embudo>`: totales por etapa y la etapa filtrada. */
export const AvEmbudoPropsSchema = z.object({ etapas: z.array(EtapaTotalSchema).default([]), activa: z.string().nullable().default(null) });
export type AvEmbudoProps = z.infer<typeof AvEmbudoPropsSchema>;

/** `<av-cliente-form>`: diálogo crear/editar. */
export const AvClienteFormPropsSchema = z.object({ abierto: z.boolean().default(false), cliente: ClienteSchema.nullable().default(null), miembros: z.array(MiembroCrmSchema).default([]), puedeEscribir: z.boolean().default(false), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvClienteFormProps = z.infer<typeof AvClienteFormPropsSchema>;

/** Props de la vista, por tag. */
export const CRM_PROPS = {
  'av-crm': AvCrmPropsSchema,
  'av-embudo': AvEmbudoPropsSchema,
  'av-cliente-form': AvClienteFormPropsSchema,
} as const;

// ---- de demo.schemas.ts ---------------------------------------------
/**
 * schemas.ts — playground `iswc-preview/v1` de cada componente (`<tag>.json`) y el índice de la
 * galería (`view/demo/manifest.json`). La forma canónica completa vive en el kit
 * (`@iswc/component-schemas`, pineado en deno.json); aquí va lo que exige el guardián
 * (`tests/vistas/demos.test.ts`), con `.passthrough()` para no romper campos extra.
 */

/** `attr:x` escribe el atributo · `prop:x` la propiedad JS · `props:x` mezcla `{ x }` en `.props`. */
export const ControlDemoSchema = z.object({
  control: z.enum(['select', 'text', 'boolean', 'number', 'json']),
  prop: z.string().regex(/^(?:(?:attr|prop|props):)?[\w-]+$/),
  label: z.string(),
  default: z.unknown().optional(),
  options: z.array(z.unknown()).optional(),
}).passthrough();
export type ControlDemo = z.infer<typeof ControlDemoSchema>;

export const BloqueDemoSchema = z.object({
  kind: z.enum(['demo', 'html', 'callout', 'code', 'table', 'lede']).optional(),
  html: z.union([z.string(), z.array(z.string())]).optional(),
  target: z.string().optional(),
  props: z.record(z.string(), z.unknown()).optional(),
  controls: z.array(ControlDemoSchema).optional(),
}).passthrough();
export type BloqueDemo = z.infer<typeof BloqueDemoSchema>;

/**
 * Marcador de candidato a iswc-base: componente general de la app (sin dominio) que se evalúa
 * periódicamente para subirlo al kit. Misma forma que `ReusoCandidatoSchema` del kit.
 */
export const ReusoDemoSchema = z.object({
  candidato: z.literal('iswc-base'),
  motivo: z.string().trim().min(10),
  propuesta: z.string().regex(/^iswc-[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
  cubre: z.string().regex(/^iswc-[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
}).strict();
export type ReusoDemo = z.infer<typeof ReusoDemoSchema>;

export const DefinicionDemoSchema = z.object({
  $schema: z.literal('iswc-preview/v1'),
  tag: z.string().regex(/^[a-z][a-z0-9]*-[a-z0-9-]+$/),
  category: z.string(),
  navTitle: z.string(),
  title: z.string(),
  storageKey: z.string(),
  sections: z.array(z.object({ id: z.string(), title: z.string().optional(), blocks: z.array(BloqueDemoSchema) }).passthrough()).min(1),
  reuso: ReusoDemoSchema.optional(),
}).passthrough();
export type DefinicionDemo = z.infer<typeof DefinicionDemoSchema>;

export const ManifestDemoSchema = z.array(z.object({ tag: z.string(), file: z.string().endsWith('.json') }));
export type ManifestDemo = z.infer<typeof ManifestDemoSchema>;

/** Lo que la galería usa del loader del kit. */
export type LoaderGaleria = { load: (...t: string[]) => Promise<unknown>; selfBase: string; catalog?: { tags?: Record<string, unknown> } };
/** Lo que `core/ia-local.ts` usa del loader y de `lib/ai/vector-local.min.js` del kit. */
export type LoaderIa = { selfBase: string; assetUrl: (href: string) => string };
export type IaKit = { vectorLocal: (texto: string) => Promise<Float32Array | null> };
export type ConProps = HTMLElement & { props?: Record<string, unknown> };

// ---- de finanzas.schemas.ts ---------------------------------------------
/**
 * schemas.ts — finanzas y contabilidad (`view/finanzas/`): transacciones, facturas, tasas de cambio, el
 * resumen del mes (`transacciones/resumen`) y la conversión (`tasas/convertir`), más los datos de los formularios y
 * las props de los componentes de la vista. Lo externo se parsea con `safeParse`.
 */

/** Monedas soportadas. */
export const MONEDAS = ['COP', 'USD', 'MXN', 'EUR'] as const;
/** Tipos y estados de transacción. */
export const TIPOS_TRANSACCION = ['ingreso', 'gasto'] as const;
export const ESTADOS_TRANSACCION = ['completada', 'pendiente', 'anulada'] as const;
/** Estados de factura. */
export const ESTADOS_FACTURA = ['borrador', 'emitida', 'pagada', 'vencida', 'anulada'] as const;

const fechaFinanzas = z.union([z.string(), z.date()]).nullable().optional();

/** Transacción (la fila que devuelve el API). */
export const TransaccionSchema = z.object({
  itransaccion: z.number(),
  iempresa: z.number(),
  tipo: z.string(),
  categoria: z.string(),
  descripcion: z.string().nullable().optional(),
  monto: z.coerce.number(),
  moneda: z.string(),
  fecha: z.union([z.string(), z.date()]),
  estado: z.string(),
  icliente: z.number().nullable().optional(),
  ifactura: z.number().nullable().optional(),
  creado_por: z.string().nullable().optional(),
  creado: fechaFinanzas,
});
export type Transaccion = z.infer<typeof TransaccionSchema>;

/** Ítem de factura. */
export const ItemFacturaSchema = z.object({ descripcion: z.string(), cantidad: z.coerce.number(), precio: z.coerce.number() });
export type ItemFactura = z.infer<typeof ItemFacturaSchema>;

/** Factura (la fila que devuelve el API). */
export const FacturaSchema = z.object({
  ifactura: z.number(),
  numero: z.string().nullable().optional(),
  iempresa: z.number(),
  icliente: z.number().nullable().optional(),
  items: z.array(ItemFacturaSchema).nullable().optional(),
  subtotal: z.coerce.number().nullable().optional(),
  impuesto: z.coerce.number().nullable().optional(),
  total: z.coerce.number().nullable().optional(),
  moneda: z.string(),
  estado: z.string(),
  femision: fechaFinanzas,
  fvence: fechaFinanzas,
  fpago: fechaFinanzas,
  notas: z.string().nullable().optional(),
  creado: fechaFinanzas,
});
export type Factura = z.infer<typeof FacturaSchema>;

/** Tasa de cambio: cuántos COP vale una unidad de `moneda`. */
export const TasaSchema = z.object({ iempresa: z.number(), moneda: z.string(), a_cop: z.coerce.number(), actualizado: fechaFinanzas });
export type Tasa = z.infer<typeof TasaSchema>;

/** Cliente (para facturas): solo lo que se muestra. */
export const ClienteRefSchema = z.object({ icliente: z.number(), nombre: z.string(), organizacion: z.string().nullable().optional() });
export type ClienteRef = z.infer<typeof ClienteRefSchema>;

/** Una cifra del mes con la del anterior. */
export const ComparativoSchema = z.object({ actual: z.number(), anterior: z.number(), variacion: z.number().nullable() });
export type Comparativo = z.infer<typeof ComparativoSchema>;

/** `GET transacciones/resumen`. */
export const ResumenFinanzasSchema = z.object({
  iempresa: z.number(),
  mes: z.string(),
  moneda: z.string(),
  ingresos: ComparativoSchema,
  gastos: ComparativoSchema,
  beneficio: ComparativoSchema,
  facturas_pendientes: z.object({ cantidad: z.number(), monto: ComparativoSchema }),
  por_categoria: z.record(z.string(), z.number()),
});
export type ResumenFinanzas = z.infer<typeof ResumenFinanzasSchema>;

/** `GET tasas/convertir`. */
export const ConversionSchema = z.object({ monto: z.number(), de: z.string(), a: z.string(), tasa: z.number(), resultado: z.number() });
export type Conversion = z.infer<typeof ConversionSchema>;

/** Datos del formulario de transacción. */
export const TransaccionDatosSchema = z.object({
  itransaccion: z.number().nullable().default(null),
  tipo: z.enum(TIPOS_TRANSACCION),
  categoria: z.string().trim().min(1).max(80),
  descripcion: z.string().max(200).nullable().default(null),
  monto: z.number().positive(),
  moneda: z.enum(MONEDAS),
  fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  estado: z.enum(ESTADOS_TRANSACCION),
});
export type TransaccionDatos = z.infer<typeof TransaccionDatosSchema>;

/** Datos del formulario de factura (borrador). */
export const FacturaDatosSchema = z.object({
  ifactura: z.number().nullable().default(null),
  icliente: z.number().nullable().default(null),
  moneda: z.enum(MONEDAS),
  impuesto: z.number().min(0).max(100),
  items: z.array(z.object({ descripcion: z.string().trim().min(1).max(200), cantidad: z.number().positive(), precio: z.number().min(0) })).min(1),
  notas: z.string().nullable().default(null),
});
export type FacturaDatos = z.infer<typeof FacturaDatosSchema>;

/** Fila plana de una tabla de la vista. */

/** `<av-finanzas>` (shell): pestaña de la ruta y versión. */
export const AvFinanzasPropsSchema = z.object({ id: z.string().nullable().default(null), version: z.number().default(0) });
export type AvFinanzasProps = z.infer<typeof AvFinanzasPropsSchema>;

/** `<av-finanzas-grafica>`: resumen del mes (null = cargando). */
export const AvFinanzasGraficaPropsSchema = z.object({ resumen: ResumenFinanzasSchema.nullable().default(null) });
export type AvFinanzasGraficaProps = z.infer<typeof AvFinanzasGraficaPropsSchema>;

/** `<av-finanzas-hoja>`: transacciones que se vuelcan en la hoja de cuadre. */
export const AvFinanzasHojaPropsSchema = z.object({ transacciones: z.array(TransaccionSchema).default([]) });
export type AvFinanzasHojaProps = z.infer<typeof AvFinanzasHojaPropsSchema>;

/** `<av-conversor>`: tasas, entrada y resultado. */
export const AvConversorPropsSchema = z.object({
  tasas: z.array(TasaSchema).default([]),
  monto: z.number().default(1000),
  de: z.string().default('USD'),
  a: z.string().default('COP'),
  resultado: ConversionSchema.nullable().default(null),
  ocupado: z.boolean().default(false),
  error: z.string().default(''),
});
export type AvConversorProps = z.infer<typeof AvConversorPropsSchema>;

/** `<av-transaccion-form>`: diálogo crear/editar/eliminar. */
export const AvTransaccionFormPropsSchema = z.object({ abierto: z.boolean().default(false), transaccion: TransaccionSchema.nullable().default(null), categorias: z.array(z.string()).default([]), puedeEscribir: z.boolean().default(false), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvTransaccionFormProps = z.infer<typeof AvTransaccionFormPropsSchema>;

/** `<av-factura-form>`: diálogo de factura (editable solo en borrador). */
export const AvFacturaFormPropsSchema = z.object({ abierto: z.boolean().default(false), factura: FacturaSchema.nullable().default(null), clientes: z.array(ClienteRefSchema).default([]), puedeEscribir: z.boolean().default(false), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvFacturaFormProps = z.infer<typeof AvFacturaFormPropsSchema>;

/** Props de la vista, por tag. */
export const FINANZAS_PROPS = {
  'av-finanzas': AvFinanzasPropsSchema,
  'av-finanzas-grafica': AvFinanzasGraficaPropsSchema,
  'av-conversor': AvConversorPropsSchema,
  'av-finanzas-hoja': AvFinanzasHojaPropsSchema,
  'av-transaccion-form': AvTransaccionFormPropsSchema,
  'av-factura-form': AvFacturaFormPropsSchema,
} as const;

// ---- de inicio.schemas.ts ---------------------------------------------
/**
 * schemas.ts — props de los componentes de la landing (`view/inicio/components/`) y el dominio de la portada.
 */

/** Tarjeta de característica de la landing (ícono, título y texto). */
export const CaracteristicaSchema = z.object({ icono: z.string(), titulo: z.string().min(1), texto: z.string().min(1) });
export type Caracteristica = z.infer<typeof CaracteristicaSchema>;

/** Pilar de «software abierto» (misma forma que una característica). */
export const PilarSchema = CaracteristicaSchema;
export type Pilar = z.infer<typeof PilarSchema>;

/** Plan de precios. */
export const PlanSchema = z.object({ id: z.string(), titulo: z.string().min(1), precio: z.string().min(1), periodo: z.string(), destacado: z.boolean().default(false), incluye: z.array(z.string()) });
export type Plan = z.infer<typeof PlanSchema>;

/** Cifra destacada de la comunidad. */
export const CifraSchema = z.object({ valor: z.string(), etiqueta: z.string() });
export type Cifra = z.infer<typeof CifraSchema>;

/** `<av-inicio>` (shell): `sesion` decide el texto del botón principal. */
export const AvInicioPropsSchema = z.object({ sesion: z.boolean().default(false) });
export type AvInicioProps = z.infer<typeof AvInicioPropsSchema>;

/** `<av-hero>`: portada con banner teñido por la paleta. */
export const AvHeroPropsSchema = z.object({ sesion: z.boolean().default(false) });
export type AvHeroProps = z.infer<typeof AvHeroPropsSchema>;

/** `<av-caracteristicas>`: sección con título y tarjetas; `variante` = tarjetas (con borde) o iconos (grandes, sin caja). */
export const AvCaracteristicasPropsSchema = z.object({
  titulo: z.string().default('Características principales'),
  subtitulo: z.string().default(''),
  items: z.array(CaracteristicaSchema).default([]),
  variante: z.enum(['tarjetas', 'iconos']).default('tarjetas'),
  /** Collage o escena de `<av-escena>` junto a la rejilla ('' = sin ilustración) y de qué lado va. */
  escena: z.string().default(''),
  lado: z.enum(['izquierda', 'derecha']).default('izquierda'),
});
export type AvCaracteristicasProps = z.infer<typeof AvCaracteristicasPropsSchema>;

/** `<av-precios>`: planes. */
export const AvPreciosPropsSchema = z.object({ planes: z.array(PlanSchema).default([]) });
export type AvPreciosProps = z.infer<typeof AvPreciosPropsSchema>;

/** `<av-comunidad>`: franja de personas que rotan, título, texto y cifras. */
export const AvComunidadPropsSchema = z.object({
  titulo: z.string().default(''),
  texto: z.string().default(''),
  personas: z.array(z.string()).default([]),
  cifras: z.array(CifraSchema).default([]),
});
export type AvComunidadProps = z.infer<typeof AvComunidadPropsSchema>;

/** `<av-abierto>`: «software abierto» con seis pilares. */
export const AvAbiertoPropsSchema = z.object({ titulo: z.string().default(''), pilares: z.array(PilarSchema).default([]) });
export type AvAbiertoProps = z.infer<typeof AvAbiertoPropsSchema>;

/** Props de la vista, por tag. */
export const INICIO_PROPS = {
  'av-inicio': AvInicioPropsSchema,
  'av-hero': AvHeroPropsSchema,
  'av-caracteristicas': AvCaracteristicasPropsSchema,
  'av-precios': AvPreciosPropsSchema,
  'av-comunidad': AvComunidadPropsSchema,
  'av-abierto': AvAbiertoPropsSchema,
} as const;

// ---- de inventario.schemas.ts ---------------------------------------------
/**
 * schemas.ts — inventario (`view/inventario/`): proveedores, productos, movimientos (kardex), pedidos y sus
 * ítems, las alertas de stock (`productos/alertas`) y el resumen (`productos/resumen`), más los datos de los
 * formularios y las props de los componentes de la vista. Lo externo se parsea con `safeParse`.
 */

/** Los tipos de movimiento (los declara `consts/valores.ts`). */
/** Tipos y estados de pedido. */
export const ESTADOS_PEDIDO = ['pendiente', 'procesando', 'enviado', 'entregado', 'cancelado'] as const;

const fechaInventario = z.union([z.string(), z.date()]).nullable().optional();

/** Proveedor. */
export const ProveedorSchema = z.object({ iproveedor: z.number(), iempresa: z.number(), nombre: z.string(), contacto: z.string().nullable().optional(), email: z.string().nullable().optional(), telefono: z.string().nullable().optional(), creado: fechaInventario });
export type Proveedor = z.infer<typeof ProveedorSchema>;

/** Producto. */
export const ProductoSchema = z.object({
  iproducto: z.number(),
  sku: z.string().nullable().optional(),
  iempresa: z.number(),
  nombre: z.string(),
  categoria: z.string().nullable().optional(),
  marca: z.string().nullable().optional(),
  modelo: z.string().nullable().optional(),
  precio: z.coerce.number().nullable().optional(),
  costo: z.coerce.number().nullable().optional(),
  stock: z.coerce.number(),
  stock_minimo: z.coerce.number(),
  ubicacion: z.string().nullable().optional(),
  iproveedor: z.number().nullable().optional(),
  bactivo: z.boolean().nullable().optional(),
  creado: fechaInventario,
});
export type Producto = z.infer<typeof ProductoSchema>;

/** Movimiento del kardex. */
export const MovimientoSchema = z.object({ imovimiento: z.number(), iempresa: z.number(), iproducto: z.number(), tipo: z.string(), cantidad: z.coerce.number(), stock_anterior: z.coerce.number().nullable().optional(), stock_resultante: z.coerce.number().nullable().optional(), motivo: z.string().nullable().optional(), iusuario: z.string().nullable().optional(), creado: fechaInventario });
export type Movimiento = z.infer<typeof MovimientoSchema>;

/** Pedido (a proveedor o a cliente). */
export const PedidoSchema = z.object({ ipedido: z.number(), codigo: z.string().nullable().optional(), iempresa: z.number(), tipo: z.string(), iproveedor: z.number().nullable().optional(), icliente: z.number().nullable().optional(), estado: z.string(), total: z.coerce.number().nullable().optional(), fpedido: fechaInventario, fenvio: fechaInventario, fentrega: fechaInventario, notas: z.string().nullable().optional(), creado: fechaInventario });
export type Pedido = z.infer<typeof PedidoSchema>;

/** Ítem de pedido. */
export const ItemPedidoSchema = z.object({ ipedido: z.number(), iproducto: z.number(), cantidad: z.coerce.number(), precio: z.coerce.number().nullable().optional() });
export type ItemPedido = z.infer<typeof ItemPedidoSchema>;

/** Cliente (para pedidos a cliente). */
export const ClientePedidoSchema = z.object({ icliente: z.number(), nombre: z.string(), organizacion: z.string().nullable().optional() });
export type ClientePedido = z.infer<typeof ClientePedidoSchema>;

/** `GET productos/alertas`. */
export const AlertaStockSchema = z.object({ iproducto: z.number(), sku: z.string(), nombre: z.string(), stock: z.number(), stock_minimo: z.number(), ubicacion: z.string().nullable(), agotado: z.boolean() });
export type AlertaStock = z.infer<typeof AlertaStockSchema>;

/** `GET productos/resumen`. */
export const ResumenInventarioSchema = z.object({ iempresa: z.number(), productos: z.number(), valor_inventario: z.number(), stock_critico: z.number(), agotados: z.number(), pedidos_pendientes: z.number(), despachos_hoy: z.number() });
export type ResumenInventario = z.infer<typeof ResumenInventarioSchema>;

/** Datos del formulario de producto (el stock no: cambia por movimientos). */
export const ProductoDatosSchema = z.object({
  iproducto: z.number().nullable().default(null),
  nombre: z.string().trim().min(1).max(160),
  categoria: z.string().max(80).nullable().default(null),
  marca: z.string().max(80).nullable().default(null),
  modelo: z.string().max(80).nullable().default(null),
  precio: z.number().min(0),
  costo: z.number().min(0),
  stock_minimo: z.number().int().min(0),
  ubicacion: z.string().max(40).nullable().default(null),
  iproveedor: z.number().nullable().default(null),
  bactivo: z.boolean().default(true),
});
export type ProductoDatos = z.infer<typeof ProductoDatosSchema>;

/** Datos del formulario de movimiento (lo que va a `producto/{id}/movimiento`). */
export const MovimientoDatosSchema = z.object({ iproducto: z.number(), tipo: z.enum(TIPOS_MOVIMIENTO), cantidad: z.number().int().min(0), motivo: z.string().max(300).nullable().default(null) }).refine((v) => v.tipo === TIPO_AJUSTE || v.cantidad > 0, 'La cantidad debe ser mayor que 0');
export type MovimientoDatos = z.infer<typeof MovimientoDatosSchema>;

/** Datos del formulario de pedido (con sus ítems). */
export const PedidoDatosSchema = z.object({
  ipedido: z.number().nullable().default(null),
  tipo: z.enum(TIPOS_PEDIDO),
  iproveedor: z.number().nullable().default(null),
  icliente: z.number().nullable().default(null),
  estado: z.enum(ESTADOS_PEDIDO),
  fpedido: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  fenvio: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  fentrega: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  notas: z.string().nullable().default(null),
  items: z.array(z.object({ iproducto: z.number(), cantidad: z.number().int().positive(), precio: z.number().min(0) })).min(1),
});
export type PedidoDatos = z.infer<typeof PedidoDatosSchema>;

/** Datos del formulario de proveedor. */
export const ProveedorDatosSchema = z.object({ iproveedor: z.number().nullable().default(null), nombre: z.string().trim().min(1).max(160), contacto: z.string().max(120).nullable().default(null), email: z.string().email().max(160).nullable().default(null), telefono: z.string().max(40).nullable().default(null) });
export type ProveedorDatos = z.infer<typeof ProveedorDatosSchema>;


/** `<av-inventario>` (shell). */
export const AvInventarioPropsSchema = z.object({ id: z.string().nullable().default(null), version: z.number().default(0) });
export type AvInventarioProps = z.infer<typeof AvInventarioPropsSchema>;

/** `<av-stock-alertas>`: productos en o bajo el mínimo. */
export const AvStockAlertasPropsSchema = z.object({ alertas: z.array(AlertaStockSchema).nullable().default(null), puedeMover: z.boolean().default(false) });
export type AvStockAlertasProps = z.infer<typeof AvStockAlertasPropsSchema>;

/** `<av-producto-form>`: diálogo de producto con relacionados (se ocultan si no hay). */
export const AvProductoFormPropsSchema = z.object({ abierto: z.boolean().default(false), producto: ProductoSchema.nullable().default(null), proveedores: z.array(ProveedorSchema).default([]), relacionados: z.array(ProductoSchema).default([]), puedeEscribir: z.boolean().default(false), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvProductoFormProps = z.infer<typeof AvProductoFormPropsSchema>;

/** `<av-movimiento-form>`: diálogo de entrada, salida o regularización de stock. */
export const AvMovimientoFormPropsSchema = z.object({ abierto: z.boolean().default(false), productos: z.array(ProductoSchema).default([]), iproducto: z.number().nullable().default(null), tipo: z.enum(TIPOS_MOVIMIENTO).default('entrada'), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvMovimientoFormProps = z.infer<typeof AvMovimientoFormPropsSchema>;

/** `<av-pedido-form>`: diálogo de pedido con ítems. */
export const AvPedidoFormPropsSchema = z.object({ abierto: z.boolean().default(false), pedido: PedidoSchema.nullable().default(null), items: z.array(ItemPedidoSchema).default([]), productos: z.array(ProductoSchema).default([]), proveedores: z.array(ProveedorSchema).default([]), clientes: z.array(ClientePedidoSchema).default([]), puedeEscribir: z.boolean().default(false), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvPedidoFormProps = z.infer<typeof AvPedidoFormPropsSchema>;

/** `<av-proveedor-form>`: diálogo de proveedor. */
export const AvProveedorFormPropsSchema = z.object({ abierto: z.boolean().default(false), proveedor: ProveedorSchema.nullable().default(null), productos: z.number().default(0), puedeEscribir: z.boolean().default(false), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvProveedorFormProps = z.infer<typeof AvProveedorFormPropsSchema>;

/** Props de la vista, por tag. */
export const INVENTARIO_PROPS = {
  'av-inventario': AvInventarioPropsSchema,
  'av-stock-alertas': AvStockAlertasPropsSchema,
  'av-producto-form': AvProductoFormPropsSchema,
  'av-movimiento-form': AvMovimientoFormPropsSchema,
  'av-pedido-form': AvPedidoFormPropsSchema,
  'av-proveedor-form': AvProveedorFormPropsSchema,
} as const;

// ---- de loader.schemas.ts ---------------------------------------------
/**
 * schemas.ts — lo que la app usa del loader del kit (`globalThis.iswcLoader`).
 * La forma canónica completa vive en el kit (`@iswc/loader-schemas`, pineado en deno.json);
 * aquí solo el subconjunto que la app llama, validado en runtime.
 */

const fn = <T>() => z.custom<T>((v) => typeof v === 'function');

/** Entrada del registrador: los `av-*` son módulos ES `.js`, así que van con `type: 'module'` (el loader infiere por extensión). */
export const EntradaAppSchema = z.object({ href: z.string(), type: z.enum(['module', 'classic']).optional(), css: z.string().optional() });
export type EntradaApp = z.infer<typeof EntradaAppSchema>;

export const LoaderAppSchema = z.object({
  registerApp: fn<(mapa: Record<string, string | EntradaApp>, opts?: { installSheets?: boolean }) => unknown>(),
  load: fn<(...tags: string[]) => Promise<unknown>>(),
  ensure: fn<(tag: string) => Promise<unknown>>(),
}).passthrough();
export type LoaderApp = z.infer<typeof LoaderAppSchema>;

// ---- de organizacion.schemas.ts ---------------------------------------------
/**
 * schemas.ts — props de los componentes de la vista `organizacion` (`view/organizacion/components/`) y
 * la forma de lo que llega del API para esta vista (la empresa, sus personas, los equipos y sus integrantes). Lo externo se
 * parsea con `safeParse`; el mapa `ORGANIZACION_PROPS` (tag → schema) lo lee `props-registro.ts`.
 */

/** Roles de una persona dentro de la empresa (los del API): los declara `consts/valores.ts`. */
/** Roles dentro de un equipo. */

/** Usuario mínimo (de la relación con la persona o del módulo de identidad). */
export const UsuarioMinSchema = z.object({ iusuario: z.string(), nombre: z.string().nullable().optional(), email: z.string().nullable().optional(), bactivo: z.boolean().nullable().optional() });
export type UsuarioMin = z.infer<typeof UsuarioMinSchema>;

/** Empresa (POJO plano). */
export const EmpresaSchema = z.object({ iempresa: z.number(), nombre: z.string(), nit: z.string().nullable().optional(), sector: z.string().nullable().optional(), descripcion: z.string().nullable().optional(), logo: z.string().nullable().optional(), bactivo: z.boolean().nullable().optional(), creado: z.union([z.string(), z.date()]).nullable().optional() });
export type Empresa = z.infer<typeof EmpresaSchema>;

/** Miembro con su usuario incluido. */
export const MiembroSchema = z.object({ iempresa: z.number(), iusuario: z.string(), rol: z.string(), cargo: z.string().nullable().optional(), creado: z.union([z.string(), z.date()]).nullable().optional(), usuario: UsuarioMinSchema.nullable().optional() });
export type Miembro = z.infer<typeof MiembroSchema>;

/** Integrante de un equipo con su usuario. */
export const IntegranteSchema = z.object({ iequipo: z.number(), iusuario: z.string(), rol: z.string(), usuario: UsuarioMinSchema.nullable().optional() });
export type Integrante = z.infer<typeof IntegranteSchema>;

/** Equipo (POJO plano) más sus integrantes ya cargados. */
export const EquipoSchema = z.object({ iequipo: z.number(), iempresa: z.number(), nombre: z.string(), descripcion: z.string().nullable().optional(), color: z.string().nullable().optional(), integrantes: z.array(IntegranteSchema).default([]) });
export type Equipo = z.infer<typeof EquipoSchema>;

/** Datos del formulario de empresa. */
export const EmpresaFormSchema = z.object({ iempresa: z.number().nullable().default(null), nombre: z.string().default(''), nit: z.string().default(''), sector: z.string().default(''), descripcion: z.string().default('') });
export type EmpresaForm = z.infer<typeof EmpresaFormSchema>;

/** Datos del formulario de invitación. */
export const InvitarFormSchema = z.object({ iusuario: z.string().default(''), rol: z.enum(ROLES_EMPRESA).default(ROL_EMPRESA_INICIAL), cargo: z.string().default('') });
export type InvitarForm = z.infer<typeof InvitarFormSchema>;

/** `<av-organizacion>` (shell): id de la ruta, pestaña activa y versión para recargar. */
export const AvOrganizacionPropsSchema = z.object({ id: z.string().nullable().default(null), pestana: z.enum(PESTANAS_ORGANIZACION).default(PESTANAS_ORGANIZACION[0]), version: z.number().default(0) });
export type AvOrganizacionProps = z.infer<typeof AvOrganizacionPropsSchema>;

/** `<av-empresa-form>`: diálogo crear/editar empresa. Emite `av-empresa-guardar { datos }` y `av-empresa-cerrar`. */
export const AvEmpresaFormPropsSchema = z.object({ abierto: z.boolean().default(false), datos: EmpresaFormSchema.default({ iempresa: null, nombre: '', nit: '', sector: '', descripcion: '' }), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvEmpresaFormProps = z.infer<typeof AvEmpresaFormPropsSchema>;

/** `<av-invitar-form>`: diálogo invitar miembro. Emite `av-invitar-guardar { datos }` y `av-invitar-cerrar`. */
export const AvInvitarFormPropsSchema = z.object({ abierto: z.boolean().default(false), usuarios: z.array(UsuarioMinSchema).default([]), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvInvitarFormProps = z.infer<typeof AvInvitarFormPropsSchema>;

/** `<av-miembros>`: lista de miembros. Emite `av-miembro-quitar { iusuario }` y `av-miembros-invitar`. */
export const AvMiembrosPropsSchema = z.object({ items: z.array(MiembroSchema).default([]), cargando: z.boolean().default(false), puedeGestionar: z.boolean().default(false) });
export type AvMiembrosProps = z.infer<typeof AvMiembrosPropsSchema>;

/** `<av-equipos>`: tarjetas de equipos con integrantes. Emite `av-equipo-guardar`, `av-equipo-eliminar`, `av-integrante-agregar`, `av-integrante-quitar`. */
export const AvEquiposPropsSchema = z.object({ items: z.array(EquipoSchema).default([]), miembros: z.array(MiembroSchema).default([]), cargando: z.boolean().default(false), puedeGestionar: z.boolean().default(false), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvEquiposProps = z.infer<typeof AvEquiposPropsSchema>;

/** Props de la vista, por tag. */
export const ORGANIZACION_PROPS = {
  'av-organizacion': AvOrganizacionPropsSchema,
  'av-empresa-form': AvEmpresaFormPropsSchema,
  'av-invitar-form': AvInvitarFormPropsSchema,
  'av-miembros': AvMiembrosPropsSchema,
  'av-equipos': AvEquiposPropsSchema,
} as const;

// ---- de panel.schemas.ts ---------------------------------------------
/**
 * schemas.ts — props de la vista `panel` (dashboard).
 */

/** `<av-panel>` (shell): resumen cargado (o null mientras carga) y error. */
export const AvPanelPropsSchema = z.object({ resumen: ResumenSchema.nullable().default(null), error: z.string().default(''), version: z.number().default(0) });
export type AvPanelProps = z.infer<typeof AvPanelPropsSchema>;

/** `<av-kpis>`: tarjetas KPI a partir del resumen. */
export const AvKpisPropsSchema = z.object({ resumen: ResumenSchema.nullable().default(null) });
export type AvKpisProps = z.infer<typeof AvKpisPropsSchema>;

/** `<av-tareas-grafica>`: dona de tareas por estado. */
export const AvTareasGraficaPropsSchema = z.object({ tareas: ResumenSchema.shape.tareas.nullable().default(null) });
export type AvTareasGraficaProps = z.infer<typeof AvTareasGraficaPropsSchema>;

/** `<av-embudo-grafica>`: barras del CRM por etapa. */
export const AvEmbudoGraficaPropsSchema = z.object({ clientes: ResumenSchema.shape.clientes.nullable().default(null) });
export type AvEmbudoGraficaProps = z.infer<typeof AvEmbudoGraficaPropsSchema>;

/** `<av-notificaciones>`: lista de notificaciones del usuario; emite `av-notificaciones-leer { ids }`. */
export const AvNotificacionesPropsSchema = z.object({ items: z.array(NotificacionSchema).default([]), cargando: z.boolean().default(false) });
export type AvNotificacionesProps = z.infer<typeof AvNotificacionesPropsSchema>;

/** Props de la vista, por tag. */
export const PANEL_PROPS = {
  'av-panel': AvPanelPropsSchema,
  'av-kpis': AvKpisPropsSchema,
  'av-tareas-grafica': AvTareasGraficaPropsSchema,
  'av-embudo-grafica': AvEmbudoGraficaPropsSchema,
  'av-notificaciones': AvNotificacionesPropsSchema,
} as const;

// ---- de plugin.schemas.ts ---------------------------------------------
/**
 * schemas.ts — los TIPOS del CONTRATO DE PLUGIN de Avatar (`iswc-plugin/v1`): lo que el manifiesto
 * (`dist/cdn/plugin.json`) publica y lo que el gateway del kit lee para enrutar una ruta a una vista.
 *
 * Regla del repo: los tipos salen de `z.infer<>` y viven aqui; la logica hace `import type`.
 * El manifiesto lo escribe el build (`construirApp` del kit) y lo completa `src/utils/plugin-manifiesto.ts`.
 */

/** Una vista del manifiesto (forma v2): `titulo`, la pagina que abre (`ruta`, relativa al repo), sus tags y su layout. */
export const VistaPluginSchema = z.object({
  titulo: z.string().optional(),
  ruta: z.string(),
  tags: z.array(z.string()).default([]),
  layout: z.string().optional(),
});
export type VistaPlugin = z.infer<typeof VistaPluginSchema>;

/** Un layout (armazon) del manifiesto: los tags con los que se monta y, si tiene, la pagina que lo demuestra. */
export const LayoutPluginSchema = z.object({
  titulo: z.string().optional(),
  ruta: z.string().optional(),
  tags: z.array(z.string()).default([]),
});
export type LayoutPlugin = z.infer<typeof LayoutPluginSchema>;

/** El mapa de sellado del build (`asset-hashes.json`): `files` -> ruta -> hash. */
export const SellosSchema = z.object({
  v: z.number().optional(),
  files: z.record(z.string(), z.string()).default({}),
});
export type Sellos = z.infer<typeof SellosSchema>;

/** El manifiesto completo que publica la app: lo que `construirApp` escribe mas lo que lo completa la app. */
export const ManifiestoPluginSchema = z.object({
  schema: z.string(),
  app: z.string(),
  repo: z.string(),
  prefijo: z.string(),
  titulo: z.string().optional(),
  loader: z.string().optional(),
  kit: z.object({ repo: z.string(), sha: z.string() }).optional(),
  tags: z.record(z.string(), z.string()).default({}),
  deps: z.record(z.string(), z.array(z.string())).default({}),
  version: z.string().optional(),
  ruta: z.string().optional(),
  vistas: z.record(z.string(), VistaPluginSchema).optional(),
  layouts: z.record(z.string(), LayoutPluginSchema).optional(),
  rutas: z.record(z.string(), z.string()).optional(),
  datos: z.record(z.string(), z.unknown()).optional(),
  chunks: z.array(z.string()).optional(),
  hashes: z.record(z.string(), z.string()).optional(),
});
export type ManifiestoPlugin = z.infer<typeof ManifiestoPluginSchema>;

// ---- de proyectos.schemas.ts ---------------------------------------------
/**
 * schemas.ts — props de los componentes de la vista de proyectos (`view/proyectos/components/`) y las formas de
 * los datos que llegan del API para esta vista (proyectos, miembros, comentarios). Lo externo se parsea con `safeParse`.
 */

/** Proyecto (la fila que devuelve el API). */
export const ProyectoSchema = z.object({ iproyecto: z.number(), iempresa: z.number(), iequipo: z.number().nullable().optional(), nombre: z.string(), descripcion: z.string().nullable().optional(), estado: z.string(), finicio: z.string().nullable().optional(), ffin: z.string().nullable().optional() });
export type Proyecto = z.infer<typeof ProyectoSchema>;

/** Miembro de la empresa con su usuario (para asignar). */
export const ProyectosMiembroSchema = z.object({ iempresa: z.number(), iusuario: z.string(), rol: z.string().nullable().optional(), usuario: z.object({ iusuario: z.string(), nombre: z.string().nullable().optional() }).nullable().optional() });
export type ProyectosMiembro = z.infer<typeof ProyectosMiembroSchema>;

/** Equipo (para el formulario de proyecto). */
export const ProyectosEquipoSchema = z.object({ iequipo: z.number(), nombre: z.string() });
export type ProyectosEquipo = z.infer<typeof ProyectosEquipoSchema>;

/** Columna del tablero (para el formulario de tarea). */
export const ColumnaSchema = z.object({ icolumna: z.number(), nombre: z.string(), orden: z.number().nullable().optional(), cierra: z.boolean().nullable().optional() });
export type Columna = z.infer<typeof ColumnaSchema>;

/** Comentario de una tarea con su autor. */
export const ComentarioSchema = z.object({ icomentario: z.number(), itarea: z.number(), iusuario: z.string(), contenido: z.string(), creado: z.union([z.string(), z.date()]).nullable().optional(), autor: z.object({ iusuario: z.string(), nombre: z.string().nullable().optional() }).nullable().optional() });
export type Comentario = z.infer<typeof ComentarioSchema>;

/** Datos del formulario de tarea (lo que se envía al API). */
export const TareaDatosSchema = z.object({ itarea: z.number().nullable().default(null), iproyecto: z.number(), icolumna: z.number(), titulo: z.string().min(1), descripcion: z.string().nullable().default(null), prioridad: z.string().default('media'), asignado_a: z.string().nullable().default(null), fvence: z.string().nullable().default(null), etiquetas: z.array(z.string()).default([]) });
export type TareaDatos = z.infer<typeof TareaDatosSchema>;

/** Datos del formulario de proyecto. */
export const ProyectoDatosSchema = z.object({ nombre: z.string().min(1), descripcion: z.string().nullable().default(null), estado: z.string().default('activo'), finicio: z.string().nullable().default(null), ffin: z.string().nullable().default(null), iequipo: z.number().nullable().default(null) });
export type ProyectoDatos = z.infer<typeof ProyectoDatosSchema>;

/** `<av-proyectos>` (shell): id de la ruta (`/proyectos/` (id `iproyecto` en el historial)) y versión para forzar recarga. */
export const AvProyectosPropsSchema = z.object({ id: z.string().nullable().default(null), version: z.number().default(0) });
export type AvProyectosProps = z.infer<typeof AvProyectosPropsSchema>;

/** `<av-tablero>`: tablero cargado, si se puede mover/crear. */
export const AvTableroPropsSchema = z.object({ tablero: TableroSchema.nullable().default(null), cargando: z.boolean().default(false), puedeMover: z.boolean().default(false) });
export type AvTableroProps = z.infer<typeof AvTableroPropsSchema>;

/** `<av-tarea-form>`: diálogo crear/editar. */
export const AvTareaFormPropsSchema = z.object({ abierto: z.boolean().default(false), tarea: TareaTableroSchema.nullable().default(null), iproyecto: z.number().nullable().default(null), icolumna: z.number().nullable().default(null), columnas: z.array(ColumnaSchema).default([]), miembros: z.array(ProyectosMiembroSchema).default([]), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvTareaFormProps = z.infer<typeof AvTareaFormPropsSchema>;

/** `<av-tarea-detalle>`: cajón con la tarea y sus comentarios. */
export const AvTareaDetallePropsSchema = z.object({ abierto: z.boolean().default(false), tarea: TareaTableroSchema.nullable().default(null), comentarios: z.array(ComentarioSchema).default([]), puedeComentar: z.boolean().default(false), puedeEditar: z.boolean().default(false), puedeEliminar: z.boolean().default(false), ocupado: z.boolean().default(false) });
export type AvTareaDetalleProps = z.infer<typeof AvTareaDetallePropsSchema>;

/** `<av-proyecto-form>`: diálogo nuevo proyecto. */
export const AvProyectoFormPropsSchema = z.object({ abierto: z.boolean().default(false), equipos: z.array(ProyectosEquipoSchema).default([]), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvProyectoFormProps = z.infer<typeof AvProyectoFormPropsSchema>;

/** Props de la vista, por tag. */
export const PROYECTOS_PROPS = {
  'av-proyectos': AvProyectosPropsSchema,
  'av-tablero': AvTableroPropsSchema,
  'av-tarea-form': AvTareaFormPropsSchema,
  'av-tarea-detalle': AvTareaDetallePropsSchema,
  'av-proyecto-form': AvProyectoFormPropsSchema,
} as const;

// ---- de rrhh.schemas.ts ---------------------------------------------
/**
 * schemas.ts — recursos humanos (`view/rrhh/`): empleados, asistencias, solicitudes y el resumen
 * (`empleados/resumen`), más los datos de los formularios y las props de los componentes de la vista. Lo externo se
 * parsea con `safeParse`.
 */

export const ESTADOS_EMPLEADO = ['activo', 'vacaciones', 'licencia', 'retirado'] as const;
export const ESTADOS_ASISTENCIA = ['presente', 'ausente', 'retardo', 'vacaciones'] as const;
export const TIPOS_SOLICITUD = ['vacaciones', 'permiso', 'certificado'] as const;
export const ESTADOS_SOLICITUD = ['pendiente', 'aprobada', 'rechazada'] as const;

const fechaRrhh = z.union([z.string(), z.date()]).nullable().optional();

/** Empleado. */
export const EmpleadoSchema = z.object({
  iempleado: z.number(),
  iempresa: z.number(),
  iusuario: z.string().nullable().optional(),
  nombre: z.string(),
  email: z.string().nullable().optional(),
  departamento: z.string().nullable().optional(),
  cargo: z.string().nullable().optional(),
  salario: z.coerce.number().nullable().optional(),
  estado: z.string(),
  fingreso: fechaRrhh,
  creado: fechaRrhh,
});
export type Empleado = z.infer<typeof EmpleadoSchema>;

/** Asistencia de un empleado en una fecha. */
export const AsistenciaSchema = z.object({ iempleado: z.number(), fecha: z.union([z.string(), z.date()]), iempresa: z.number(), estado: z.string(), entrada: z.string().nullable().optional(), salida: z.string().nullable().optional() });
export type Asistencia = z.infer<typeof AsistenciaSchema>;

/** Solicitud (vacaciones, permiso, certificado). */
export const SolicitudSchema = z.object({
  isolicitud: z.number(),
  iempresa: z.number(),
  iempleado: z.number(),
  tipo: z.string(),
  desde: fechaRrhh,
  hasta: fechaRrhh,
  motivo: z.string().nullable().optional(),
  estado: z.string(),
  resuelto_por: z.string().nullable().optional(),
  comentario: z.string().nullable().optional(),
  resuelto: fechaRrhh,
  creado: fechaRrhh,
});
export type Solicitud = z.infer<typeof SolicitudSchema>;

/** `GET empleados/resumen`. */
export const ResumenRrhhSchema = z.object({
  iempresa: z.number(),
  empleados: z.number(),
  por_estado: z.record(z.string(), z.number()),
  asistencia_hoy: z.object({ presente: z.number(), ausente: z.number(), retardo: z.number(), vacaciones: z.number(), sin_marcar: z.number(), porcentaje: z.number() }),
  solicitudes_pendientes: z.number(),
  nomina_mensual: z.number(),
});
export type ResumenRrhh = z.infer<typeof ResumenRrhhSchema>;

/** Datos del formulario de empleado. */
export const EmpleadoDatosSchema = z.object({
  iempleado: z.number().nullable().default(null),
  nombre: z.string().trim().min(1).max(160),
  email: z.string().email().max(160).nullable().default(null),
  departamento: z.string().max(80).nullable().default(null),
  cargo: z.string().max(120).nullable().default(null),
  salario: z.number().min(0),
  estado: z.enum(ESTADOS_EMPLEADO),
  fingreso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  iusuario: z.string().nullable().default(null),
});
export type EmpleadoDatos = z.infer<typeof EmpleadoDatosSchema>;

/** Marca de asistencia (lo que va a `empleado/{id}/asistencia`). */
export const MarcaAsistenciaSchema = z.object({ iempleado: z.number(), estado: z.enum(ESTADOS_ASISTENCIA), fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), entrada: z.string().regex(/^\d{2}:\d{2}$/).nullable().default(null), salida: z.string().regex(/^\d{2}:\d{2}$/).nullable().default(null) });
export type MarcaAsistencia = z.infer<typeof MarcaAsistenciaSchema>;

/** Datos del formulario de solicitud. */
export const SolicitudDatosSchema = z
  .object({ iempleado: z.number(), tipo: z.enum(TIPOS_SOLICITUD), desde: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), hasta: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), motivo: z.string().max(2000).nullable().default(null) })
  .refine((v) => v.hasta >= v.desde, 'La fecha final no puede ser anterior a la inicial');
export type SolicitudDatos = z.infer<typeof SolicitudDatosSchema>;

/** Miembro de la empresa (para vincular un empleado con su usuario). */
export const MiembroRrhhSchema = z.object({ iusuario: z.string(), usuario: z.object({ iusuario: z.string(), nombre: z.string().nullable().optional() }).nullable().optional() });
export type MiembroRrhh = z.infer<typeof MiembroRrhhSchema>;

/** Fila del día de asistencia: empleado + su marca (si la hay). */
export const FilaAsistenciaSchema = z.object({ iempleado: z.number(), nombre: z.string(), cargo: z.string(), departamento: z.string(), estadoEmpleado: z.string(), estado: z.string().nullable(), entrada: z.string().nullable(), salida: z.string().nullable() });
export type FilaAsistencia = z.infer<typeof FilaAsistenciaSchema>;


/** `<av-rrhh>` (shell). */
export const AvRrhhPropsSchema = z.object({ id: z.string().nullable().default(null), version: z.number().default(0) });
export type AvRrhhProps = z.infer<typeof AvRrhhPropsSchema>;

/** `<av-rrhh-grafica>`: asistencia de hoy y plantilla por departamento. */
export const AvRrhhGraficaPropsSchema = z.object({ resumen: ResumenRrhhSchema.nullable().default(null), departamentos: z.array(z.object({ nombre: z.string(), cantidad: z.number() })).default([]) });
export type AvRrhhGraficaProps = z.infer<typeof AvRrhhGraficaPropsSchema>;

/** `<av-asistencia-dia>`: control de asistencia de una fecha. */
export const AvAsistenciaDiaPropsSchema = z.object({ fecha: z.string().default(''), filas: z.array(FilaAsistenciaSchema).default([]), cargando: z.boolean().default(false), puedeMarcar: z.boolean().default(false), ocupados: z.array(z.number()).default([]) });
export type AvAsistenciaDiaProps = z.infer<typeof AvAsistenciaDiaPropsSchema>;

/** Solicitud lista para pintar (con el nombre del empleado). */
export const SolicitudVistaSchema = SolicitudSchema.extend({ empleado: z.string() });
export type SolicitudVista = z.infer<typeof SolicitudVistaSchema>;

/** `<av-solicitudes>`: solicitudes filtradas por estado. */
export const AvSolicitudesPropsSchema = z.object({ solicitudes: z.array(SolicitudVistaSchema).nullable().default(null), filtro: z.string().default('pendiente'), puedeResolver: z.boolean().default(false), compacto: z.boolean().default(false), ocupados: z.array(z.number()).default([]) });
export type AvSolicitudesProps = z.infer<typeof AvSolicitudesPropsSchema>;

/** `<av-empleado-form>`: diálogo de empleado. */
export const AvEmpleadoFormPropsSchema = z.object({ abierto: z.boolean().default(false), empleado: EmpleadoSchema.nullable().default(null), miembros: z.array(MiembroRrhhSchema).default([]), puedeEscribir: z.boolean().default(false), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvEmpleadoFormProps = z.infer<typeof AvEmpleadoFormPropsSchema>;

/** `<av-solicitud-form>`: diálogo de nueva solicitud. */
export const AvSolicitudFormPropsSchema = z.object({ abierto: z.boolean().default(false), empleados: z.array(EmpleadoSchema).default([]), iempleado: z.number().nullable().default(null), ocupado: z.boolean().default(false), error: z.string().default('') });
export type AvSolicitudFormProps = z.infer<typeof AvSolicitudFormPropsSchema>;

/** Props de la vista, por tag. */
export const RRHH_PROPS = {
  'av-rrhh': AvRrhhPropsSchema,
  'av-rrhh-grafica': AvRrhhGraficaPropsSchema,
  'av-asistencia-dia': AvAsistenciaDiaPropsSchema,
  'av-solicitudes': AvSolicitudesPropsSchema,
  'av-empleado-form': AvEmpleadoFormPropsSchema,
  'av-solicitud-form': AvSolicitudFormPropsSchema,
} as const;

/** El estado de una web estática ISWC (el objeto que viaja en `?s=`). */
export type EstadoSpa = Record<string, unknown>;

/** Lo que usa `spa-estado.ts` de los helpers del kit (`doc-demo-estado.min.mjs`). */
export type KitEstado = { codificarEstado: (e: unknown) => string; leerEstado: () => unknown };

/** El entorno del clic de `av-link`: la historia del navegador y dónde se avisa de la ruta. */
export type EntornoClic = { history: { pushState: (d: unknown, t: string, u: string) => void }; dispatch: (e: Event) => void };

/** Un nodo del diagrama de vistas (una vista). */
export type NodoDiagrama = { id: string; label: string; shape?: string; desc?: string };
