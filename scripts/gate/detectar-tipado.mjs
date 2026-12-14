// detectar-tipado.mjs — el detector de TIPADO FUERTE del repo (regla del autor 6-dic-2026; estandar
// agents/specs/TIPADO-FUERTE.md). Es lo que impide que el tipado se degrade: sin el, un `as any` nuevo
// pasa el typecheck (el typecheck no prohibe `any`) y el repo vuelve a "medio tipado".
//
// Prohibe (sale con 1 y dice donde):
//   - tipos declarados FUERA de `schemas.ts` (`type`/`interface`): los tipos SOLO viven en el `schemas.ts`
//     de su carpeta; la logica hace `import type`.
//   - `any` explicito (`as any`, `: any`, `<any>`, `any[]`).
//   - `as unknown` (se estrecha con guardas o con Zod, no con casts).
//   - `@ts-ignore` / `@ts-nocheck` (nada se silencia).
//   - `return await` (el await se queda en su propia linea).
//   - lineas con VARIAS sentencias (una sentencia por linea).
//   - carpetas `schemas/`: los tipos y schemas de una carpeta viven en UN solo `schemas.ts` al lado de los
//     modulos que los usan (decision del autor 11-dic-2026); la carpeta `schemas/` no vuelve.
//
// Uso: deno task tipado   ·   --json para la salida maquina
const RE_ANY = /(?<![\w$])(?::\s*any\b|as\s+any\b|<any>|any\[\])/;
const RE_IGN = /@ts-(?:ignore|nocheck)/;
const RE_ASUNK = /\bas\s+unknown\b/;
const RE_RETAW = /\breturn\s+await\b/;
const RE_MULTI = /^(?!\s*for\s*\().*?;[ \t]+(?:const|let|var|if|for|while|return|await|throw|break|continue)\b.*$/;
const RE_TIPO = /^\s*(?:export\s+)?(?:declare\s+)?(?:type\s+[A-Z]\w*\s*(?:<[^>]*>)?\s*=|interface\s+[A-Z]\w*)/;

// Las carpetas que no son codigo del producto (vendor del kit, etc.).
const SALTAR = new Set(['node_modules', '.git', 'dist', 'vendor', 'build', 'coverage', '.deno']);
const JSON_OUT = process.argv.includes('--json');

/** @param {string} dir @param {string[]} [acc] @returns {string[]} */
function fuentes(dir, acc = []) {
  /** @type {import('node:fs').Dirent[]} */
  let es;
  try {
    es = Deno.readDirSync(dir);
  } catch {
    return acc;
  }
  for (const e of es) {
    const p = `${dir}/${e.name}`;
    if (e.isDirectory) {
      if (SALTAR.has(e.name) || e.name.startsWith('.')) continue;
      fuentes(p, acc);
      continue;
    }
    if (!/\.(ts|tsx|mts)$/.test(e.name)) continue;
    if (e.name.endsWith('.d.ts')) continue;
    acc.push(p);
  }
  return acc;
}

const RAIZ = Deno.cwd();
/** @type {{fichero: string, regla: string, linea: number, texto: string}[]} */
const hallazgos = [];
const cuenta = { tiposFueraDeSchemas: 0, anys: 0, asUnknown: 0, tsIgnore: 0, returnAwait: 0, variasSentencias: 0, carpetaSchemas: 0 };

// Carpetas `schemas/`: una por modulo se prohibe; los tipos viven en el `schemas.ts` de la carpeta que los usa.
for (const base of ['src', 'view', 'tests', 'scripts']) {
  const raiz = `${RAIZ}/${base}`;
  try {
    Deno.statSync(raiz);
  } catch {
    continue;
  }
  const stack = [raiz];
  while (stack.length) {
    const dir = stack.pop();
    for (const e of Deno.readDirSync(dir)) {
      if (!e.isDirectory) continue;
      const p = `${dir}/${e.name}`;
      if (SALTAR.has(e.name) || e.name.startsWith('.')) continue;
      if (e.name === 'schemas') {
        cuenta.carpetaSchemas++;
        hallazgos.push({ fichero: p.slice(RAIZ.length + 1), regla: 'carpetaSchemas', linea: 0, texto: 'la carpeta schemas/ no: un solo schemas.ts por carpeta' });
        continue;
      }
      stack.push(p);
    }
  }
}

for (const f of fuentes(RAIZ)) {
  const texto = await Deno.readTextFile(f);
  const rel = f.slice(RAIZ.length + 1);
  const nombre = rel.split('/').pop() ?? rel;
  const lineas = texto.split('\n');
  const reglas = [
    ['asUnknown', RE_ASUNK],
    ['tsIgnore', RE_IGN],
    ['returnAwait', RE_RETAW],
    ['anys', RE_ANY],
  ];
  for (const [regla, re] of reglas) {
    for (let i = 0; i < lineas.length; i++) {
      if (!re.test(lineas[i])) continue;
      cuenta[regla]++;
      hallazgos.push({ fichero: rel, regla, linea: i + 1, texto: linesafe(lineas[i]) });
    }
  }
  // varias sentencias en una linea
  for (let i = 0; i < lineas.length; i++) {
    if (!RE_MULTI.test(lineas[i])) continue;
    cuenta.variasSentencias++;
    hallazgos.push({ fichero: rel, regla: 'variasSentencias', linea: i + 1, texto: linesafe(lineas[i]) });
  }
  // tipos fuera de schemas.ts
  if (!/^schemas\.(ts|mts)$/.test(nombre)) {
    for (let i = 0; i < lineas.length; i++) {
      if (!RE_TIPO.test(lineas[i])) continue;
      cuenta.tiposFueraDeSchemas++;
      hallazgos.push({ fichero: rel, regla: 'tiposFueraDeSchemas', linea: i + 1, texto: linesafe(lineas[i]) });
    }
  }
}

/** @param {string} l @returns {string} */
function linesafe(l) {
  return l.trim().slice(0, 120);
}

const total = Object.values(cuenta).reduce((a, b) => a + b, 0);
if (JSON_OUT) {
  console.log(JSON.stringify({ cuenta, hallazgos: hallazgos.slice(0, 100) }, null, 2));
} else if (total === 0) {
  console.log('[tipado] OK: sin any, sin as unknown, sin @ts-ignore, sin return await, sin varias sentencias, sin tipos fuera de schemas.ts y sin carpetas schemas/');
} else {
  for (const h of hallazgos.slice(0, 60)) console.error(`[tipado] ${h.regla} · ${h.fichero}:${h.linea} · ${h.texto}`);
  console.error(`[tipado] ${total} hallazgos: ${JSON.stringify(cuenta)}`);
}
Deno.exit(total === 0 ? 0 : 1);
