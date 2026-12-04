# Vista `chat-demo` — Chat en vivo (demo)

Shell: `<av-chat-demo>`. Ruta: `#/chat-demo`. Página aislada: `/view/chat-demo/`. Demo: `/view/chat-demo/demo/`. Spec: [`agents/specs/foundation/42-chat.md`](../../agents/specs/foundation/42-chat.md).

## Alcance

- Dentro: el chat completo (`<av-chat>`) sobre el backend de memoria (`backend-demo`), con la barra «Hablar como» (personas de muestra), «Otra pestaña», «Simular aviso» y «Reiniciar». Con sesión, el interruptor «API real» conecta el mismo chat a `backend-avatar`.
- Fuera: la conversación real de los canales y los chats de la empresa (vista `canales`); el centro de notificaciones.

## Contrato

- La conversación vive en la sala pública `/rt/demo`: sobrevive a recargar y se ve entre pestañas, perfiles y navegadores. Sala pública: no se escribe nada privado.
- El shell elige la persona (`?como=` o la primera libre) y reparte `props` (`como`, `id`) al chat; el chat es el que pinta y el shell solo cambia de backend.
- Dominio sin DOM en `utils/demo.ts` (persona pedida, primera libre, URL para otra pestaña).

## Qué no hacer

- Escribir en la sala `/rt/demo` datos privados; HTML suelto fuera de un componente; colores fuera de los tokens `--iswc-*`.
