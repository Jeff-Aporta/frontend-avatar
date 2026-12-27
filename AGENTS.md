# AGENTS.md — Avatar

Punto de entrada para cualquier agente. App de web components sobre el kit **iswc-base**, creada con
`create-iswc-app` (estándar **iswc-foundation**): misma estructura, mismas tareas y mismas reglas que
todas las apps iswc.

<!-- INICIO ÍNDICE GENERADO POR migrar-agents.mjs -->


## Runbooks

- [README](agents/runbooks/README.md) — Los runbooks (el CÓMO)
- [tipar-fuerte](agents/runbooks/tipar-fuerte.md) — Tipar fuerte el repo (el CÓMO)

## Especificaciones

- [FOUNDATION](agents/specs/FOUNDATION.md) — Prompt guía para lanzar agentes HOW «ciegos» que reconstruyan `src/` y `view/` SOLO a partir de
- [README](agents/specs/README.md) — Normativo**: `FOUNDATION.md`, `W2H.md` y `foundation/`.
- [W2H](agents/specs/W2H.md) — Pasos que sigue el agente que cambia Avatar para dejar `agents/specs/foundation/` al día, con foco en
- [especificar-what](agents/specs/especificar-what.md) — Cómo se escriben specs y pruebas en una app iswc (estándar común). Úsala antes de escribir o cambiar una spec, una prueba o un comportamiento observable.
- [10-plataforma](agents/specs/foundation/10-plataforma.md) — Alcance: qué es Avatar, cómo arranca la página, las tareas de Deno, el build a `dist/cdn/` y los
- [15-busqueda-semantica](agents/specs/foundation/15-busqueda-semantica.md) — Cómo se calibró la búsqueda por embeddings de corpus fijos cuya consulta se vectoriza en el navegador. Hoy la usa el
- [20-componentes-y-vistas](agents/specs/foundation/20-componentes-y-vistas.md) — Alcance: cómo se define un componente `av-*`, cómo se registra, cómo se define una vista
- [30-publico](agents/specs/foundation/30-publico.md) — Quien no tiene sesión ve qué es Avatar y puede entrar.
- [35-panel](agents/specs/foundation/35-panel.md) — El tablero de la empresa activa: cómo va el equipo de un vistazo.
- [40-canales](agents/specs/foundation/40-canales.md) — Alcance: la vista `canales` (`/canales/` (id `icanal` en el historial)): lista de canales visibles, conversación, envío, no leídos y creación
- [42-chat](agents/specs/foundation/42-chat.md) — Alcance: la familia de componentes `av-chat-*` (reutilizables, pensados para subir luego al kit), su núcleo sin DOM
- [45-asistente](agents/specs/foundation/45-asistente.md) — Alcance: la vista `asistente` (`/asistente/`): chat con el asistente AVO. Fuera: cómo AVO construye la respuesta
- [50-proyectos](agents/specs/foundation/50-proyectos.md) — Alcance: la vista `proyectos` (`/proyectos/` (id `iproyecto` en el historial)): selector de proyecto, tablero kanban, tareas, comentarios
- [55-crm](agents/specs/foundation/55-crm.md) — Alcance: la vista `crm` (`/crm/` (id `icliente` en el historial)): embudo por etapa, tabla de clientes y su formulario. Fuera: la
- [60-organizacion](agents/specs/foundation/60-organizacion.md) — Alcance: la vista `organizacion` (`/organizacion/`). Fuera: usuarios y roles (spec `65`), canales y proyectos.
- [65-admin](agents/specs/foundation/65-admin.md) — Alcance: la vista `admin` (`/admin/`). Fuera: miembros de empresas (spec `60`).
- [66-correos](agents/specs/foundation/66-correos.md) — Alcance: la vista `correos` (`/correos/`, id opcional = carpeta inicial): KPIs del buzón, carpetas, lista, lectura,
- [67-finanzas](agents/specs/foundation/67-finanzas.md) — Alcance: la vista `finanzas` (`/finanzas/`, id opcional = pestaña: general, transacciones o facturas): KPIs del mes,
- [68-inventario](agents/specs/foundation/68-inventario.md) — Alcance: la vista `inventario` (`/inventario/`, id opcional = pestaña: productos, movimientos, pedidos o proveedores):
- [69-rrhh](agents/specs/foundation/69-rrhh.md) — Alcance: la vista `rrhh` (`/rrhh/`, id opcional = pestaña: general, empleados, asistencia o solicitudes): KPIs,
- [70-pruebas-gate-y-sync](agents/specs/foundation/70-pruebas-gate-y-sync.md) — Alcance: el sistema común de pruebas del kit, la batería `test:all` y el sync al entregable.
- [README](agents/specs/foundation/README.md) — Desde estas specs se reconstruye la app (`../FOUNDATION.md`); se mantienen con
- [_BRIEF](agents/specs/foundation/_BRIEF.md) — Objetivo: specs AUTOSUFICIENTES. Si `src/` y `view/` se borran, agentes HOW «ciegos» deben poder
- [inventario-componentes](agents/specs/inventario-componentes.md) — Generado de los `.json` de demos. Total: 84.
- [README](agents/specs/iswc/README.md) — Copias sembradas por `create-iswc-app` desde el kit (`iswc-base/skills/iswc-foundation`). Son el
- [actualizar-pin](agents/specs/iswc/actualizar-pin.md) — Subir el kit iswc-base a otro SHA en una app iswc (pin congelado + vendor + gate). Úsala para alinear la app con la última versión del kit, periódicamente.
- [demo-componente](agents/specs/iswc/demo-componente.md) — Escribir el playground .json (iswc-preview/v1) y registrar un componente en la galería de la app. Úsala al crear un componente o al cambiar su API pública.
- [PROMPT](agents/specs/iswc/kit/PROMPT.md) — Utiliza **ISWC** exclusivamente mediante **CDN** (o copia local vía `/iswc-base:local`).
- [SKILL](agents/specs/iswc/kit/SKILL.md) — Obliga a reusar el kit iswc-* (Jeff-Aporta/is-webcomponents) al fundar o extender apps de web components sin framework. Usar cuando hay CDN loader.min.mjs / is-base / palettes, tags iswc-button iswc-dialog iswc-data-grid iswc-chart iswc-icon, APIs IswcUi / md-hydrate / response-cache, apps tipo frontend-webcomponents / tk-*, migraciones desde React/MUI/Svelte, o cuando se pueda reinventar UI del catálogo.
- [catalog](agents/specs/iswc/kit/catalog.md) — Fuente viva: regenerar con `node scripts/sync-skill-catalog.mjs`.
- [reference](agents/specs/iswc/kit/reference.md) — Usar este mapa al elegir tag. API exacta: MD del módulo en el repo.
- [build](agents/specs/iswc/kit/tools/build.md) — Fundar una app nueva o extender una existente reusando el kit `is-*` por
- [local](agents/specs/iswc/kit/tools/local.md) — Preferir copias **locales** del kit (JS + CSS) sobre CDN para una app
- [migrate](agents/specs/iswc/kit/tools/migrate.md) — Convertir un frontend con framework (React, MUI, Svelte, Vue, Angular, etc.)
- [runtime](agents/specs/iswc/kit/tools/runtime.md) — Herramientas del kit que **no** son tags `iswc-*`. Los agentes deben conocerlas
- [nueva-vista](agents/specs/iswc/nueva-vista.md) — Crear una vista view/<v>/ en una app iswc (shell, página aislada, demo, utils y registro). Úsala cuando nace un dominio nuevo de la app.
- [nuevo-componente](agents/specs/iswc/nuevo-componente.md) — Crear un componente av-* en una app iswc. Úsala cada vez que nace una pieza visible nueva o se migra una existente al estándar.

