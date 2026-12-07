// check.mjs — `deno task check`. El tipado del API llega por los `.d.ts` que publica `GET /api/public-controllers`
// (los pines `@avatar/*` de `deno.json`): el front no lleva copia (vendor) de DER ni importa DER directamente.
const REMOTOS = 'api-avatar.jeffaporta.workers.dev:443,cdn.jsdelivr.net:443,raw.githubusercontent.com:443,jsr.io:443,deno.land:443,esm.sh:443,registry.npmjs.org:443';

const { code } = await new Deno.Command(Deno.execPath(), {
  args: ['check', '--lock=deno.lock', `--allow-import=${REMOTOS}`, 'src/js/', 'view/', 'tests/vistas/'],
  stdout: 'inherit',
  stderr: 'inherit',
}).output();
Deno.exitCode = code;
