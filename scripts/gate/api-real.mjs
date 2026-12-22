// api-real.mjs — la API REAL en local (el repo hermano) para el gate cuando el API publicado no contesta.
//
// El gate se vuelve HERMETICO con el API: si el API publicado (Cloudflare Workers) no responde, se levanta la API
// de verdad (el repo hermano `api-avatar`, con SQLite en memoria) en un puerto de pruebas y se le avisa a los
// pasos por `AVATAR_API_BASE`. La API local sirve el MISMO manifiesto y los MISMOS modulos (los hashes son los del
// codigo), asi que las comprobaciones del gate siguen siendo las mismas; lo unico que cambia es el origen.
//
//   AVATAR_API_DIR      la carpeta de la API (por defecto, la hermana: <repo>/../api-avatar)
//   AVATAR_API_PUERTO   el puerto de pruebas (por defecto, el primero libre de 8800-8849)
//
// La API local manda SOLO si el API publicado no contesta; si contesta, el gate usa el publicado (el de verdad).
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';

/** El secreto de pruebas (fijo, de mas de 32 caracteres: lo exige DER al firmar). */
const JWT_PRUEBAS = 'avatar-gate-pruebas-jwt-secret-0000000000';

/** La clave de administrador de pruebas (fija). */
const ADMIN_PRUEBAS = 'avatar-gate-2026';

/** La carpeta de la API real (la hermana por defecto) o `null` si no está. */
export function apiRealDir(raiz) {
  const fija = Deno.env.get('AVATAR_API_DIR');
  if (fija) return existsSync(`${fija}/main.ts`) ? fija : null;
  // La API vive junto a la app (`<projs>/api-avatar`); el worktree cuelga de `<repo>/.worktrees/<id>`, asi que se
  // busca hacia arriba: la primera carpeta hermana que tenga `api-avatar/main.ts` gana.
  let dir = raiz.replace(/\/+$/, '');
  for (let i = 0; i < 5; i++) {
    const hermana = `${dir}/api-avatar`;
    if (existsSync(`${hermana}/main.ts`)) return hermana;
    const padre = dir.replace(/\/[^/]+$/, '');
    if (padre === dir) break;
    dir = padre;
  }
  return null;
}

/** ¿Contesta el manifiesto de esta base? */
export async function responde(base) {
  try {
    const r = await fetch(`${base.replace(/\/+$/, '')}/public-controllers`, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(8000),
    });
    return r.ok;
  } catch {
    return false;
  }
}

/** El primer puerto libre de la franja de APIs de pruebas (8800-8849). */
async function puertoLibre() {
  const fijo = Deno.env.get('AVATAR_API_PUERTO');
  if (fijo) return Number(fijo);
  for (let p = 8800; p <= 8849; p++) {
    if (!(await ocupado(p))) return p;
  }
  return 8800;
}

/** ¿Hay algo escuchando en ese puerto? */
async function ocupado(puerto) {
  try {
    const s = Deno.listen({ port: puerto, hostname: '127.0.0.1' });
    s.close();
    return false;
  } catch {
    return true;
  }
}

/**
 * Levanta la API real en local. Devuelve `{ base, dir, parar }` o `null` si no se pudo (no hay repo hermano,
 * no arranca o no contesta).
 */
export async function arrancarApiReal({ raiz }) {
  const dir = apiRealDir(raiz);
  if (!dir) return null;
  const puerto = await puertoLibre();
  const hijo = spawn(Deno.execPath(), ['run', '-A', 'main.ts'], {
    cwd: dir,
    env: {
      ...process.env,
      PORT: String(puerto),
      DB: ':memory:',
      SEED_DEMO: '0',
      JWT_SECRET: JWT_PRUEBAS,
      ADMIN_PASSWORD: ADMIN_PRUEBAS,
    },
    stdio: 'ignore',
  });
  const base = `http://127.0.0.1:${puerto}/api`;
  for (let i = 0; i < 60; i++) {
    if (await responde(base)) {
      return {
        base,
        dir,
        parar: () => {
          hijo.kill('SIGTERM');
        },
      };
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  hijo.kill('SIGTERM');
  return null;
}
