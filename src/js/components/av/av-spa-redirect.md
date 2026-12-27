---
name: av-spa-redirect
description: Redirige una página estática (con metadatos para redes sociales) a la SPA raíz con su `?s=`, conservando los `utm_*`.
---

# `<av-spa-redirect>`

Para las páginas estáticas de una web ISWC (por ejemplo `p/<id>.html`) que existen para que los rastreadores de redes sociales lean sus metadatos. El componente hace `location.replace(<raíz>?s=<estado codificado>)` con los helpers del kit por CDN y conserva los `utm_*` de la URL de entrada. La raíz por defecto es `new URL('../', location.href)`. Con `sin-redirigir` no navega y solo muestra el destino calculado.

```html
<av-spa-redirect estado='{"v":"producto","id":"123"}'></av-spa-redirect>
```

A los rastreadores y a las vistas previas de enlaces (WhatsApp, Facebook, Google…) no los redirige: leen los metadatos y el contenido de la propia página.

## Anatomía

```
<av-spa-redirect data-destino>
  #shadow-root
    <a part="enlace" href><slot></a>
```

## Atributos observados

<!-- exclude: Atributos observados -->

## Props

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `estado` | `string \| object \| null` | `null` | Estado `?s=` de destino, como JSON o como objeto (también por atributo). |
| `raiz` | `string` | `''` | URL de la SPA raíz; vacía, se resuelve con `../` desde la página actual (también por atributo). |
| `sinRedirigir` | `boolean` | `false` | Solo muestra el destino, sin navegar (atributo `sin-redirigir`). |

## Eventos

<!-- exclude: Eventos -->

## Slots

Contenido del enlace de respaldo; vacío, muestra el destino con `sin-redirigir`.

## Ejemplos

```html
<av-spa-redirect estado='{"v":"inicio"}' sin-redirigir></av-spa-redirect>
```
