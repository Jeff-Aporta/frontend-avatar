/**
 * <av-link> — enlace interno: un `<a href>` real (Ctrl+clic y clic medio abren pestaña).
 *  - Modo avatar (`vista`/`registro`): el clic lo atiende el router sin recargar, y pasar por encima precarga la vista.
 *  - Modo genérico (`estado`, un JSON): en cualquier web estática ISWC navega por `?s=` con `pushState` y avisa con `iswc:ruta`.
 * Marca `aria-current` si el destino coincide con la vista actual.
 */
import { crearComponente, define, html } from '../../base/componente.js';
import type { AvLinkProps } from '../../consts/schemas.js';
import { activa, escuchar, hrefDe } from '../../core/router.js';
import { estadoActual, hrefDeEstado, manejarClic, mismoEstado, validarEstado } from '../../core/spa-estado.js';

const AvLink = crearComponente<AvLinkProps>(import.meta.url, 'av-link', { vista: '', registro: null, estado: null }, (root, props, host) => {
  const vista = props.vista || (host.getAttribute('vista') ?? '');
  const crudo = props.estado ?? host.getAttribute('estado');
  if (!vista && crudo !== null) return pintarGenerico(root, crudo, host);
  const registro = props.registro ?? host.getAttribute('registro');
  const destino = vista || 'inicio';
  root.append(html`<a part="enlace" href=${hrefDe(destino, registro)} aria-label=${host.getAttribute('aria-label') ?? ''}><slot></slot></a>`);
  const a = root.querySelector('a')!;
  if (!a.getAttribute('aria-label')) a.removeAttribute('aria-label');
  const marcar = () => a.toggleAttribute('data-activo', activa(destino, registro ?? undefined));
  const fin = escuchar(() => (host.isConnected ? marcar() : fin()));
  marcar();
});

function pintarGenerico(root: ShadowRoot, crudo: unknown, host: HTMLElement): void {
  const estado = validarEstado(crudo);
  if (!estado) console.warn('av-link: `estado` no es un JSON de objeto válido; el enlace va a la raíz.', crudo);
  const href = hrefDeEstado(estado);
  root.append(html`<a part="enlace" href=${href} aria-label=${host.getAttribute('aria-label') ?? ''}><slot></slot></a>`);
  const a = root.querySelector('a')!;
  if (!a.getAttribute('aria-label')) a.removeAttribute('aria-label');
  if (estado) a.addEventListener('click', (e) => void manejarClic(e, href, estado));
  const marcar = () => {
    const activo = mismoEstado(estado, estadoActual());
    a.toggleAttribute('data-activo', activo);
    for (const el of [a, host]) activo ? el.setAttribute('aria-current', 'page') : el.removeAttribute('aria-current');
  };
  const oyente = () => (host.isConnected ? marcar() : baja());
  const baja = () => {
    globalThis.removeEventListener('popstate', oyente);
    globalThis.removeEventListener('iswc:ruta', oyente);
  };
  globalThis.addEventListener('popstate', oyente);
  globalThis.addEventListener('iswc:ruta', oyente);
  marcar();
}

define('av-link', AvLink);
