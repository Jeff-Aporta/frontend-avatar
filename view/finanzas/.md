# Vista `finanzas` — Finanzas y contabilidad

Shell: `<av-finanzas>`. Ruta: `#/finanzas`. Página aislada: `/view/finanzas/`. Demo: `/view/finanzas/demo/`. Spec: [`agents/specs/foundation/67-finanzas.md`](../../agents/specs/foundation/67-finanzas.md).

## Alcance

- Dentro: los KPIs del mes, las gráficas, el conversor de monedas, las transacciones y las facturas.
- Pestañas: `general`, `transacciones`, `facturas`, `hoja`.
- Fuera: los clientes (vista `crm`) y la nómina (vista `rrhh`).

## Contrato

- Hijos: `av-finanzas-grafica`, `av-conversor`, `av-transaccion-form`, `av-factura-form` y la tabla transversal `av-tabla` (prefijo `av-finanzas`); solo pintan y emiten `av-finanzas-*`. El shell es el único que habla con el API.
- El conversor no calcula: pide la conversión al API (`convertir`) y muestra la tasa aplicada.
- Escritura con el permiso `avatar.finanzas`; sin él se consulta todo y no se registra, edita, emite ni cobra.
- Dominio sin DOM en `utils/finanzas.ts` (indicadores, series, columnas, filas, estado efectivo, totales y equivalencias).

## Qué no hacer

- HTML suelto fuera de un componente; colores fuera de los tokens `--iswc-*`; `fetch` directo al API.
