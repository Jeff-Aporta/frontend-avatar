// formato.test.ts — las TRES reglas de FORMATO del autor (11-dic-2026), las obligatorias para todo
// el código del ecosistema:
//
//   1. una sentencia por línea (la más importante),
//   2. un type por línea (el tipo no se reparte),
//   3. `type` en vez de `interface`.
//
// La regla falla sola: si alguien vuelve a romper el formato, esta prueba sale en ROJO.
// El detector vive EN el repo (`agents/scripts/check-formato.mjs`), que es donde se rompe la regla.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { definirPruebas } from '@iswc/pruebas';
import { analizarRepo } from '../../agents/scripts/check-formato.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

export default definirPruebas([
  {
    nombre: 'formato FMT-01 el repo cumple las tres reglas de formato del autor',
    categoria: 'what',
    // Enfriamiento corto: la regla rota tiene que verse al instante (con el de por defecto, un verde
    // reciente hace saltarse la prueba y la regla rota pasa sin que nadie lo vea).
    factorCooldown: 0.1,
    correr({ expect }) {
      const informe = analizarRepo(RAIZ);
      const detalle = informe.violaciones.map((v) => `${v.archivo}:${v.linea} [${v.regla}] ${v.detalle}`).join('\n');
      expect(`sin violaciones de formato en ${informe.ficheros} ficheros\n${detalle}`, informe.violaciones.length === 0);
    },
  },
]);
