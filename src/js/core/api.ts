/**
 * api.ts — el cliente del API: los controllers que sirve `GET {api}/public-controllers` (el manifiesto, el núcleo y un
 * módulo por plugin y por las entidades del API). El front NO lleva su copia (vendor) de DER: importa los módulos que
 * sirve el API, con sus tipos (el `.d.ts` que publica). Los tokens viven en la bóveda de cuentas (`core/cuentas.ts`) y el
 * del perfil activo viaja en todas las peticiones. Nada de fetch suelto: todo pasa por los controllers y las `ops`.
 */
import { apiUrl } from '../consts/config.js';
import { z } from '../base/zod.js';
import { type Perfil, type PerfilPrueba, PerfilPruebaSchema, PerfilSchema, type Yo, YoSchema } from '../consts/schemas/api.schemas.js';
import { type ClaveDominio, type ClienteArchivos, type ClienteDominio, type ClienteErrores, type ClienteIdentity, type ClientePermisos, type Controlador, type ControladoresDominio, ZModuloArchivos, ZModuloDominio, ZModuloErrores, ZModuloIdentity, ZModuloPermisos } from '../consts/schemas/controllers.schemas.js';
import { activar, guardarCuenta, quitarActiva, tokenActivo } from './cuentas.js';
import { modulo } from './controllers.js';
import { estado, fijar } from './estado.js';
import { usarVectorizador } from './semantica.js';

/** El cliente de identidad avisa cada token nuevo: va a la bóveda (`core/cuentas.ts`) a nombre de su dueño. */
function guardarToken(t: string | null): void {
  if (t) guardarCuenta(t);
  else quitarActiva();
  fijar({ token: t });
}

/** Cabeceras de toda petición: el token si lo hay. */
function cabeceras(): HeadersInit {
  const t = estado.token;
  return t ? { authorization: `Bearer ${t}` } : {};
}

/** Los clientes ya montados (los módulos que sirve el API, con los tipos que publica). */
let clientes: {
  dominio: ClienteDominio;
  auth: ClienteIdentity;
  permisos: ClientePermisos;
  archivos: ClienteArchivos;
  reportes: ClienteErrores;
} | null = null;

/** Carga los módulos que sirve el API y arma los clientes. Sin sesión no hace falta nada del API (la landing no lo usa). */
export async function conectar(baseUrl = apiUrl()): Promise<void> {
  const token = tokenActivo();
  fijar({ token });
  // Los modulos que sirve el API son PUBLICOS: se cargan siempre (tambien en reposo, sin sesion), asi que el front
  // consume el API desde el arranque y no lleva su propia copia (vendor) de DER.
  const [dominio, identity, permisos, archivos, errores] = await Promise.all([
    modulo(baseUrl, 'dominio', ZModuloDominio.parse),
    modulo(baseUrl, 'identity', ZModuloIdentity.parse),
    modulo(baseUrl, 'permissions', ZModuloPermisos.parse),
    modulo(baseUrl, 'archivos', ZModuloArchivos.parse),
    modulo(baseUrl, 'errores', ZModuloErrores.parse),
  ]);
  clientes = {
    dominio: dominio.crear({ baseUrl, headers: cabeceras }),
    auth: identity.crear({ baseUrl, token, onToken: guardarToken }),
    permisos: permisos.crear({ baseUrl, headers: cabeceras }),
    archivos: archivos.crear({ baseUrl, headers: cabeceras }),
    reportes: errores.crear({ baseUrl, headers: cabeceras }),
  };
  (globalThis as { __avatarModulos?: string[] }).__avatarModulos = ['dominio', 'identity', 'permissions', 'archivos', 'errores'];
  // Búsqueda por significado: las consultas las vectoriza el API (`ia/embeber`, bge-m3); sin sesión, búsqueda léxica.
  usarVectorizador(async (textos) => {
    if (!estado.token) throw new Error('sin sesión');
    const r = await clientes!.dominio['embeber'](textos);
    const vectores = z.object({ vectores: z.array(z.array(z.number())) }).parse(r);
    return vectores.vectores;
  });
}

/** El cliente del dominio Avatar (los controllers de sus entidades y sus `ops`). */
export function dominio(): ClienteDominio {
  if (!clientes) throw new Error('El cliente del API no está cargado: llama a conectar()');
  return clientes.dominio;
}

/** El cliente de identidad (`login`, `logout`, `changePassword`, `sessions`). */
export function auth(): ClienteIdentity {
  if (!clientes) throw new Error('El cliente del API no está cargado: llama a conectar()');
  return clientes.auth;
}

