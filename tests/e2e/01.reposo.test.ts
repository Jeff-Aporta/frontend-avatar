// 01.reposo.test.ts — e2e determinista (Stagehand, sin LLM): la app en REPOSO (sin sesión) carga los controllers que
// sirve el API (`GET {api}/public-controllers`), no falla al arrancar y deja una tira PNG de cada estado visible.
//
// La tira es la prueba en reposo: si el front volviera a necesitar su copia (vendor) de DER o a importarla, el arranque
// fallaría (el módulo no está en el bundle) y la página quedaría a medias.
//
//   W-PUB-03  en reposo la app carga los controllers del API y no deja errores de consola
//   W-PUB-04  la tira PNG de la landing en reposo queda escrita
import { definirPruebas } from '../../src/vendor/iswc-base/tools/pruebas.ts';
import { abrir } from '../../scripts/gate/e2e/harness.ts';

let s: Awaited<ReturnType<typeof abrir>>;

/** La carpeta donde quedan las tiras PNG del e2e. */
const TIRAS = 'tests/e2e/tiras';

export default definirPruebas([
  {
    nombre: 'reposo W-PUB-03 la app carga los controllers del API y no deja errores de consola',
    categoria: 'what',
    async correr({ expect }) {
      const errores = s.errores();
      expect('sin errores de consola', errores.length === 0, errores.join(' | '));
      // el front carga los modulos que sirve el API (no una copia local): quedan marcados al cargarlos.
      // se espera: los modulos son imports dinamicos (la red tarda) y la app ya esta lista antes.
      let cargados: string[] = [];
      for (let i = 0; i < 40; i++) {
        cargados = await s.page.evaluate(() => (globalThis as { __avatarModulos?: string[] }).__avatarModulos ?? [], undefined);
        if (cargados.includes('dominio')) break;
        await new Promise((r) => setTimeout(r, 250));
      }
      expect('el front cargo los modulos del API', cargados.includes('dominio'), JSON.stringify(cargados));
      // el API publico los modulos del dominio
      const publicados = await s.page.evaluate(async () => {
        const r = await fetch('https://api-avatar.jeffaporta.workers.dev/api/public-controllers');
        if (!r.ok) return [];
        const m = await r.json();
        return m.modulos.map((x: { nombre: string }) => x.nombre);
      }, undefined);
      expect('el API publica los modulos', publicados.includes('dominio'), JSON.stringify(publicados));
    },
  },
  {
    nombre: 'reposo W-PUB-04 la tira PNG de la landing en reposo queda escrita',
    categoria: 'what',
    async correr({ expect }) {
      await Deno.mkdir(TIRAS, { recursive: true });
      const archivo = `${TIRAS}/reposo-inicio.png`;
      const bytes = await s.page.screenshot({ path: archivo, fullPage: true });
      expect('la tira se escribe', bytes.length > 0, String(bytes.length));
      const existe = await Deno.stat(archivo).catch(() => null);
      expect('la tira existe en disco', existe !== null && (existe?.size ?? 0) > 0, archivo);
    },
  },
], {
  antes: async () => {
    s = await abrir('index.html');
  },
  despues: async () => {
    await s?.cerrar();
  },
});
