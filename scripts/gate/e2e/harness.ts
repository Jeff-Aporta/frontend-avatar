/**
 * harness.ts — Stagehand estándar de las apps iswc (UI como caja negra, DETERMINISTA).
 *
 * El gate no usa `act()`/`extract()` (LLM): opera la página con utilidades que atraviesan shadow
 * roots, porque el locator de Stagehand no los atraviesa. Lo que no es UI (API, datos) se verifica
 * con los controladores de cliente de la app, nunca con `fetch` a mano.
 *
 * Uso en `tests/e2e/<NN>.<tema>.test.ts`:
 *
 *   import { definirPruebas } from '@iswc/pruebas';
 *   import { abrir, enSombra } from '../../scripts/gate/e2e/harness.ts';
 *   let s: Awaited<ReturnType<typeof abrir>>;
 *   export default definirPruebas([
 *     { nombre: 'bienvenida W-CAT-02 título', categoria: 'what', async correr({ expect }) {
 *       expect('título', (await enSombra(s.page, ['av-app', 'av-hola', '#titulo', 'h1'], 'text')) === 'Hola mundo');
 *       expect('sin errores de consola', s.errores().length === 0, s.errores().join(' | '));
 *     } },
 *   ], { antes: async () => { s = await abrir('index.html'); }, despues: async () => { await s?.cerrar(); } });
 *
 * Reglas: cada prueba afirma algo o se salta con motivo (nunca un verde vacío); se limpia lo que se
 * crea; credenciales fuera del repo (falta = salto con motivo).
 */
import { localBrowser, Stagehand } from '@browserbasehq/stagehand';
import { type CredencialesMiniMax, crearGeneradorMiniMax } from './schemas.js';
import type { Pagina } from './schemas.js';

/**
 * Abre la ruta (relativa a la raíz de la app) y espera a que el arranque marque `data-app-ready`.
 * `llm`: credenciales de `credencialesMiniMax()` para usar `stagehand.act()`/`extract()` (fuera del gate).
 */
export async function abrir(ruta = 'index.html', opciones: { llm?: CredencialesMiniMax } = {}) {
  const base = Deno.env.get('E2E_BASE_URL') ?? 'http://127.0.0.1:8851/';
  // La API real en local (la levanta el gate cuando el API publicado no contesta): la app se ancla a ella
  // con `?api=` (la app lo guarda y lo usa para el manifiesto y los modulos de los controllers).
  const apiLocal = Deno.env.get('AVATAR_API_BASE');
  const browser = await localBrowser.launch({ headless: Deno.env.get('E2E_HEADLESS') !== 'false' });
  // Stagehand 4.1 exige adjuntar el navegador antes de usar su contexto. Sin modelo por defecto: el gate
  // no usa act()/extract(); con `llm`, el modelo es MiniMax con la clave de dev-token.json.
  const stagehand = await Stagehand.create({
    browser,
    ...(opciones.llm ? { model: { generate: crearGeneradorMiniMax(opciones.llm) }, domSettleTimeoutMs: 600 } : {}),
  } as Parameters<typeof Stagehand.create>[0]);
  const [navegador] = await browser.context.pages();
  if (!esPagina(navegador)) throw new Error('harness: el navegador no abrió página');
  const page = navegador;
  const errores: string[] = [];
  // El navegador entrega el evento de consola en crudo (CDP): el tipo y el texto van en `params`.
  page.on('console', (m) => {
    if (m.params.type !== 'error') return;
    const args = Array.isArray(m.params.args) ? m.params.args : [];
    const texto = args.map((a) => (a && typeof a === 'object' && 'value' in a ? String(a.value) : String(a))).join(' ');
    errores.push(texto);
  });
  const url = new URL(ruta, base);
  if (apiLocal) url.searchParams.set('api', apiLocal);
  await page.goto(url.href, { waitUntil: 'load' });
  // La app marca `data-app-ready` al terminar el arranque (o a los 6 s por su watchdog).
  await esperar(page, () => document.documentElement.hasAttribute('data-app-ready'), 15_000);
  return {
    page,
    stagehand,
    errores: () => [...errores],
    cerrar: async () => {
      await stagehand.close?.().catch(() => {});
      await browser.close().catch(() => {});
    },
  };
}

/** Sondea `cond` en la página hasta que sea verdadera (timeout en ms). */
export async function esperar(page: Pagina, cond: () => boolean, timeoutMs = 10_000): Promise<void> {
  const fin = Date.now() + timeoutMs;
  while (Date.now() < fin) {
    if (await page.evaluate((c: string) => Boolean(new Function(`return (${c})()`)()), cond.toString())) return;
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`harness: no se cumplió en ${timeoutMs} ms: ${cond.toString().slice(0, 120)}`);
}

/** La pagina del navegador cumple el contrato `Pagina` del harness (se estrecha sin casts). */
function esPagina(x: unknown): x is Pagina {
  return typeof x === 'object' && x !== null && 'goto' in x && 'evaluate' in x && 'on' in x && 'screenshot' in x;
}

/**
 * Atraviesa shadow roots: `ruta` = selectores encadenados (cada uno dentro del shadow del anterior).
 * `que`: 'text' (textContent recortado) | 'existe' | 'click' (dispara click en el elemento).
 */
export function enSombra(page: Pagina, ruta: string[], que: 'text' | 'existe' | 'click' = 'existe'): Promise<string | boolean | null> {
  return page.evaluate(({ ruta, que }) => {
    let nodo: Element | null = null;
    let raiz: ParentNode = document;
    for (const sel of ruta) {
      nodo = raiz.querySelector(sel);
      if (!nodo) return que === 'existe' ? false : null;
      raiz = (nodo as Element & { shadowRoot: ShadowRoot | null }).shadowRoot ?? nodo;
    }
    if (que === 'click') {
      (nodo as HTMLElement).click();
      return true;
    }
    return que === 'text' ? (nodo?.textContent ?? '').trim() : true;
  }, { ruta, que });
}
