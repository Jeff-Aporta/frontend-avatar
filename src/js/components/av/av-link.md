---
name: av-link
description: Enlace interno sin recarga: href real y estado activo. En avatar va a una vista; en cualquier web estática ISWC navega por `?s=`.
---

# `<av-link>`

Enlace interno sin recarga: href real, precarga al pasar por encima (modo avatar) y estado activo. Tiene dos modos.

- **Modo avatar** (`vista` y `registro`): el router de avatar atiende el clic. Sin cambios.
- **Modo genérico** (`estado`): para cualquier web estática ISWC. El `href` es `?s=<estado codificado>` resuelto contra `document.baseURI`, con los helpers `codificarEstado` y `leerEstado` del kit por CDN. El clic normal hace `history.pushState` y despacha `iswc:ruta` (con el estado en `detail`) en `window`. Ctrl, Meta, Shift, Alt o el clic medio dejan el comportamiento nativo (abrir en pestaña nueva). Marca `aria-current="page"` si el estado coincide con el de la URL y lo recalcula con `popstate` y `iswc:ruta`. Un `estado` inválido avisa en la consola y deja el `href` en la raíz.

- **Modo envoltura** (`estado` y un `<a>` hijo): usa ese `<a>` en vez de crear uno. El host no ocupa caja, el sitio conserva sus clases y el enlace funciona sin JavaScript. Si el `<a>` ya trae `href`, se respeta.

Consumo en una web externa, por plugin:

```html
<script type="application/json" data-iswc-plugin>
  { "usuario": "Jeff-Aporta", "repo": "frontend-avatar", "sha": "<sha40>", "tipo": "componentes" }
</script>
<av-link estado='{"v":"producto","id":"123"}'>Ver producto</av-link>
```

## Anatomía

```
<av-link>
  #shadow-root
    <a part="enlace" href><slot></a>
```

## Atributos observados

<!-- exclude: Atributos observados -->

## Props

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `vista` | `string` | `''` | Vista de la tabla de rutas (modo avatar; también por atributo). |
| `registro` | `string \| null` | `null` | Parte o registro (modo avatar). |
| `estado` | `string \| object \| null` | `null` | Modo genérico: el estado `?s=` como JSON o como objeto (también por atributo). |

## Eventos

`av-antes-de-ir` en el host, justo antes de navegar (modo envoltura; burbujea): sirve para guardar el scroll.

`iswc:ruta` en `window` (solo en modo genérico, tras el `pushState`), con `detail` igual al estado.

## Slots

<!-- exclude: Slots -->

## Ejemplos

```html
<av-link vista="acceso">Entrar</av-link>
<av-link estado='{"v":"catalogo","cat":"refrigeracion"}'>Refrigeración</av-link>
<av-link estado='{"v":"inicio"}'><a class="marca" href="./">Inicio</a></av-link>
```
