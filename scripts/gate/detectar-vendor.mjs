// detectar-vendor.mjs — el detector de DER (public-controllers) sobre el front: el front NO puede llevar copia (vendor)
// de DER, ni importar DER directamente, ni redeclarar las entidades del contrato en sus `schemas.ts`.
//
// El detector viene de DER por CDN con el SHA pineado (`scripts/gate/detector.json` lo mapea) y el contrato es el
// manifiesto que sirve el API (`GET {api}/public-controllers`). Sale con 1 si encuentra algo: el gate lo corre siempre.
import { readFileSync } from 'node:fs';

const RAIZ = new URL('../../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const config = JSON.parse(readFileSync(`${RAIZ}deno.json`, 'utf8'));
const api = (config.avatar?.api ?? '').replace(/\/+$/, '');
// La API real en local (la levanta el gate cuando el API publicado no contesta): el contrato es el mismo.
const base = (Deno.env.get('AVATAR_API_BASE') ?? '').replace(/\/+$/, '') || api;
if (!api) {
  console.error('detectar-vendor: falta `avatar.api` en deno.json');
  Deno.exit(2);
}
const DER = '66caa75281b8a268adc352b2d497fa8b52afc90b';
const { code } = await new Deno.Command(Deno.execPath(), {
  args: [
    'run',
    '-A',
    '--config=scripts/gate/detector.json',
    `https://cdn.jsdelivr.net/gh/Jeff-Aporta/DER@${DER}/tools/detectar-vendor-controllers.ts`,
    '--front',
    './src',
    '--contrato',
    `${base}/public-controllers`,
  ],
  cwd: RAIZ,
  stdout: 'inherit',
  stderr: 'inherit',
}).output();
Deno.exit(code);
