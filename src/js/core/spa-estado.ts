/**
 * spa-estado.ts — navegación `?s=` para webs estáticas ISWC (estándar del kit: un JSON en base64url).
 * Los helpers `leerEstado` y `codificarEstado` NO se copian: salen del kit por CDN, al mismo SHA que fija `iswc.ts`.
 * Lo usan `av-link` (modo genérico) y `av-spa-redirect`. Todo lo que toca el entorno entra por parámetros para poder probarlo sin navegador.
 */
import type { EntornoClic, EstadoSpa, KitEstado } from '../consts/schemas.js';
import { ISWC_LOADER_HREF } from '../iswc.js';

export type { EntornoClic, EstadoSpa };

const KIT_ESTADO = ISWC_LOADER_HREF.replace(/core\/loader\.min\.mjs$/, 'core/doc-demo-estado.min.mjs');
const kit = (await import(KIT_ESTADO)) as KitEstado;

export const codificarEstado = (e: EstadoSpa): string => kit.codificarEstado(e);

const esObjeto = (v: unknown): v is EstadoSpa => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Acepta un objeto o su JSON; cualquier otra cosa (o un JSON roto) es `null`. Nunca lanza. */
export function validarEstado(bruto: unknown): EstadoSpa | null {
  let v = bruto;
  if (typeof v === 'string') {
    try {
      v = JSON.parse(v);
    } catch {
      return null;
    }
  }
  return esObjeto(v) ? v : null;
}

/** El estado de la URL actual (`?s=`), o `null` si falta o es inválido. */
export const estadoActual = (): EstadoSpa | null => validarEstado(kit.leerEstado());

const canonico = (v: unknown): string =>
  Array.isArray(v)
    ? `[${v.map(canonico).join(',')}]`
    : esObjeto(v)
    ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonico(v[k])}`).join(',')}}`
    : JSON.stringify(v);

/** ¿Dos estados son el mismo (sin importar el orden de las claves)? */
export const mismoEstado = (a: EstadoSpa | null, b: EstadoSpa | null): boolean => a !== null && b !== null && canonico(a) === canonico(b);

/** `?s=<estado>` resuelto contra la base del documento; sin estado válido, la raíz. */
export function hrefDeEstado(estado: EstadoSpa | null, base: string = document.baseURI): string {
  const u = new URL(base);
  u.search = '';
  u.hash = '';
  if (estado) u.searchParams.set('s', codificarEstado(estado));
  return u.href;
}

/** ¿Es un clic normal, sin teclas que piden otra pestaña? */
export const esClicSimple = (e: Pick<MouseEvent, 'button' | 'ctrlKey' | 'metaKey' | 'shiftKey' | 'altKey'>): boolean =>
  e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;

const ENTORNO = (): EntornoClic => ({ history, dispatch: (ev) => globalThis.dispatchEvent(ev) });

/** Cambia la URL sin recargar y avisa con `iswc:ruta` en `window`. */
export function navegar(href: string, estado: EstadoSpa, entorno: EntornoClic = ENTORNO()): void {
  entorno.history.pushState({}, '', href);
  entorno.dispatch(new CustomEvent('iswc:ruta', { detail: estado }));
}

/** Rastreadores y vistas previas de enlaces: leen la página estática, así que no se les redirige. */
const RASTREADOR = /bot\b|crawl|spider|slurp|facebookexternalhit|facebookcatalog|whatsapp\/|telegram|slack|discord|linkedin|pinterest|skypeuripreview|embedly|preview|lighthouse/i;
export const esRastreador = (agente: string): boolean => RASTREADOR.test(agente);

/** Clic normal sin modificadores: navega por `pushState` y avisa con `iswc:ruta` en `window`. Devuelve si lo atendió. */
export function manejarClic(
  e: Pick<MouseEvent, 'button' | 'ctrlKey' | 'metaKey' | 'shiftKey' | 'altKey' | 'defaultPrevented' | 'preventDefault'>,
  href: string,
  estado: EstadoSpa,
  entorno: EntornoClic = ENTORNO(),
): boolean {
  if (e.defaultPrevented || !esClicSimple(e)) return false;
  e.preventDefault();
  navegar(href, estado, entorno);
  return true;
}

/** Destino de la redirección de una página estática: raíz + `?s=` + los `utm_*` de la URL de entrada. */
export function urlRedireccion(raiz: string, estado: EstadoSpa, busqueda: string): string {
  const u = new URL(raiz);
  u.search = '';
  u.hash = '';
  u.searchParams.set('s', codificarEstado(estado));
  for (const [k, v] of new URLSearchParams(busqueda)) if (k.startsWith('utm_')) u.searchParams.set(k, v);
  return u.href;
}
