# Vista `inventario` — Inventario

Shell: `<av-inventario>`. Ruta: `#/inventario`. Página aislada: `/view/inventario/`. Demo: `/view/inventario/demo/`. Spec: [`agents/specs/foundation/68-inventario.md`](../../agents/specs/foundation/68-inventario.md).

## Alcance

- Dentro: los KPIs, las alertas de stock, el catálogo de productos, los movimientos de stock (kardex), los pedidos con sus ítems y los proveedores.
- Pestañas: `productos`, `movimientos`, `pedidos`, `proveedores`.
- Fuera: la facturación (vista `finanzas`) y los clientes (vista `crm`).

## Contrato

- Hijos: `av-stock-alertas`, `av-producto-form`, `av-movimiento-form`, `av-pedido-form`, `av-proveedor-form` y la tabla transversal `av-tabla` (prefijo `av-inventario`); solo pintan y emiten `av-inventario-*`. El shell es el único que habla con el API.
- El stock solo cambia con un movimiento (`movimiento`): entrada, salida o ajuste; nunca se edita el stock a mano.
- Escritura con el permiso `avatar.inventario`; sin él se consulta todo y no se mueve stock ni se edita catálogo, pedidos ni proveedores.
- Dominio sin DOM en `utils/inventario.ts` (nivel de stock, indicadores, columnas, filas, búsqueda, stock resultante, total de pedido y relacionados).

## Qué no hacer

- HTML suelto fuera de un componente; colores fuera de los tokens `--iswc-*`; `fetch` directo al API.
