# Vista `correos` — Correos (DUO eMail)

Shell: `<av-correos>`. Ruta: `#/correos`. Página aislada: `/view/correos/`. Demo: `/view/correos/demo/`. Spec: [`agents/specs/foundation/66-correos.md`](../../agents/specs/foundation/66-correos.md).

## Alcance

- Dentro: los KPIs del buzón, las carpetas (entrada, enviados, archivados, papelera), la lista con buscador, el lector, la redacción (nuevo, responder, reenviar) y las marcas (leído, destacado, carpeta).
- Fuera: las notificaciones del panel, el chat por canales y la gestión de miembros (vista `organizacion`).

## Contrato

- Hijos: `av-correo-carpetas`, `av-correo-lista`, `av-correo-lector`, `av-correo-redactar`; solo pintan y emiten `av-correo-*`. El shell es el único que habla con el API.
- Escritura con el permiso `avatar.correo`; sin él se lee, pero no se redacta, responde, reenvía, destaca ni mueve.
- Dominio sin DOM en `utils/correos.ts` (carpetas con conteo, KPIs, borradores, vista previa, etiquetas y relacionados).

## Qué no hacer

- HTML suelto fuera de un componente; colores fuera de los tokens `--iswc-*`; `fetch` directo al API.
