/**
 * build.ts — `deno task build` (después de `build:scss`): genera las páginas (`scripts/build/paginas.ts`) y corre el
 * conversor del kit `construirApp`, al MISMO SHA que el pin (`deno task pin` mueve esta URL con el resto): `src/js/**` y
 * `view/**` → `.min.mjs` con splitting en `dist/cdn/` (chunks en `dist/cdn/_chunks/`), `boot.ts` en IIFE, `?v=`, `deps.json`,
 * el lote del armazón (`kit-lote.min.mjs`, SHELL_KIT_TAGS desde el pin), el registrador `avLoader.min.mjs` y el bloque
 * `<!-- iswc:precarga -->` de cada página (cierre del kit de la vista y de sus componentes).
 */
import { join } from 'node:path';
import { stop } from 'esbuild';
import { construirApp, vigilarApp } from 'https://cdn.jsdelivr.net/gh/Jeff-Aporta/is-webcomponents@bc9e0f9146b261671af6d739f8e6ba4679ba8015/dist/cdn/build/construir-app.ts';
import { APP_TAGS, mapaRutas, PREFIJO, SHELL_KIT_TAGS, tagsDeVista, VIEW_KIT_TAGS } from '../js/kit-tags.ts';
import { PLUGIN_APP, PLUGIN_REPO, PLUGIN_TITULO } from '../js/consts/plugin.ts';
import { generarPaginas } from '../../scripts/build/paginas.ts';
import { completarManifiesto } from './plugin-manifiesto.ts';

const raiz = join(import.meta.dirname!, '..', '..');
const fuente = (rel: string) => (rel.startsWith('js/') ? `src/${rel}` : rel).replace(/\.js$/, '.ts');
const html = () => generarPaginas().map((p) => p.explorador
  ? { archivo: p.archivo, app: ['view/demo/components/av-galeria.ts'] }
  : { archivo: p.archivo, kit: [...(VIEW_KIT_TAGS[p.vista] ?? [])], app: ['src/js/arranque.ts', ...APP_TAGS, ...tagsDeVista(p.vista).filter((t) => t.startsWith(`${PREFIJO}-`))] });
const opts = {
  raiz,
  prefijo: PREFIJO,
  planos: ['src/js/boot.ts'],
  lote: { tags: [...SHELL_KIT_TAGS] },
  tags: Object.fromEntries(Object.entries(mapaRutas()).map(([t, r]) => [t, fuente(r)])),
  html: html(),
  // Contrato de plugin (`iswc-plugin/v1`): otra app carga los `av-` con `iswcLoader.loadPlugin` (plugin.json + avLoader.min.mjs).
  plugin: { app: PLUGIN_APP, repo: PLUGIN_REPO, titulo: PLUGIN_TITULO },
};
await construirApp(opts);
// El manifiesto `iswc-plugin/v1` sale de construirApp; aca se le suman version, ruta, vistas, layouts, rutas, datos, chunks y hashes.
completarManifiesto(opts.raiz);
if (Deno.args.includes('--watch')) await vigilarApp(opts, async () => { await new Deno.Command(Deno.execPath(), { args: ['task', 'build:scss'], cwd: raiz }).output(); opts.html = html(); });
else await stop();
