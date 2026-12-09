/**
 * schemas.ts — los tipos de `view/finanzas/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { type AvFacturaFormProps, FacturaDatosSchema, type ItemFactura, MONEDAS } from '../../../src/js/consts/schemas/finanzas/schemas.js';
import type { AvGraficaProps } from '../../../src/js/consts/schemas/componentes/schemas.js';
import { type AvFinanzasProps, type ClienteRef, ClienteRefSchema, ConversionSchema, type Factura, type FacturaDatos, FacturaSchema, ResumenFinanzasSchema, type Tasa, TasaSchema, type Transaccion, type TransaccionDatos, TransaccionSchema } from '../../../src/js/consts/schemas/finanzas/schemas.js';
import { type AvTransaccionFormProps, ESTADOS_TRANSACCION, TIPOS_TRANSACCION, TransaccionDatosSchema } from '../../../src/js/consts/schemas/finanzas/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-conversor.ts ---------------------------------------------
export type Campo = HTMLElement & { value: string };

// ---- de av-factura-form.ts ------------------------------------------
export type DialogoEl = HTMLElement & { open: boolean };
export type CampoFacturaForm = HTMLElement & { value: string };

// ---- de av-finanzas-grafica.ts --------------------------------------
export type Grafica = HTMLElement & { props: Partial<AvGraficaProps> };

// ---- de av-finanzas-hoja.ts -----------------------------------------
export type Hoja = HTMLElement & { value: unknown };

// ---- de av-finanzas.ts ----------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type Detalle<T> = CustomEvent<T>;
export type Entidad = 'transacciones' | 'facturas';

// ---- de av-transaccion-form.ts --------------------------------------
export type DialogoElTransaccionForm = HTMLElement & { open: boolean };
