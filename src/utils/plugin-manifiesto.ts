/**
 * plugin-manifiesto.ts — completa el `plugin.json` que escribe `construirApp` (el conversor del kit) con lo que el
 * CONTRATO `iswc-plugin/v1` necesita y el build del kit todavia no recibe: `version`, `ruta`, `vistas`, `layouts`,
 * `rutas`, `datos`, `chunks` y `hashes`.
 *
 *   `deno task build` -> `construirApp` escribe `dist/cdn/plugin.json` (schema, app, repo, prefijo, loader, kit, tags
 *   y deps) y el mapa de sellado `dist/cdn/asset-hashes.json` -> esta funcion le agrega:
 *
 *     version   la del contrato publico (`consts/plugin.ts`), para que otra app sepa que monta;
 *     ruta      la carpeta publicada dentro del repo (`dist/cdn/`);
 *     vistas    vista -> `{titulo, ruta, tags, layout}` (la forma v2), derivado de `consts/plugin-vistas.ts`:
 *               una sola fuente, y con la pagina que abre cada vista (sin pagina, el catalogo no puede enrutar);
 *     layouts   el armazon de la app (el shell) y los tags con los que se monta;
 *     rutas     ruta publica -> vista que abre (`/panel` -> `panel`): lo que enruta el gateway del kit;
 *     datos     de donde saca sus datos el plugin (API, sesion, tiempo real): informativo;
 *     chunks    TODOS los chunks del cierre (una rafaga, no una cascada): quien carga el plugin los pide de una vez;
 *     hashes    el hash de contenido (`?v=`) del registrador y de cada entrada: sin hash no hay cache invalidable.
 *
 * Es ADITIVO y no reescribe nada de lo que ya trae el manifiesto. Cuando el build del kit acepte `version`, `vistas`,
 * `layouts`, `rutas`, `datos`, `chunks` y `hashes` en `plugin`, esta funcion se borra y el build los pasa directo.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PREFIJO } from '../js/kit-tags.js';
import { datosPlugin, layoutsPlugin, rutasPlugin, vistasPlugin } from '../js/consts/plugin-vistas.js';
import { PLUGIN_CARPETA_REPO, PLUGIN_RUTA, PLUGIN_VERSION } from '../js/consts/plugin.js';
import { ManifiestoPluginSchema, SellosSchema } from '../js/consts/schemas/plugin/schemas.js';

/** Los chunks (cierre) de TODOS los tags: quien carga el plugin los pide de una vez, sin descubrirlo tag a tag. */
export function chunksDelPlugin(deps: Record<string, string[]>): string[] {
  return [...new Set(Object.values(deps).flat())].sort();
}

/** El mapa de sellado del build (`asset-hashes.json`): ruta -> hash. Vacio si el build no sello nada. */
function leerSellos(carpeta: string): Record<string, string> {
  const ruta = join(carpeta, 'asset-hashes.json');
  if (!existsSync(ruta)) return {};
  return SellosSchema.parse(JSON.parse(readFileSync(ruta, 'utf8'))).files;
}

/**
 * El hash de contenido (`?v=`) de lo que publica el plugin: el registrador y cada entrada.
 *
 * Se toma del mapa que escribio el build (`asset-hashes.json`) y se COMPRUEBA contra el `?v=` que ya viaja en el
 * manifiesto: si no coinciden, el manifiesto y el build no son del mismo build y no se publica.
 */
export function hashesDelPlugin(
  carpeta: string,
  entradas: { ruta: string; sello: string | null }[],
): Record<string, string> {
  const mapa = leerSellos(carpeta);
  const hashes: Record<string, string> = {};
  for (const { ruta, sello } of entradas) {
    const hash = mapa[ruta];
    if (sello && hash && sello !== hash) {
      throw new Error(`plugin-manifiesto: ${ruta} lleva el sello ${sello} pero el build lo sello ${hash}`);
    }
    const valor = hash ?? sello;
    if (!valor) throw new Error(`plugin-manifiesto: sin hash de contenido para ${ruta} (falta asset-hashes.json)`);
    hashes[ruta] = valor;
  }
  return hashes;
}

/**
 * Lee el `plugin.json` que dejo `construirApp`, comprueba que las vistas solo nombran tags que el manifiesto trae y lo
 * reescribe con `version`, `ruta`, `vistas`, `layouts`, `rutas`, `datos`, `chunks` y `hashes`.
 *
 * Lanza si falta el manifiesto, si un tag de una vista no esta publicado, si una vista apunta a una pagina que no
 * existe, si usa un layout sin declarar o si una ruta abre una vista que no existe: un manifiesto que miente rompe a
 * quien monta Avatar.
 */
