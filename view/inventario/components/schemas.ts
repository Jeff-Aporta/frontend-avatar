/**
 * schemas.ts — los tipos de `view/inventario/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import { AlertaStockSchema, type AvInventarioProps, type ClientePedido, ClientePedidoSchema, type ItemPedido, ItemPedidoSchema, type Movimiento, type MovimientoDatos, MovimientoSchema, type Pedido, type PedidoDatos, PedidoSchema, type Producto, type ProductoDatos, ProductoSchema, type Proveedor, type ProveedorDatos, ProveedorSchema, ResumenInventarioSchema } from '../../../src/js/consts/schemas/inventario/schemas.js';
import { type AvMovimientoFormProps, MovimientoDatosSchema, TIPOS_MOVIMIENTO } from '../../../src/js/consts/schemas/inventario/schemas.js';
import { type AvPedidoFormProps, ESTADOS_PEDIDO, PedidoDatosSchema, TIPOS_PEDIDO } from '../../../src/js/consts/schemas/inventario/schemas.js';
import { type AvProductoFormProps, ProductoDatosSchema } from '../../../src/js/consts/schemas/inventario/schemas.js';
import { type AvProveedorFormProps, ProveedorDatosSchema } from '../../../src/js/consts/schemas/inventario/schemas.js';

// ---- de all.ts ------------------------------------------------------

// ---- de av-inventario.ts --------------------------------------------
export type ConProps = HTMLElement & { props: Record<string, unknown> };
export type Detalle<T> = CustomEvent<T>;
export type Entidad = 'productos' | 'movimientos' | 'pedidos' | 'proveedores';

// ---- de av-movimiento-form.ts ---------------------------------------
export type DialogoEl = HTMLElement & { open: boolean };

// ---- de av-pedido-form.ts -------------------------------------------
export type DialogoElPedidoForm = HTMLElement & { open: boolean };
export type Campo = HTMLElement & { value: string };
export type ItemLocal = { iproducto: number; cantidad: number; precio: number };

// ---- de av-producto-form.ts -----------------------------------------
export type DialogoElProductoForm = HTMLElement & { open: boolean };
export type Interruptor = HTMLElement & { checked: boolean };

// ---- de av-proveedor-form.ts ----------------------------------------
export type DialogoElProveedorForm = HTMLElement & { open: boolean };

// ---- de av-stock-alertas.ts -----------------------------------------
