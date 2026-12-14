/**
 * schemas.ts — los tipos de `view/finanzas/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvFacturaFormProps, ItemFactura, AvGraficaProps, AvFinanzasProps, ClienteRef, Factura, FacturaDatos, Tasa, Transaccion, TransaccionDatos, AvTransaccionFormProps } from '../../../src/js/consts/schemas.js';
import { FacturaDatosSchema, MONEDAS, ClienteRefSchema, ConversionSchema, FacturaSchema, ResumenFinanzasSchema, TasaSchema, TransaccionSchema, ESTADOS_TRANSACCION, TIPOS_TRANSACCION, TransaccionDatosSchema } from '../../../src/js/consts/schemas.js';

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
