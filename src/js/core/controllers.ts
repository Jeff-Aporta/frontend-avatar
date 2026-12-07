/**
 * controllers.ts — carga los controllers de cliente que sirve el API (`GET {api}/public-controllers`): el manifiesto, el
 * núcleo y un módulo por plugin y por las entidades del API. Cada módulo se importa por su URL (lleva el hash del
 * contenido: la URL ES la versión), así que un módulo cacheado nunca se mezcla con rutas nuevas. El token de sesión no
 * lo lleva el módulo: lo pone la app (`crear({ baseUrl, token })`).
 *
 * Los tipos de cada módulo salen del `.d.ts` que el API publica junto a él (el pin de `deno.json`); aquí solo se
 * comprueba que el módulo trae su fábrica de clientes.
 */
import { ZManifiestoControllers } from '../consts/schemas/controllers.schemas.js';

/** La base del API sin `/` final. */
function sinBarra(api: string): string {
  return api.replace(/\/+$/, '');
}

/** La URL de un archivo del manifiesto (los `url` son relativos a la base del API). */
export function urlArchivo(api: string, url: string): string {
  if (/^https?:\/\//.test(url)) return url;
  return `${sinBarra(api)}/${url.replace(/^\/+/, '')}`;
}

/** El manifiesto que sirve el API (validado): la versión, el núcleo y los módulos. */
export async function manifiesto(api: string): Promise<ReturnType<typeof ZManifiestoControllers.parse>> {
  const r = await fetch(`${sinBarra(api)}/public-controllers`, { headers: { accept: 'application/json' } });
  if (!r.ok) throw new Error(`El API no sirvió los controllers de cliente (${r.status})`);
  return ZManifiestoControllers.parse(await r.json());
}

/** Los módulos ya importados, por URL (la URL lleva el hash: la URL ES la versión). */
const importados = new Map<string, unknown>();

/**
 * El módulo que el API publica con ese nombre, importado (una vez por URL). El módulo se valida con el Zod del
 * `*.schemas.ts` de su tipo: su forma es la del `.d.ts` que el API publica.
 */
export async function modulo<T>(api: string, nombre: string, valida: (v: unknown) => T): Promise<T> {
  const m = await manifiesto(api);
  const info = m.modulos.find((x) => x.nombre === nombre);
  if (!info) throw new Error(`El API no publica el módulo «${nombre}»`);
  const url = urlArchivo(api, info.url);
  const ya = importados.get(url);
  if (ya) return valida(ya);
  const bruto: unknown = await import(url);
  const cliente = valida(bruto);
  importados.set(url, cliente);
  return cliente;
}
