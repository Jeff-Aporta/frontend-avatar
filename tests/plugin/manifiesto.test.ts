// manifiesto.test.ts — el CONTRATO DE PLUGIN de Avatar (`iswc-plugin/v1`): lo que la app publica para que el
// gateway del kit la enrute (vistas, layout y rutas) y lo que garantiza que ninguna pieza propia reimplementa una
// pieza del kit.
//
//   W-PLUG-01  el manifiesto declara una vista por cada pagina de la app (mas el explorador de demos), con su pagina,
//               sus tags y su layout.
//   W-PLUG-02  cada tag que nombra una vista lo publica el manifiesto (nadie monta lo que el plugin no trae).
//   W-PLUG-03  cada ruta publica abre una vista declarada y toda vista tiene su ruta.
//   W-PLUG-04  el manifiesto se publica con la version del contrato, la ruta publicada, los datos y el hash de lo publicado.
//   W-PLUG-05  ninguna pieza propia reimplementa una pieza del kit: no hay tablas propias (el grid es del kit) ni campos
//               de formulario propios (los campos son del kit).
import { existsSync } from 'node:fs';
import { definirPruebas } from '../../src/vendor/iswc-base/tools/pruebas.ts';
import { PAGINAS } from '../../src/js/consts/paginas.js';
import { ManifiestoPluginSchema } from '../../src/js/consts/schemas/plugin/schemas.js';

const raiz = new URL('../../', import.meta.url);
const manifiesto = ManifiestoPluginSchema.parse(JSON.parse(await Deno.readTextFile(new URL('dist/cdn/plugin.json', raiz))));
const vistas = manifiesto.vistas ?? {};
const layouts = manifiesto.layouts ?? {};
const rutas = manifiesto.rutas ?? {};

/** Los `.ts` de los componentes propios de la app (los transversales, las familias y los de cada vista). */
async function componentesPropios(): Promise<{ tag: string; fuente: string }[]> {
  const salida: { tag: string; fuente: string }[] = [];
  const recorrer = async (carpeta: URL): Promise<void> => {
    for await (const e of Deno.readDir(carpeta)) {
      if (e.isDirectory) {
        await recorrer(new URL(`${e.name}/`, carpeta));
        continue;
      }
      if (!e.isFile || !e.name.endsWith('.ts') || e.name === 'all.ts') continue;
      salida.push({ tag: e.name.replace(/\.ts$/, ''), fuente: await Deno.readTextFile(new URL(e.name, carpeta)) });
    }
  };
  await recorrer(new URL('src/js/components/', raiz));
  for await (const e of Deno.readDir(new URL('view/', raiz))) {
    if (!e.isDirectory) continue;
    const sub = new URL(`view/${e.name}/components/`, raiz);
    if (existsSync(sub)) await recorrer(sub);
  }
  return salida;
}

export default definirPruebas([
  {
    nombre: 'W-PLUG-01 el manifiesto declara una vista por cada pagina de la app, con su pagina y su layout',
    categoria: 'what',
    async correr({ expect }) {
      const esperadas = PAGINAS.map((p) => `${p.ruta}index.html`).sort();
      esperadas.push('view/demo/index.html');
      esperadas.sort();
      const declaradas = Object.values(vistas).map((v) => v.ruta).sort();
      expect('vistas = paginas de la app', declaradas.join('|') === esperadas.join('|'), `manifiesto: ${declaradas.join(', ')} · app: ${esperadas.join(', ')}`);
      expect('cada vista trae layout declarado', Object.values(vistas).every((v) => v.layout && v.layout in layouts), 'una vista usa un layout que no esta declarado');
      expect('el layout de la app esta declarado', 'app' in layouts, 'falta el layout app');
      const sinPagina = Object.entries(vistas).filter(([, v]) => !existsSync(new URL(v.ruta, raiz))).map(([n]) => n);
      expect('la pagina de cada vista existe', sinPagina.length === 0, sinPagina.join(', '));
    },
  },
  {
    nombre: 'W-PLUG-02 cada tag que nombra una vista lo publica el manifiesto',
    categoria: 'what',
    async correr({ expect }) {
      const faltan: string[] = [];
      for (const [vista, detalle] of Object.entries(vistas)) {
        for (const tag of detalle.tags) {
          if (!(tag in manifiesto.tags)) faltan.push(`${vista}: ${tag}`);
        }
      }
      expect('tags de vista publicados', faltan.length === 0, faltan.join(', '));
      expect('los tags publicados llevan el prefijo', Object.keys(manifiesto.tags).every((t) => t.startsWith(manifiesto.prefijo)), 'un tag sin prefijo');
    },
  },
  {
    nombre: 'W-PLUG-03 el manifiesto enruta cada ruta publica a una vista declarada',
    categoria: 'what',
    async correr({ expect }) {
      const rotas = Object.entries(rutas).filter(([ruta, vista]) => !ruta.startsWith('/') || !(vista in vistas));
      expect('rutas validas', rotas.length === 0, rotas.map(([r, v]) => `${r} -> ${v}`).join(', '));
      const vistasSinRuta = Object.keys(vistas).filter((v) => !Object.values(rutas).includes(v));
      expect('toda vista tiene su ruta publica', vistasSinRuta.length === 0, vistasSinRuta.join(', '));
    },
  },
  {
    nombre: 'W-PLUG-04 el manifiesto se publica con version, ruta, datos y hashes de lo publicado',
    categoria: 'what',
    async correr({ expect }) {
      expect('version del contrato', Boolean(manifiesto.version), 'sin version');
      expect('ruta publicada', manifiesto.ruta === 'dist/cdn/', `ruta: ${manifiesto.ruta}`);
      expect('datos del plugin', Object.keys(manifiesto.datos ?? {}).length > 0, 'sin datos');
      const hashes = Object.keys(manifiesto.hashes ?? {});
      expect('hash de cada entrada y del registrador', hashes.length === Object.keys(manifiesto.tags).length + 1, `hashes: ${hashes.length} · tags: ${Object.keys(manifiesto.tags).length}`);
    },
  },
  {
    nombre: 'W-PLUG-05 el manifiesto no deja piezas propias que reimplementen el kit',
    categoria: 'what',
    async correr({ expect }) {
      const piezas = await componentesPropios();
      const conTabla = piezas.filter((p) => /<table[\s>]/.test(p.fuente)).map((p) => p.tag);
      expect('ninguna pieza pinta una tabla propia', conTabla.length === 0, conTabla.join(', '));
      const formularios = piezas.filter((p) => p.tag.endsWith('-form'));
      const sinCampos = formularios.filter((p) => !/iswc-(input|textarea|select|switch|checkbox|radio-group|date-input)/.test(p.fuente)).map((p) => p.tag);
      expect('los formularios usan los campos del kit', sinCampos.length === 0, sinCampos.join(', '));
    },
  },
]);
