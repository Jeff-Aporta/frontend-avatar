# Vista `rrhh` — Recursos humanos

Shell: `<av-rrhh>`. Ruta: `#/rrhh`. Página aislada: `/view/rrhh/`. Demo: `/view/rrhh/demo/`. Spec: [`agents/specs/foundation/69-rrhh.md`](../../agents/specs/foundation/69-rrhh.md).

## Alcance

- Dentro: los KPIs, las gráficas, los empleados, el control de asistencia por día con su historial y las solicitudes (vacaciones, permisos, certificados) con su aprobación.
- Pestañas: `general`, `empleados`, `asistencia`, `solicitudes`.
- Fuera: los usuarios y los roles de la plataforma (vista `admin`) y los pagos de nómina (vista `finanzas`).

## Contrato

- Hijos: `av-rrhh-grafica`, `av-asistencia-dia`, `av-solicitudes`, `av-empleado-form`, `av-solicitud-form` y la tabla transversal `av-tabla` (prefijo `av-rrhh`); solo pintan y emiten `av-rrhh-*`. El shell es el único que habla con el API.
- Marcar asistencia deja la fila «ocupada» hasta que el API responde y luego actualiza solo esa fila.
- Escritura con el permiso `avatar.rrhh`; sin él se consulta todo y no se marca asistencia, ni se registran o resuelven solicitudes, ni se editan empleados.
- Dominio sin DOM en `utils/rrhh.ts` (indicadores, series, filas del día, conteos, columnas, solicitudes con nombre y días).

## Qué no hacer

- HTML suelto fuera de un componente; colores fuera de los tokens `--iswc-*`; `fetch` directo al API.
