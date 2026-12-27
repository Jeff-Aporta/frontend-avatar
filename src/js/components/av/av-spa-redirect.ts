/**
 * <av-spa-redirect> — redirección de una página estática (con metadatos para redes sociales) a la SPA raíz, con su `?s=`.
 * Hace `location.replace(<raíz>/?s=<estado>)` y conserva los `utm_*` de la URL de entrada. Con `sin-redirigir` solo muestra el destino.
 * A los rastreadores (WhatsApp, Facebook, Google…) no los mueve: leen la ficha y los metadatos de la propia página.
 */
import { crearComponente, define, html } from '../../base/componente.js';
import type { AvSpaRedirectProps } from '../../consts/schemas.js';
import { esRastreador, urlRedireccion, validarEstado } from '../../core/spa-estado.js';

const AvSpaRedirect = crearComponente<AvSpaRedirectProps>(import.meta.url, 'av-spa-redirect', { estado: null, raiz: '', sinRedirigir: false }, (root, props, host) => {
  const estado = validarEstado(props.estado ?? host.getAttribute('estado'));
  if (!estado) {
    console.warn('av-spa-redirect: `estado` no es un JSON de objeto válido; no se redirige.');
    return;
  }
  const raiz = props.raiz || host.getAttribute('raiz') || new URL('../', location.href).href;
  const destino = urlRedireccion(new URL(raiz, location.href).href, estado, location.search);
  const sin = props.sinRedirigir || host.hasAttribute('sin-redirigir');
  root.append(html`<a part="enlace" href=${destino}><slot>${sin ? destino : ''}</slot></a>`);
  host.setAttribute('data-destino', destino);
  if (!sin && !esRastreador(navigator.userAgent)) location.replace(destino);
});

define('av-spa-redirect', AvSpaRedirect);
