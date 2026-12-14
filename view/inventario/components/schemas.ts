/**
 * schemas.ts — los tipos de `view/inventario/components` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

import type { AvInventarioProps, ClientePedido, ItemPedido, Movimiento, MovimientoDatos, Pedido, PedidoDatos, Producto, ProductoDatos, Proveedor, ProveedorDatos, AvMovimientoFormProps, AvPedidoFormProps, AvProductoFormProps, AvProveedorFormProps } from '../../../src/js/consts/schemas.js';
import { AlertaStockSchema, ClientePedidoSchema, ItemPedidoSchema, MovimientoSchema, PedidoSchema, ProductoSchema, ProveedorSchema, ResumenInventarioSchema, MovimientoDatosSchema, TIPOS_MOVIMIENTO, ESTADOS_PEDIDO, PedidoDatosSchema, TIPOS_PEDIDO, ProductoDatosSchema, ProveedorDatosSchema } from '../../../src/js/consts/schemas.js';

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
