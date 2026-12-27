/**
 * props-registro.ts — qué claves de `.props` reconoce cada tag. Lo que no está aquí se avisa.
 *
 * Al crear un componente con `props`: su schema va en `consts/schemas.ts` (transversal) o en
 * `consts/<vista>/schemas.ts` (de una vista), dentro del mapa `*_PROPS` de ese archivo. Todo setter de `props`
 * pasa por `revisarProps`.
 */
import { avisarPropsNoIdentificadas, clavesDe, instalarVigilanciaAtributos } from './zod.js';
import { APP_PROPS, INICIO_PROPS, ACCESO_PROPS, PANEL_PROPS, CANALES_PROPS, CHAT_PROPS, PROYECTOS_PROPS, CRM_PROPS, ORGANIZACION_PROPS, ASISTENTE_PROPS, ADMIN_PROPS, CORREOS_PROPS, FINANZAS_PROPS, INVENTARIO_PROPS, RRHH_PROPS } from '../consts/schemas.js';

const MAPA = new Map<string, ReadonlySet<string>>();

export function registrarClaves(tag: string, esquema: { shape: object }): void {
  MAPA.set(tag, clavesDe(esquema));
}

for (const grupo of [APP_PROPS, INICIO_PROPS, ACCESO_PROPS, PANEL_PROPS, CANALES_PROPS, CHAT_PROPS, PROYECTOS_PROPS, CRM_PROPS, ORGANIZACION_PROPS, ASISTENTE_PROPS, ADMIN_PROPS, CORREOS_PROPS, FINANZAS_PROPS, INVENTARIO_PROPS, RRHH_PROPS]) {
  for (const [tag, esquema] of Object.entries(grupo as Record<string, { shape: object }>)) registrarClaves(tag, esquema);
}

export function revisarProps(tag: string, valor: unknown): void {
  if (!valor || typeof valor !== 'object') return;
  const claves = MAPA.get(tag);
  if (claves) avisarPropsNoIdentificadas(tag, claves, valor);
}

if (typeof document !== 'undefined') instalarVigilanciaAtributos('av', (tag) => MAPA.get(tag));
