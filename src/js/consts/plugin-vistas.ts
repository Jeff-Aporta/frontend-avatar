/**
 * plugin-vistas.ts — las VISTAS, los LAYOUTS y las RUTAS que Avatar publica como plugin.
 *
 * Fuente unica: la tabla de paginas (`consts/paginas.ts`) y el registro de tags (`kit-tags.ts`). Nada se escribe a mano:
 * una vista nueva es una fila de la tabla de paginas y su manifest sale solo.
 *
 * Que significa cada cosa (contrato `iswc-plugin/v1` del kit):
 *   - vista   una pantalla de la app: la pagina que abre (`ruta`, RELATIVA AL REPO), los tags que la montan y el layout que usa.
 *   - layout  el armazon de la app (el shell): los tags con los que se levanta.
 *   - ruta    la URL publica que abre una vista (`/panel` -> `panel`): lo que enruta el gateway del kit.
 *   - datos   de donde saca los datos la app (informativo).
 */
import { FAMILIA_TAGS, PREFIJO, VIEW_FAMILIAS, VIEW_TAGS, APP_TAGS } from '../kit-tags.js';
import { PAGINAS } from './paginas.js';
import { PLUGIN_DATOS, PLUGIN_TITULO } from './plugin.js';
import type { LayoutPlugin, VistaPlugin } from './schemas/plugin/schemas.js';
/** La pagina de una vista, relativa al repo: `acceso/index.html`, `panel/index.html`… (la portada es `index.html`). */
const paginaDe = (ruta: string): string => `${ruta}index.html`;

/** Los tags PROPIOS de una vista (sus componentes y los de las familias que carga), sin los del kit. */
function tagsPropios(vista: string): string[] {
  const familias = (VIEW_FAMILIAS[vista] ?? []).flatMap((f) => FAMILIA_TAGS[f]);
  const propios = (VIEW_TAGS as Record<string, readonly string[]>)[vista] ?? [];
  return [...propios, ...familias].filter((t) => t.startsWith(`${PREFIJO}-`));
}

/**
 * Las vistas del manifiesto: una por pagina de la tabla mas el explorador de demos.
 *
 * La ruta es RELATIVA AL REPO (`panel/index.html`), como espera el gateway: quien enruta `/panel` monta los tags
 * de la vista `panel` y lleva al consumidor a esa pagina.
 */
export function vistasPlugin(): Record<string, VistaPlugin> {
  const vistas: Record<string, VistaPlugin> = {};
  for (const p of PAGINAS) {
    vistas[p.vista] = {
      titulo: p.titulo,
      ruta: paginaDe(p.ruta),
      tags: tagsPropios(p.vista),
      layout: 'app',
    };
  }
  // El explorador de demos (la galeria de la app): no trae tags propios, la monta el shell del kit.
  vistas.demo = { titulo: 'Demos de Avatar', ruta: 'view/demo/index.html', tags: [], layout: 'app' };
  return vistas;
}

/** Los armazones de la app: el shell (`av-app` y los transversales) con el que se levanta cualquier vista. */
export function layoutsPlugin(): Record<string, LayoutPlugin> {
  return {
    app: {
      titulo: PLUGIN_TITULO,
      ruta: 'index.html',
      tags: [...APP_TAGS].filter((t) => t.startsWith(`${PREFIJO}-`)),
    },
  };
}

/** Las rutas publicas que abre la app: `/panel` -> `panel`. La portada es `/`. */
export function rutasPlugin(): Record<string, string> {
  const rutas: Record<string, string> = {};
  for (const p of PAGINAS) {
    const ruta = p.ruta ? `/${p.ruta.replace(/\/$/, '')}` : '/';
    rutas[ruta] = p.vista;
  }
  rutas['/demo'] = 'demo';
  return rutas;
}

/** De donde saca sus datos el plugin (informativo). */
export function datosPlugin(): Record<string, string> {
  return { ...PLUGIN_DATOS };
}
