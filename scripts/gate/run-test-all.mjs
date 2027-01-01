// run-test-all.mjs — bateria completa (`deno task test:all`; la usa tambien el gate del sync).
//
// Pasos, todos con el cooldown del kit (x600: un verde reciente no se repite, un rojo corre siempre):
//   1. build       - `deno task build`. Cooldown por tiempo Y huella de sus entradas: si cambio
//                    src/, view/, deno.json o el build de estilos, corre aunque este en cooldown.
//   2. controllers- los pines de los modulos que sirve el API (los .d.ts con los que TIPA el front).
//   3. check       - typecheck (`deno task check`). Mismo criterio de huella.
//   4. pin         - inventario de pines: un solo SHA de 40 hex, sin refs mutables.
//   5. controllers- el detector de vendor de DER (que el front no vuelva a traer su copia).
//   6. tipado     - el detector de tipado fuerte (tipos solo en schemas.ts, sin any, sin as unknown,
//                    sin @ts-ignore, sin return await, una sentencia por linea).
//   4. test:health - tests/ sin e2e; el cooldown es por prueba (runner del kit).
//   5. test:e2e    - tests/e2e en navegador (Stagehand); cooldown por prueba.
//
// Por defecto corre TODO y sale con el peor exit (todos los rojos de una vez); `--halt` corta en el
// primer rojo. REGLA DURA: el cooldown no se salta jamas: la puerta `cooldown-puerta.mjs` (importada
// la primera) rechaza el atajo, con mensaje claro y codigo de salida 2.
import "./cooldown-puerta.mjs";
import process from 'node:process';
import { readFileSync } from 'node:fs';
import { crearGate } from './gate-cooldown.mjs?v=jawpww';
import { arrancarApiReal, responde } from './api-real.mjs';

const RAIZ = process.cwd();
const halt = process.argv.includes('--halt');
const banner = (s) => console.log(`\n${'='.repeat(72)}\n${s}\n${'='.repeat(72)}`);
const paso = crearGate({ raiz: RAIZ, log: (m) => console.log(`[test:all] ${m}`), err: (m) => console.error(`[test:all] ${m}`) });
const ENTRADAS = ['src', 'view', 'deno.json', 'scripts/build'];

const pasos = [
  { id: 'build', label: 'build', cmd: 'deno', args: ['task', 'build'], entradas: ENTRADAS },
  // Los pines de los modulos que sirve el API (los .d.ts que TIPA el front) se actualizan ANTES de check: si el API
  // desplego una version nueva, sus archivos viejos ya no estan y el typecheck fallaria.
  { id: 'controllers-pin', label: 'controllers-pin', cmd: 'deno', args: ['task', 'controllers:pin'], cooldown: false },
  { id: 'check', label: 'check', cmd: 'deno', args: ['task', 'check'], entradas: [...ENTRADAS, 'tests'] },
  { id: 'pin', label: 'pin', cmd: 'deno', args: ['task', 'pin'], entradas: ['index.html', 'src', 'view', 'deno.json'] },
  { id: 'controllers', label: 'controllers', cmd: 'deno', args: ['task', 'controllers:check'], cooldown: false },
  { id: 'tipado', label: 'tipado', cmd: 'deno', args: ['task', 'tipado'], entradas: ['src', 'view', 'scripts', 'tests', 'deno.json'] },
  { id: 'test:health', label: 'test:health', cmd: 'deno', args: ['run', '-A', 'scripts/gate/test-health.mjs'], cooldown: false },
  { id: 'test:e2e', label: 'test:e2e', cmd: 'deno', args: ['run', '-A', 'scripts/gate/e2e/run.ts'], cooldown: false },
];

// El gate es hermetico con el API: el API publicado manda; si no contesta (caido, sin credenciales, sin despliegue),
// se levanta la API real en local (el repo hermano) y los pasos trabajan contra ella (`AVATAR_API_BASE`).
const config = JSON.parse(readFileSync(`${RAIZ}/deno.json`, 'utf8'));
const apiPublicada = String(config.avatar?.api ?? '').replace(/\/+$/, '');
let apiLocal = null;
if (apiPublicada && !(await responde(apiPublicada))) {
  console.log(`[test:all] el API publicado no contesta (${apiPublicada}): se levanta la API real en local`);
  apiLocal = await arrancarApiReal({ raiz: RAIZ });
  if (apiLocal) {
    process.env.AVATAR_API_BASE = apiLocal.base;
    console.log(`[test:all] API real en local: ${apiLocal.base} (${apiLocal.dir})`);
  } else {
    console.error('[test:all] no hay API real en local: los pasos que necesitan el API fallaran');
  }
}

const resumen = [];
let peor = 0;
try {
  for (const p of pasos) {
    banner(`[test:all] ${p.label}`);
    const t0 = Date.now();
    const code = paso(p);
    resumen.push({ name: p.label, code, ms: Date.now() - t0 });
    if (code !== 0) {
      peor = Math.max(peor, code);
      if (halt) break;
    }
  }
} finally {
  apiLocal?.parar();
}
banner('[test:all] RESUMEN');
for (const s of resumen) console.log(`  ${s.name.padEnd(14)} ${(s.code === 0 ? 'PASS' : `FAIL(${s.code})`).padEnd(10)} ${s.ms}ms`);
console.log(`\n[test:all] peor exit = ${peor}`);
process.exit(peor);