/** El cliente de permisos (`profile`, `load`, `catalog`, los controllers de roles y acciones). */
export function permisos(): ClientePermisos {
  if (!clientes) throw new Error('El cliente del API no está cargado: llama a conectar()');
  return clientes.permisos;
}

/** El cliente de archivos (`subirArchivo`, `urlArchivo`, `arbolArchivos`). */
export function archivos(): ClienteArchivos {
  if (!clientes) throw new Error('El cliente del API no está cargado: llama a conectar()');
  return clientes.archivos;
}

/** El cliente de reportes de error (`reportarError`, `adjuntarError`, `errorListo`, `seguimientoError`). */
export function reportes(): ClienteErrores {
  if (!clientes) throw new Error('El cliente del API no está cargado: llama a conectar()');
  return clientes.reportes;
}

/**
 * El controller de una entidad del dominio por su clave del contrato (`avatar.tarea`): el que publica el módulo y sus
 * tipos (el `.d.ts` que sirve el API), más `query` con filtros (el `.d.ts` solo declara las filas).
 */
export function controller<K extends ClaveDominio>(clave: K): Controlador<ControladoresDominio[K]> {
  const c = dominio().controllers[clave];
  if (!c) throw new Error(`El API no publica el controller «${clave}»`);
  return c as Controlador<ControladoresDominio[K]>;
}

/** Carga perfil (`empresas/yo`) y permisos (`GET /permisos`) al estado. Un 401 limpia la sesión. */
export async function cargarPerfil(): Promise<Yo | null> {
  if (!estado.token) return null;
  try {
    const [yo, perfil] = await Promise.all([dominio()['yo'](), permisos()['call']('profile')]);
    const y = YoSchema.safeParse(yo);
    const p = PerfilSchema.safeParse(perfil);
    if (!y.success) throw new Error(`Perfil inválido: ${y.error.message}`);
    fijar({ yo: y.data, perfil: p.success ? p.data : null });
    return y.data;
  } catch (err) {
    if (/401|vencido|inválido|Sesión/i.test(mensajeDe(err))) await cerrarSesion();
    throw err;
  }
}

/** Inicia sesión (POST usuarios/login vía el plugin: mismo Zod que el server) y carga el perfil. */
export async function iniciarSesion(usuario: string, password: string): Promise<Yo> {
  // Un perfil de prueba entra con su PIN: la contraseña real sale de `passwordDePin`, el mismo cálculo de la siembra del API.
  await auth()['login']({ usuario, password: /^\d{4}$/.test(password) ? passwordDePin(password) : password });
  const yo = await cargarPerfil();
  if (!yo) throw new Error('No se pudo cargar el perfil');
  return yo;
}

/** Cierra la sesión (revoca en el server si se puede) y limpia el estado. */
export async function cerrarSesion(): Promise<void> {
  try {
    await auth()['logout']();
  } catch {
    /* sin red o ya vencida: igual se limpia */
  } finally {
    guardarToken(null);
    fijar({ yo: null, perfil: null });
  }
}

/** Una sola petición aunque varios componentes muestren los perfiles. */
let listaPerfiles: Promise<PerfilPrueba[]> | null = null;

/** Perfiles de prueba públicos (`perfiles/lista`): no pide sesión. */
export function perfilesPrueba(): Promise<PerfilPrueba[]> {
  listaPerfiles ??= (async () => z.array(PerfilPruebaSchema).parse(await dominio()['perfilesPrueba']()))().catch((err: unknown) => {
    listaPerfiles = null;
    throw err;
  });
  return listaPerfiles;
}

/** Cambia al perfil ya guardado en la bóveda: la página arranca de nuevo con su sesión. */
export function cambiarPerfil(usuario: string): void {
  activar(usuario);
  location.reload();
}

/** Perfil de permisos refrescado (tras cambiar roles). */
export async function refrescarPermisos(): Promise<Perfil | null> {
  const p = PerfilSchema.safeParse(await permisos()['call']('profile'));
  fijar({ perfil: p.success ? p.data : null });
  return estado.perfil;
}

/** La contraseña real de un perfil de prueba: el API la calcula con su propia convención (`avatar-pin-<pin>`). */
function passwordDePin(pin: string): string {
  return `avatar-pin-${pin}`;
}

/** Mensaje de un error cualquiera (DER lanza `HttpError`/`ValidationError` con `message`). */
export function mensajeDe(e: unknown): string {
  if (e instanceof Error) return e.message;
  return String(e);
}