export function completarManifiesto(raiz: string, salida = 'dist/cdn'): void {
  const carpeta = join(raiz, salida);
  const ruta = join(carpeta, 'plugin.json');
  if (!existsSync(ruta)) throw new Error(`plugin-manifiesto: no hay manifiesto en ${ruta}`);
  const previo = ManifiestoPluginSchema.parse(JSON.parse(readFileSync(ruta, 'utf8')));
  const tags = previo.tags;
  const deps = previo.deps;
  const vistas = vistasPlugin();
  const layouts = layoutsPlugin();
  const rutas = rutasPlugin();
  const datos = datosPlugin();
  const faltan: string[] = [];
  for (const [vista, detalle] of Object.entries(vistas)) {
    for (const tag of detalle.tags) {
      if (!tag.startsWith(`${PREFIJO}-`)) throw new Error(`plugin-manifiesto: ${tag} de la vista ${vista} no lleva el prefijo ${PREFIJO}-`);
      if (!(tag in tags)) faltan.push(`${vista}: ${tag}`);
    }
  }
  if (faltan.length) throw new Error(`plugin-manifiesto: tags de vista sin manifiesto -> ${faltan.join(', ')}`);

  // Lo que hace que el manifiesto pueda enrutar: cada vista con pagina tiene su pagina, cada layout existe y cada
  // ruta abre una vista declarada. Un manifiesto que miente aqui manda a otro a una pagina que no existe.
  for (const [nombre, layout] of Object.entries(layouts)) {
    if (layout.ruta && !existeEnRepo(raiz, layout.ruta)) {
      throw new Error(`plugin-manifiesto: el layout ${nombre} apunta a ${layout.ruta}, que no existe`);
    }
  }
  for (const [nombre, vista] of Object.entries(vistas)) {
    if (vista.ruta && !existeEnRepo(raiz, vista.ruta)) {
      throw new Error(`plugin-manifiesto: la vista ${nombre} apunta a ${vista.ruta}, que no existe`);
    }
    if (vista.layout && !(vista.layout in layouts)) {
      throw new Error(`plugin-manifiesto: la vista ${nombre} usa el layout ${vista.layout}, que no esta declarado`);
    }
  }
  for (const [rutaPublica, vista] of Object.entries(rutas)) {
    if (!rutaPublica.startsWith('/')) throw new Error(`plugin-manifiesto: la ruta ${rutaPublica} no empieza por barra`);
    if (!(vista in vistas)) throw new Error(`plugin-manifiesto: la ruta ${rutaPublica} apunta a la vista ${vista}, que no esta declarada`);
  }

  // El cierre completo (chunks) y el hash de lo publicado: lo que permite a quien carga el plugin pedirlo de una vez
  // (sin cascada) y sellar el origen mutable.
  const chunks = chunksDelPlugin(deps);
  const entradas = Object.entries(tags).map(([tag, href]) => {
    const [ruta = '', query = ''] = href.split('?');
    // El sello del href es `?v=<hash>` (o el legado `?h=`): el hash, sin el prefijo.
    const sello = /^[?&](?:v|h)=([^&]+)/.exec(query)?.[1] ?? null;
    return { tag, ruta, sello };
  });
  const registro = previo.loader ? [{ tag: 'registrador', ruta: previo.loader, sello: null }] : [];
  const hashes = hashesDelPlugin(carpeta, [...entradas, ...registro]);

  writeFileSync(
    ruta,
    `${JSON.stringify({ ...previo, version: PLUGIN_VERSION, ruta: PLUGIN_RUTA, vistas, layouts, rutas, datos, chunks, hashes })}\n`,
  );
}

/**
 * Una ruta del manifiesto es RELATIVA AL REPO (`panel/index.html`), pero la app puede vivir en una carpeta del repo:
 * para comprobar que la pagina existe se quita esa carpeta y se mira desde la raiz de la app.
 */
function existeEnRepo(raiz: string, ruta: string): boolean {
  const dentro = ruta.startsWith(PLUGIN_CARPETA_REPO) ? ruta.slice(PLUGIN_CARPETA_REPO.length) : ruta;
  return existsSync(join(raiz, dentro));
}
