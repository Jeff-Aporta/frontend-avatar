// estructura.test.ts — la ESTRUCTURA del repo (el estándar del autor, 11-dic-2026) y lo que el build publica.
//
//   W-ESTR-01  los ficheros estáticos viven en `src/assets/` (nunca `assets/` en la raíz) y el build los publica
//              en `dist/cdn/assets/` (la ruta que piden las páginas y el front).
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { definirPruebas } from '@iswc/pruebas';

const RAIZ = Deno.cwd();

export default definirPruebas([
  {
    nombre: 'estructura W-ESTR-01 los estáticos viven en src/assets y se publican en dist/cdn/assets',
    categoria: 'what',
    correr({ expect }) {
      expect('no hay assets/ en la raíz', !existsSync(join(RAIZ, 'assets')));
      expect('la fuente está en src/assets/', existsSync(join(RAIZ, 'src', 'assets')));
      expect('el build la publica en dist/cdn/assets/', existsSync(join(RAIZ, 'dist', 'cdn', 'assets')));
      const fuente = readdirSync(join(RAIZ, 'src', 'assets'));
      const publicado = readdirSync(join(RAIZ, 'dist', 'cdn', 'assets'));
      for (const d of fuente) expect(`${d} publicado`, publicado.includes(d));
    },
  },
]);
