/**
 * controllers.schemas.ts — tipos de los controllers de cliente que sirve el API (`GET {api}/public-controllers`): el
 * manifiesto (Zod) y los tipos que publica el API en el `.d.ts` de cada módulo (las filas, los controllers y las ops).
 * El front no declara las entidades: las lee del `.d.ts` que sirve el API (el pin de `deno.json`).
 */
import { z } from '../../base/zod.js';
import type { Cliente as ClienteArchivosServido, ConfigCliente } from '@avatar/archivos';
import type { Cliente as ClienteDominioServido } from '@avatar/dominio';
import type { Cliente as ClienteErroresServido } from '@avatar/errores';
import type { Cliente as ClienteIdentityServido } from '@avatar/identity';
import type { Cliente as ClientePermisosServido } from '@avatar/permissions';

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
export type Controlador<C> = C & {
  query(filtros?: FiltrosQuery, ctx?: { include?: Record<string, boolean> }): Promise<FilasDe<C>[]>;
  pojo(fila?: Partial<FilasDe<C>>): FilasDe<C>;
};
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
