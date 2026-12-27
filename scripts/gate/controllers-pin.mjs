// controllers-pin.mjs — los pines de los controllers de cliente que sirve el API (`GET {api}/public-controllers`).
//
// El API sirve un módulo por plugin y por las entidades del API, cada uno con el hash de su contenido en el nombre:
// la URL ES la versión. El front los importa por esa URL (y sus tipos salen del `.d.ts` que va al lado), así que el pin
// vive en `deno.json` (`imports["@avatar/<modulo>"]`).
//
//   deno task controllers:pin        actualiza los pines con el manifiesto que sirve el API
//   deno task controllers:check      verifica que los pines son los del API (sale 1 si están viejos)
//
// Con `--verificar` no escribe nada: si el manifiesto no coincide con los pines, dice cuáles y sale con 1.
//
// Si el gate levantó la API real en local (`AVATAR_API_BASE`, el API publicado no contesta), los pines se comparan
// por el ARCHIVO (el hash va en el nombre, es la versión): la base local no se escribe nunca en `deno.json`.
import { readFileSync, writeFileSync } from 'node:fs';

const VERIFICAR = process.argv.includes('--verificar');
const RAIZ = new URL('../../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const config = JSON.parse(readFileSync(`${RAIZ}deno.json`, 'utf8'));
const api = (config.avatar?.api ?? '').replace(/\/+$/, '');
// La API real en local (la levanta el gate cuando el API publicado no contesta).
const local = (Deno.env.get('AVATAR_API_BASE') ?? '').replace(/\/+$/, '');
const base = local || api;
if (!api) {
  console.error('controllers-pin: falta `avatar.api` en deno.json');
  process.exit(2);
}

/** Los módulos que el front usa (los que importa por su URL). */
const MODULOS = ['identity', 'permissions', 'archivos', 'errores', 'dominio'];

const respuesta = await fetch(`${base}/public-controllers`, { headers: { accept: 'application/json' } });
if (!respuesta.ok) {
  console.error(`controllers-pin: el API no sirvió el manifiesto (${respuesta.status})`);
  process.exit(2);
}
const manifiesto = await respuesta.json();

const cambios = [];
for (const nombre of MODULOS) {
  const mod = manifiesto.modulos.find((m) => m.nombre === nombre);
  if (!mod) {
    console.error(`controllers-pin: el API no publica el módulo «${nombre}»`);
    process.exit(2);
  }
  const url = `${api}/${mod.url}`;
  const alias = `@avatar/${nombre}`;
  const pin = config.imports[alias] ?? '';
  // Con la API real en local el API publicado no contesta: los hashes no se pueden comparar (la API local puede
  // ser otra version). Se comprueba que el pin apunte al archivo del modulo (el hash va en el nombre: es la version).
  const coincide = local ? new RegExp(`(^|/)${nombre}\\.[0-9a-f]+\\.js$`).test(pin) : pin === url;
  if (!coincide) cambios.push({ alias, antes: pin, url });
}

if (!cambios.length) {
  console.log(`controllers-pin: los pines están al día (versión ${String(manifiesto.version).slice(0, 16)})`);
  if (local) console.log(`controllers-pin: el API publicado no contesta (${api}): los hashes se comparan con la API real en local (${local})`);
  process.exit(0);
}
for (const c of cambios) console.log(`controllers-pin: ${c.alias} -> ${c.url}`);
if (VERIFICAR || local) {
  console.error(local
    ? `controllers-pin: los pines no apuntan al modulo que publica la API real en local (${local}): revisa los pines`
    : 'controllers-pin: los pines están viejos: corre `deno task controllers:pin`');
  process.exit(1);
}
for (const c of cambios) config.imports[c.alias] = c.url;
writeFileSync(`${RAIZ}deno.json`, `${JSON.stringify(config, null, 2)}\n`);
console.log(`controllers-pin: ${cambios.length} pin(es) actualizados`);
