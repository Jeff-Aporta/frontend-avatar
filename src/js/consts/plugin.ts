/**
 * plugin.ts — la identidad y la version del CONTRATO DE PLUGIN de Avatar (`iswc-plugin/v1`).
 *
 * El manifiesto (`dist/cdn/plugin.json`) lo escribe el build (`construirApp` del kit, al pin del kit) y lo completa
 * `src/utils/plugin-manifiesto.ts` con las vistas, los layouts, las rutas y los datos.
 *
 * `PLUGIN_VERSION` es la version del CONTRATO publico (los tags `av-`, sus atributos y sus rutas), no la del build:
 * se sube a mano cuando cambia algo que un consumidor usa. Regla: mismo prefijo mayor mientras el contrato no rompa.
 */
import { API_PUBLICADA } from './config.js';

/** El nombre del plugin en el catalogo del kit: el prefijo de sus tags (`av-`) y el de su repo. */
export const PLUGIN_APP = 'frontend-avatar';

/** El repo donde se publica `dist/cdn/` (jsDelivr lo sirve con `gh/<repo>@<sha>/dist/cdn/`). */
export const PLUGIN_REPO = 'Jeff-Aporta/frontend-avatar';

/** El titulo que muestra el gateway cuando enruta a una vista de Avatar. */
export const PLUGIN_TITULO = 'Avatar';

/** La version del contrato publico del plugin. */
export const PLUGIN_VERSION = '1.0.0';

/** La carpeta publicada del plugin DENTRO del repo: `dist/cdn/` (el repo ES la app: no hay monorepo). */
export const PLUGIN_RUTA = 'dist/cdn/';

/** La carpeta de la app DENTRO del repo: vacia (la app es el repo entero). */
export const PLUGIN_CARPETA_REPO = '';

/** De donde saca sus datos el plugin (informativo: el gateway no lo usa, pero lo publica el manifiesto). */
export const PLUGIN_DATOS = {
  api: API_PUBLICADA,
  sesion: 'plugin identity de DER (controladores que sirve el API)',
  tiempoReal: 'websocket del API (ticket por sala)',
};