## Herramientas y scripts

- [README](agents/scripts/README.md) — Los scripts (las herramientas)

## Subproyectos

- [010-Que-es](docs/010-General/010-Que-es.md) — Qué es frontend-avatar
- [010-Mapa-de-vistas.md](docs/020-Vistas/010-Mapa-de-vistas.md) — Las pantallas del front en un diagrama (SVG y PNG).
- [README](docs/README.md) — frontend-avatar · Documentación
- [av-app](src/js/components/av/av-app.md) — Shell de Avatar: área pública en iswc-app-shell y privada en iswc-doc-layout (lateral de módulos, buscador global, empresa, sesión, tema y pie con paleta), una página real por vista.
- [av-boton-enlace](src/js/components/av/av-boton-enlace.md) — Botón del kit que navega con URL real y sin recarga.
- [av-campana](src/js/components/av/av-campana.md) — Campana con contador y centro de notificaciones (chats sin leer y avisos del API), marcar leídas, sonido y permiso del navegador.
- [av-escena](src/js/components/av/av-escena.md) — Ilustración Corporate Memphis compuesta por capas (personajes WebP + formas en colores de la paleta) con halo de neón y movimiento suave.
- [av-grafica](src/js/components/av/av-grafica.md) — Tarjeta con una gráfica de barras o dona del kit, su título y sus estados de carga y vacío. Los componentes de vista solo traducen datos a `config`.
- [av-link](src/js/components/av/av-link.md) — Enlace interno sin recarga: href real y estado activo; en avatar va a una vista y en cualquier web estática ISWC navega por ?s=.
- [av-logo](src/js/components/av/av-logo.md) — Logo de Avatar en SVG en línea, teñido con los tokens de la paleta, con nombre opcional y satélite en órbita.
- [av-menu-lateral](src/js/components/av/av-menu-lateral.md) — Menú lateral de módulos ligado a la URL.
- [av-migas](src/js/components/av/av-migas.md) — Migas de pan de la ruta actual.
- [av-outlet](src/js/components/av/av-outlet.md) — Punto de montaje de la vista de la ruta actual.
- [av-perfil-selector](src/js/components/av/av-perfil-selector.md) — Cambia de perfil de prueba; con sesión guardada es directo y sin ella pide el PIN de 4 dígitos.
- [av-perfiles-lista](src/js/components/av/av-perfiles-lista.md) — Lista única de perfiles de prueba; el clic entra con ese perfil.
- [av-perfiles-tabla](src/js/components/av/av-perfiles-tabla.md) — Diálogo con usuario, nombre, rol y PIN sin hash de los perfiles de prueba.
- [av-pestanas](src/js/components/av/av-pestanas.md) — Pestañas del kit ligadas a la URL.
- [av-reporte](src/js/components/av/av-reporte.md) — Botón flotante para reportar un error con texto, imágenes y notas de voz; lleva solo el HTML de la página y el contexto.
- [av-spa-redirect](src/js/components/av/av-spa-redirect.md) — Redirige una página estática (con metadatos para redes sociales) a la SPA raíz con su ?s=, conservando los utm_*.
- [av-tabla](src/js/components/av/av-tabla.md) — Tabla de catálogo reutilizable (buscador, grid del kit y estado vacío) configurada por props; la búsqueda la resuelve el shell.
- [av-chat-adjunto](src/js/components/chat/av-chat-adjunto.md) — Archivo adjunto: imagen o video en miniatura (abre el visor) o documento con ícono, nombre, tamaño y descarga; en previa, quitar y motivo.
- [av-chat-audio](src/js/components/chat/av-chat-audio.md) — Reproductor de notas de voz: reproducir, onda como barra de avance (también con flechas), tiempo y velocidad 1×/1.5×/2×.
- [av-chat-burbuja](src/js/components/chat/av-chat-burbuja.md) — Un mensaje: cola, autor con color, reenviado, cita, adjunto, formato ligero, emojis grandes, editado, hora, ✓/✓✓, progreso, reintentar y reacciones.
- [av-chat-busqueda](src/js/components/chat/av-chat-busqueda.md) — Búsqueda de mensajes en un chat o en todos, por texto o por significado, con resultados resaltados que abren el mensaje.
- [av-chat-cabecera](src/js/components/chat/av-chat-cabecera.md) — Cabecera de la conversación: foto, nombre, estado (en línea, escribiendo, últ. vez) y llamadas, búsqueda e info.
- [av-chat-compositor](src/js/components/chat/av-chat-compositor.md) — Redactor: Enter envía, crece hasta 6 líneas, emojis, cita o edición, adjuntos (botón, pegar, soltar) con vista previa y nota de voz con onda.
- [av-chat-emojis](src/js/components/chat/av-chat-emojis.md) — Selector de emojis con recientes, categorías, búsqueda en español y cuadrícula navegable con flechas.
- [av-chat-grupo-form](src/js/components/chat/av-chat-grupo-form.md) — Crear grupo (integrantes → nombre, descripción y foto), editarlo o agregar integrantes.
- [av-chat-info](src/js/components/chat/av-chat-info.md) — Panel de info: foto, nombre, descripción, silenciar/fijar/archivar, multimedia, archivos, enlaces, destacados e integrantes con roles; o la info de lectura de un mensaje.
- [av-chat-item](src/js/components/chat/av-chat-item.md) — Una fila de la lista: foto con presencia, nombre, hora, marcas, vista previa, no leídos y menú (fijar, silenciar, archivar, no leído).
- [av-chat-lista](src/js/components/chat/av-chat-lista.md) — Columna de chats con buscador, filtros rápidos, archivados y filas reconciliadas por id (sin parpadeo).
- [av-chat-llamada](src/js/components/chat/av-chat-llamada.md) — Llamada de voz o video: entrante con aceptar/rechazar, saliente, y activa con mosaico, quién habla, duración y controles.
- [av-chat-mensajes](src/js/components/chat/av-chat-mensajes.md) — La conversación: días, ráfagas, línea de no leídos, carga de anteriores sin saltar, «bajar» con contador, fijado y menú contextual; reconcilia por clave.
- [av-chat-nuevo](src/js/components/chat/av-chat-nuevo.md) — Diálogo «Nuevo chat»: buscador de personas; elegir una abre o crea el directo; acceso a «Nuevo grupo».
- [av-chat-reacciones](src/js/components/chat/av-chat-reacciones.md) — Reacciones de un mensaje agrupadas con conteo y quién reaccionó; tocar pone o quita la propia.
- [av-chat-reenviar](src/js/components/chat/av-chat-reenviar.md) — Diálogo para reenviar un mensaje a uno o varios chats.
- [av-chat-tema](src/js/components/chat/av-chat-tema.md) — Elige el tema de un chat, predefinido o propio con dos colores y ángulo.
- [av-chat-visor](src/js/components/chat/av-chat-visor.md) — Imágenes y videos a pantalla completa sobre iswc-lightbox: anterior/siguiente, autor y fecha, descarga y cerrar.
- [av-chat](src/js/components/chat/av-chat.md) — Chat completo nivel WhatsApp/Telegram: lista, conversación, panel lateral, diálogos, visor y llamadas; habla con un ChatBackend.
- [README](view/acceso/README.md) — Shell: `<av-acceso>`. Ruta: `#/acceso`. Página aislada: `/view/acceso/`. Demo: `/view/acceso/demo/`.
- [av-acceso](view/acceso/components/av-acceso.md) — Shell del login: iswc-login del kit + cuentas de prueba; autentica con el plugin identity de DER y navega al panel.
- [README](view/admin/README.md) — Shell: `<av-admin>`. Ruta: `#/admin`. Página aislada: `/view/admin/`. Demo: `/view/admin/demo/`. Spec: `agents/specs/foundation/65-admin.md`.
- [av-admin](view/admin/components/av-admin.md) — Shell de Administración: usuarios, roles y permisos (solo avatar.seguridad) y Mi cuenta (contraseña y sesiones).
- [av-almacenamiento](view/admin/components/av-almacenamiento.md) — Límite de tamaño por archivo y uso del almacenamiento en R2.
- [av-roles](view/admin/components/av-roles.md) — Roles del grupo AVATAR con sus acciones; crear rol y dar/negar/quitar una acción del catálogo.
- [av-usuario-form](view/admin/components/av-usuario-form.md) — Diálogo para crear o editar un usuario (identidad DER); valida y emite av-usuario-guardar.
- [av-usuarios](view/admin/components/av-usuarios.md) — Tabla de usuarios (iswc-ag-grid) con acciones sobre la fila elegida: editar, eliminar y asignar rol principal.
- [README](view/asistente/README.md) — Shell: `<av-asistente>`. Ruta: `#/asistente`. Página aislada: `/view/asistente/`. Demo: `/view/asistente/demo/`.
- [av-asistente](view/asistente/components/av-asistente.md) — Shell del chat con el asistente AVO: historial, preguntas libres, sugerencias como chips y respuesta con datos de la empresa activa.
- [av-avo-mensaje](view/asistente/components/av-avo-mensaje.md) — Burbuja del chat con AVO: el usuario a la derecha con su avatar, AVO a la izquierda con ícono de robot.
- [README](view/canales/README.md) — Shell: `<av-canales>`. Ruta: `#/canales/<icanal>`. Página aislada: `/view/canales/`. Demo: `/view/canales/demo/`.
- [av-canal-form](view/canales/components/av-canal-form.md) — Diálogo para crear un canal (nombre, tipo, equipo, descripción); emite av-canal-crear y av-canal-form-cerrar.
- [av-canales](view/canales/components/av-canales.md) — Shell de la vista canales: lista de canales de la empresa activa y conversación del canal abierto; envía, marca leído y refresca cada 8 s.
- [README](view/chat-demo/README.md) — Shell: `<av-chat-demo>`. Ruta: `#/chat-demo`. Página aislada: `/view/chat-demo/`. Demo: `/view/chat-demo/demo/`. Spec: [`agents/specs/foundation/42-chat.md`](..
- [av-chat-demo](view/chat-demo/components/av-chat-demo.md) — Shell de la vista chat-demo: el chat sobre la sala pública del demo, «hablar como», otra pestaña, simular aviso, reiniciar y (con sesión) API real.
- [README](view/correos/README.md) — Shell: `<av-correos>`. Ruta: `#/correos`. Página aislada: `/view/correos/`. Demo: `/view/correos/demo/`. Spec: [`agents/specs/foundation/66-correos.md`](../../a
- [av-correo-carpetas](view/correos/components/av-correo-carpetas.md) — Navegación de carpetas del buzón (entrada, enviados, archivados, papelera) con conteos; clic emite av-correos-carpeta.
- [av-correo-lector](view/correos/components/av-correo-lector.md) — Panel de lectura de un correo con acciones (responder, reenviar, destacar, no leído, archivar, papelera) y relacionados que se ocultan si no hay.
- [av-correo-lista](view/correos/components/av-correo-lista.md) — Lista de correos de una carpeta con buscador, estado leído, etiquetas, hora relativa y estrella; refresca sin perder el foco.
- [av-correo-redactar](view/correos/components/av-correo-redactar.md) — Diálogo para redactar, responder o reenviar un correo interno (destinatarios, CC, asunto, etiquetas, mensaje) validado con Zod.
- [av-correos](view/correos/components/av-correos.md) — Shell de DUO eMail: KPIs del buzón, carpetas, lista y lector en panel dividido y redacción; habla con el API (bandeja, marcar, enviar, resumen).
- [README](view/crm/README.md) — Shell: `<av-crm>`. Ruta: `#/crm[/<icliente>]`. Página aislada: `/view/crm/`. Demo: `/view/crm/demo/`.
- [av-cliente-form](view/crm/components/av-cliente-form.md) — Diálogo de cliente del CRM (crear, ver/editar, eliminar); de solo lectura sin permiso de gestión.
- [av-crm](view/crm/components/av-crm.md) — Shell del CRM: embudo por etapa, tabla de clientes y diálogo de cliente; carga y escribe con los controllers de DER.
- [av-embudo](view/crm/components/av-embudo.md) — Embudo CRM en tarjetas por etapa (conteo y valor); clic filtra la tabla (emite av-crm-filtrar).
- [README](view/finanzas/README.md) — Shell: `<av-finanzas>`. Ruta: `#/finanzas`. Página aislada: `/view/finanzas/`. Demo: `/view/finanzas/demo/`. Spec: [`agents/specs/foundation/67-finanzas.md`](..
- [av-conversor](view/finanzas/components/av-conversor.md) — Conversor de monedas con las tasas de la empresa: monto, origen, intercambio y destino; el shell convierte con el API.
- [av-factura-form](view/finanzas/components/av-factura-form.md) — Diálogo de factura con ítems editables y totales en vivo; editable solo en borrador, con Emitir y Registrar pago según el estado.
- [av-finanzas-grafica](view/finanzas/components/av-finanzas-grafica.md) — Barras del mes anterior contra el actual (ingresos, gastos, beneficio) y dona de gastos por categoría; refresca sin repintar.
- [av-finanzas-hoja](view/finanzas/components/av-finanzas-hoja.md) — Hoja de cuadre con iswc-spreadsheet: vuelca las transacciones y totaliza por moneda con fórmulas.
- [av-finanzas](view/finanzas/components/av-finanzas.md) — Shell de finanzas: KPIs del mes, gráficas, conversor de monedas, transacciones y facturas (emitir/pagar); habla con el API.
- [av-transaccion-form](view/finanzas/components/av-transaccion-form.md) — Diálogo para registrar, editar o eliminar una transacción (tipo, categoría, monto, moneda, fecha, estado); solo lectura sin permiso.
- [README](view/inicio/README.md) — Shell: `<av-inicio>`. Ruta: `#/inicio`. Página aislada: `/view/inicio/`. Demo: `/view/inicio/demo/`.
- [av-abierto](view/inicio/components/av-abierto.md) — «Un software empresarial moderno, flexible y abierto»: banda con el degradado de la paleta y seis pilares.
- [av-caracteristicas](view/inicio/components/av-caracteristicas.md) — Rejilla de tarjetas con las características principales de Avatar (ícono, título, texto).
- [av-comunidad](view/inicio/components/av-comunidad.md) — «Únete a nuestra comunidad»: constelación de personas que aparecen por turnos, título, texto y cifras.
- [av-hero](view/inicio/components/av-hero.md) — Portada de la landing: lema, texto, botones «Empieza ahora»/«Ir al panel» y «Conoce a AVO», e ilustración.
- [av-inicio](view/inicio/components/av-inicio.md) — Shell de la landing pública: hero, características, precios y pie; enruta los botones de sus hijos.
- [av-precios](view/inicio/components/av-precios.md) — Planes y precios de Avatar en tarjetas; el destacado resalta. «Suscribirse» lleva al acceso.
- [README](view/inventario/README.md) — Shell: `<av-inventario>`. Ruta: `#/inventario`. Página aislada: `/view/inventario/`. Demo: `/view/inventario/demo/`. Spec: [`agents/specs/foundation/68-inventar
- [av-inventario](view/inventario/components/av-inventario.md) — Shell de inventario: KPIs, alertas de stock, productos, kardex, pedidos y proveedores con sus diálogos; habla con el API.
- [av-movimiento-form](view/inventario/components/av-movimiento-form.md) — Diálogo de entrada, salida o ajuste de stock con vista previa «actual → resultante» y aviso de stock insuficiente.
- [av-pedido-form](view/inventario/components/av-pedido-form.md) — Diálogo de pedido a proveedor o de cliente con estado, fechas, ítems (producto, cantidad, precio) y total en vivo.
- [av-producto-form](view/inventario/components/av-producto-form.md) — Diálogo de producto: catálogo editable, stock con nivel y atajos Entrada/Salida/Ajuste, margen y productos relacionados (se ocultan si no hay).
- [av-proveedor-form](view/inventario/components/av-proveedor-form.md) — Diálogo para crear, editar o eliminar un proveedor; uno que surte productos no se elimina.
- [av-stock-alertas](view/inventario/components/av-stock-alertas.md) — Franja de alertas de stock (agotados primero) con stock, mínimo, ubicación y Reponer; sin alertas, confirmación verde.
- [README](view/organizacion/README.md) — Shell: `<av-organizacion>`. Ruta: `#/organizacion`. Página aislada: `/view/organizacion/`. Demo: `/view/organizacion/demo/`. Spec: `agents/specs/foundation/60-o
- [av-empresa-form](view/organizacion/components/av-empresa-form.md) — Diálogo para crear o editar una empresa (nombre, NIT, sector, descripción); valida y emite av-empresa-guardar.
- [av-equipos](view/organizacion/components/av-equipos.md) — Tarjetas de equipos con color, descripción e integrantes; con permiso crea, edita, elimina y agrega/quita integrantes.
- [av-invitar-form](view/organizacion/components/av-invitar-form.md) — Diálogo para invitar un usuario existente a la empresa con rol y cargo; emite av-invitar-guardar.
- [av-miembros](view/organizacion/components/av-miembros.md) — Lista de miembros de la empresa con rol y cargo; con permiso, quitar (popconfirm) e Invitar.
- [av-organizacion](view/organizacion/components/av-organizacion.md) — Shell de Organización: pestañas Empresa, Miembros y Equipos de la empresa activa; habla con el API y reparte props a sus hijos.
- [README](view/panel/README.md) — Shell: `<av-panel>`. Ruta: `#/panel`. Página aislada: `/view/panel/`. Demo: `/view/panel/demo/`.
- [av-embudo-grafica](view/panel/components/av-embudo-grafica.md) — Traduce los clientes del resumen a barras por etapa en av-grafica, con el valor del pipeline en la cabecera.
- [av-kpis](view/panel/components/av-kpis.md) — Traduce el resumen de la empresa a iswc-stat-group: miembros, mensajes, proyectos, pendientes, vencidas y pipeline.
- [av-notificaciones](view/panel/components/av-notificaciones.md) — Tarjeta con las notificaciones del usuario y «Marcar leídas» (emite av-notificaciones-leer).
- [av-panel](view/panel/components/av-panel.md) — Shell del dashboard: KPIs, dona de tareas, embudo CRM y notificaciones de la empresa activa.
- [av-tareas-grafica](view/panel/components/av-tareas-grafica.md) — Traduce las tareas del resumen de la empresa a una dona en av-grafica.
- [README](view/proyectos/README.md) — Shell: `<av-proyectos>`. Ruta: `#/proyectos/<iproyecto>`. Página aislada: `/view/proyectos/`. Demo: `/view/proyectos/demo/`.
- [av-proyecto-form](view/proyectos/components/av-proyecto-form.md) — Diálogo para crear un proyecto (nombre, descripción, estado, fechas, equipo); emite av-proyecto-guardar.
- [av-proyectos](view/proyectos/components/av-proyectos.md) — Shell de proyectos: selector de proyecto, tablero kanban, formularios de tarea/proyecto y detalle con comentarios; el único que habla con el API.
- [av-tablero](view/proyectos/components/av-tablero.md) — Tablero kanban (iswc-kanban) de un proyecto: columnas y tarjetas con prioridad, vencimiento y asignado; arrastrar mueve, clic abre.
- [av-tarea-detalle](view/proyectos/components/av-tarea-detalle.md) — Cajón lateral con una tarea completa y sus comentarios; permite comentar, editar y eliminar (emite eventos av-tarea-*).
- [av-tarea-form](view/proyectos/components/av-tarea-form.md) — Diálogo para crear o editar una tarea (título, descripción, prioridad, columna, asignado, vencimiento, etiquetas); emite av-tarea-guardar.
- [README](view/rrhh/README.md) — Shell: `<av-rrhh>`. Ruta: `#/rrhh`. Página aislada: `/view/rrhh/`. Demo: `/view/rrhh/demo/`. Spec: [`agents/specs/foundation/69-rrhh.md`](../../agents/specs/fou
- [av-asistencia-dia](view/rrhh/components/av-asistencia-dia.md) — Control de asistencia de una fecha: contadores por estado y una fila por empleado con marcas rápidas (presente, retardo, ausente, vacaciones) y salida.
- [av-empleado-form](view/rrhh/components/av-empleado-form.md) — Diálogo para crear, editar o eliminar un empleado (datos, salario, estado, ingreso y usuario vinculado) y pedir una solicitud para él.
- [av-rrhh-grafica](view/rrhh/components/av-rrhh-grafica.md) — Dona de la asistencia de hoy y barras de la plantilla por departamento; refresca sin repintar.
- [av-rrhh](view/rrhh/components/av-rrhh.md) — Shell de RRHH: KPIs, gráficas, empleados, control de asistencia con historial y solicitudes con aprobar/rechazar; habla con el API.
- [av-solicitud-form](view/rrhh/components/av-solicitud-form.md) — Diálogo para registrar una solicitud (vacaciones, permiso o certificado) de un empleado, con conteo de días.
- [av-solicitudes](view/rrhh/components/av-solicitudes.md) — Solicitudes de vacaciones, permisos y certificados en tarjetas, con filtro por estado y Aprobar / Rechazar (con confirmación).

## Documentación

- [README](README.md) — Plataforma de comunicación y gestión para equipos empresariales (tipo Teams / Odoo): empresas, equipos, canales de chat,

## Excepciones

- `scripts/` no se mueve: scripts/ es el build, el gate y el vendor del PRODUCTO (build, gate, vendor, assets, bench): importan ../src/ y los invocan las tareas de deno.json. El estándar (ESTANDAR-AGENTES.md §1) deja los scripts de build/deploy del producto donde estaban.

<!-- FIN ÍNDICE GENERADO POR migrar-agents.mjs -->

<!-- catalogo-ecosistema:inicio -->
## Catálogo del ecosistema: reutilizar por plugin, nunca redefinir

Antes de crear **cualquier** componente, búscalo en el catálogo de TODO el ecosistema:
[references/ecosistema.md](https://github.com/Jeff-Aporta/is-webcomponents/blob/main/agents/skills/iswc-base/references/ecosistema.md). Trae el núcleo `iswc-*`, los plugins del kit (ui-kit, data-kit con los
diagramas `iswd-*`, docs-kit) y los componentes de cada app que publica `dist/cdn/plugin.json` (`av-*`, `crm-*`,
`m2-*`, `coco-*`, `cola-*`…). De cada tag da el repo, el prefijo, el SHA fijado, un resumen, la ficha `.md` y el bloque de carga.

1. **Si ya existe, se reutiliza por el sistema de plugins, con su SHA fijado**: el bloque
   `<script type="application/json" data-iswc-plugin>{usuario, repo, sha, tipo}</script>` o `iswcLoader.cargarPlugin(...)`.
   Nunca se copia su código ni se crea un equivalente con otro prefijo (no se crea un `ame-link`, porque ya existe `av-link`).
2. **Si no cubre el caso nuevo, se adapta en SU repo**: se vuelve genérico y transversal, se publica y las demás apps lo
   consumen por plugin.
3. **Crear, cambiar o borrar un componente obliga a actualizar el catálogo.** Lo hace solo el push: `avisar-vps.yml` →
   `dsh-gh-pull` en el VPS → `agents/scripts/vigilante-plugins.ts` del kit sube el pin al HEAD, actualiza el registro
   (`agents/scripts/plugins.json`) y regenera el catálogo. Una app nueva con `plugin.json` entra sola en su primer push.
   A mano, en el kit: `deno task pin-update` y luego `deno task catalogo:ecosistema` (`deno task sync:pins` también lo regenera).
4. El guardián `agents/tests/gobernanza/catalogo-ecosistema.test.ts` del kit falla si un tag publicado falta en el catálogo
   o si este trae un SHA viejo. Esta app publica su `plugin.json`: sus tags tienen que estar en el catálogo.
<!-- catalogo-ecosistema:fin -->

## Antes de tocar código

1. [`agents/specs/README.md`](agents/specs/README.md) → [`agents/specs/especificar-what.md`](agents/specs/especificar-what.md).
   Componentes del kit disponibles: [`agents/specs/iswc/kit/catalog.md`](agents/specs/iswc/kit/catalog.md) (no reinventes ninguno).
2. La spec fundación del área (`agents/specs/foundation/NN-*.md`).
3. La skill de la tarea en [`agents/specs/iswc/`](agents/specs/iswc/README.md) (componente, demo, vista, pin).

La documentación del repo está en [`docs/`](docs/README.md) y su visor estático en [`docs/index.html`](docs/index.html).

## Comandos

```bash
deno install                 # dependencias (npm: por deno.json; sin package.json)
deno task icons              # íconos usados (+ extra de dl.js) → src/assets/iconify/<set>/<n>.svg (va dentro de build)
deno task build              # icons + src/ + view/ → dist/cdn/ (SCSS, ?v=<hash>, registrador)
deno task dev                # build en vigilancia
deno task serve              # http://127.0.0.1:4300/
deno task check              # typecheck (los tipos del API son los .d.ts que publica)
deno task tipado             # detector de tipado fuerte (tipos solo en schemas.ts, sin any/as unknown/return await)
deno task formato            # detector de formato del autor (una sentencia por linea, un type por linea, type en vez de interface)
deno task controllers:pin    # pines de los modulos que sirve el API
deno task controllers:check  # pines al dia + detector de vendor de DER
deno task test:all           # build → check → pin → controllers → tipado → test:health → test:e2e (cooldown x600)
deno task pin                # inventario de pines (un SHA, sin refs mutables)
deno task pin --nuevo=<sha40|ultimo>   # subir el kit (el pin viaja en los alias @iswc/*)
deno task sync:entregable    # solo si existe el par _entregable: gate en verde → copia
```

## Reglas duras

1. Vanilla + Web Components, Deno. Cero React/MUI/JSX/Babel, cero bundler en runtime.
2. UI con el kit (`iswc-*`): no reinventar botones, campos, diálogos, tablas, toasts, iconos ni formatos.
3. Colores solo por tokens `--iswc-*`; estilos en `.scss` hermano del componente.
4. Cada componente: `.ts` + `.scss` + `.md` + `.json`, registrado UNA vez en `src/js/kit-tags.ts` y en
   `view/demo/manifest.json`.
5. Tipos con Zod en el `schemas.ts` de su carpeta (`src/js/consts/schemas.ts`); datos externos se parsean, nunca `as`.
6. Pines fijos: un SHA de 40 hex del kit en toda la app; las tools del kit (pruebas, cooldown, sync, pines) se
   consumen por CDN con ese SHA (alias `@iswc/*` de `deno.json`). Nunca `@main`.
7. NO hay carpeta `vendor` en el repo: todo lo del kit se consume por CDN con pin. Si algún dia hiciera falta una
   copia (Node no importa URLs `https`), va en UNA sola `vendor/` con un README que diga por qué.
8. Specs WHAT primero; pruebas de caja negra en `tests/` con el formato común del kit.
9. Íconos: `<iswc-icon icon="set:nombre">` con el id literal; viven en `src/assets/` (no se piden a mano a la
   API). Un id armado en ejecución va en `extra` de `src/assets/dl.js`. Detalle: `10-iconos.md` del estándar.
10. Hecho = `deno task test:all` en verde.

## Carga inicial (no romper)

- **Primer pintado:** `scripts/build/paginas.ts` pone en línea el armazón CSS (`ESQUELETO`), los `@font-face` y el preload del banner. El `body` se revela con `data-app-ready`.
- **Zod único:** `zod` es externo en el build; el import map de cada página lo apunta a `lib/zod.min.mjs` del kit con el mismo `?v=` con que lo importan sus chunks (y lo precarga con `modulepreload`). No lo empaquetes.
- **Bootstrap del kit (F4):** `scripts/build/paginas.ts` emite en cada HTML el import map con el alias `@jeff-aporta/iswc-base/`, `modulepreload` del loader y del cierre de los `iswc-*` del arranque de la vista (el `deps.json` del pin, sin `?v=`; el build lo baja del CDN), `<link>` de `is-base` y paletas, y el loader `core/loader.min.mjs`. El registrador registra los `av-*` como `{ href, type: 'module' }`.
- **Armazón en dos fases:** en `src/js/kit-tags.ts`, `shellInicial(vista)` bloquea el arranque y `SHELL_DIFERIDO` llega en reposo. Un tag nuevo del shell va en `SHELL_KIT_TAGS`; si no hace falta para pintar, también en `SHELL_DIFERIDO`. Solo `VISTAS_LIGERAS` usan `SHELL_CRITICO`.
- **Tags `iswc-*` (LIB):** desde el pin `937a06bf5914f752e29fdc7b26cc9ebb7dabf0c7` los componentes de interfaz ya no los publica el kit: viven en el LIB `iswc-ui-kit` (y `iswc-data-kit`, `iswc-docs-kit`). El `deps.json` del kit solo cubre sus 21 tags propios; el loader enruta los demás en runtime desde `plugins.json` del pin. Por eso el build NO arma lote del armazón: los tags se piden al loader y se precargan por vista.
- **Precarga:** `precargas(vista)` en `paginas.ts` recorre las importaciones de `dist/cdn` y genera `modulepreload`; es automático.
- **Fuentes propias:** `src/assets/fonts/`, con `deno task fuentes`. Nada de Google Fonts.

Medir: recursos y tiempos con `performance.getEntriesByType` en el sitio publicado, en una primera visita sin caché.

## Reportes de error

`<av-reporte>` (`src/js/components/av/av-reporte.*`) lo monta `arranque.ts` fuera de `<av-app>`. Lo que lleva cada reporte está en `src/js/core/reporte.ts`, los errores del navegador en `core/bitacora.ts`. Mapa de todo el sistema y qué tocar para cada ajuste: [atencion-reportes.md](https://github.com/Jeff-Aporta/dsh-dev-vps/blob/main/docs/atencion-reportes.md).

**Tipos del API:** los controllers de cliente los sirve el API: `GET {api}/public-controllers` publica el manifiesto, el núcleo y un módulo ESM por plugin y por las entidades del API, cada uno con su `.d.ts` (los tipos). El front importa esos módulos por su URL (los pines `@avatar/*` de `deno.json`) y NO lleva copia (vendor) de DER ni importa `@Jeff-Aporta/DER`.

- `deno task controllers:pin` actualiza los pines con el manifiesto que sirve el API (la URL ES la versión).
- `deno task controllers:check` corre el detector de vendor de DER: sale con 1 si el front vuelve a traer una copia de DER, a importarla o a redeclarar las entidades del contrato en sus `schemas.ts`. Lo corre el gate (`deno task test:all`, paso `controllers`).
- Los pines de `@avatar/*` son la versión contra la que TIPA el front; el runtime importa siempre la URL que dice el manifiesto del API. Si el API despliega una versión nueva, `deno task controllers:pin` los deja al día (el aviso sale en `deno task controllers:pin --verificar`).
- El detector se consume por CDN con el SHA pineado en `scripts/gate/detector.json` (`253f230e3e0a6a7d10f23698ed87362d2717ffbf`): ese pin sube en cascada con el de DER, y sus tipos (`*.d.ts`) son los que ve el typecheck del front.

## Layout

```
av-tmp/
├── index.html                  ← shell (<av-app>)
├── deno.json · tsconfig.json   ← `iswc.host`: dónde se publica la app
├── src/
│   ├── assets/                 ← dl.js (rutas) · iconify/<set>/<n>.svg · fonts/ · ia/ · img/ (el build los publica en dist/cdn/assets/)
│   ├── js/
│   │   ├── iswc.ts             ← pin canónico del kit
│   │   ├── kit-tags.ts         ← REGISTRO ÚNICO de tags (kit, app, vistas)
│   │   ├── boot.ts             ← tema, paleta e íconos antes del primer pintado (script plano)
│   │   ├── base/               ← componente.ts, zod.ts, props-registro.ts
│   │   ├── consts/schemas.ts  ← los tipos y los schemas de consts (Zod; los tipos salen de aquí)
│   │   ├── core/ · dominio/    ← lógica compartida sin DOM
│   │   └── components/av/    ← componentes transversales + all.ts
│   ├── styles/                 ← _tokens.scss, _mixins.scss, app.scss
│   └── utils/build.ts          ← build
├── view/<vista>/               ← index.html, README.md, demo/, components/, utils/
├── view/demo/                  ← galería de componentes (manifest.json)
├── scripts/{build,gate}/
├── tests/<area>/*.test.ts      ← pruebas (formato común del kit)
├── docs/                       ← documentación: README.md (índice), index.html (visor), 010-General/, 999-Adjuntos/
├── agents/specs/               ← FOUNDATION, W2H, especificar-what, foundation/, iswc/
├── agents/runbooks/            ← el CÓMO: encargos repetibles, paso a paso
├── agents/scripts/             ← las herramientas (--ayuda, salida JSON, códigos 0/1/2)
└── dist/cdn/                   ← artefactos del build (se versionan: es lo que se sirve; incluye dist/cdn/assets/)
```
