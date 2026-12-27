/**
 * <av-link> — enlace interno: un `<a href>` real (Ctrl+clic y clic medio abren pestaña).
 *  - Modo avatar (`vista`/`registro`): el clic lo atiende el router sin recargar, y pasar por encima precarga la vista.
 *  - Modo genérico (`estado`, un JSON): en cualquier web estática ISWC navega por `?s=` con `pushState` y avisa con `iswc:ruta`.
 *    Si ya trae un `<a>` dentro, lo usa tal cual (modo envoltura): el sitio conserva su estilo y el enlace sirve sin JavaScript.
 * Marca `aria-current` si el destino coincide con la vista actual.
 */
import { crearComponente, define, emitir, html } from '../../base/componente.js';
import type { AvLinkProps, EstadoSpa } from '../../consts/schemas.js';
import { activa, escuchar, hrefDe } from '../../core/router.js';
import { esClicSimple, estadoActual, hrefDeEstado, manejarClic, mismoEstado, navegar, validarEstado } from '../../core/spa-estado.js';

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
  const propio = host.querySelector<HTMLAnchorElement>(':scope > a');
  if (propio) return envolver(root, estado, href, propio, host);
  root.append(html`<a part="enlace" href=${href} aria-label=${host.getAttribute('aria-label') ?? ''}><slot></slot></a>`);
  const a = root.querySelector('a')!;
  if (!a.getAttribute('aria-label')) a.removeAttribute('aria-label');
  if (estado) a.addEventListener('click', (e) => void manejarClic(e, href, estado));
  vigilarActivo(estado, [a, host], host);
}

const envueltos = new WeakSet<HTMLElement>();

/** Modo envoltura: el `<a>` del sitio queda en el DOM claro; el host no ocupa caja (`display: contents`). */
function envolver(root: ShadowRoot, estado: EstadoSpa | null, href: string, a: HTMLAnchorElement, host: HTMLElement): void {
  root.append(html`<slot></slot>`);
  host.setAttribute('data-envuelve', '');
  if (!a.hasAttribute('href')) a.href = href;
  if (!estado || envueltos.has(a)) return;
  envueltos.add(a);
  a.addEventListener('click', (e) => {
    // Una figura del kit dentro del enlace previene su propio clic: aquí no cuenta como «ya atendido».
    if (!esClicSimple(e) || a.target === '_blank') return;
    e.preventDefault();
    emitir(host, 'av-antes-de-ir', estado);
    navegar(a.href, estado);
  });
  vigilarActivo(estado, [a], host);
}

/** Mantiene `data-activo` y `aria-current` al día mientras el host siga en la página. */
function vigilarActivo(estado: EstadoSpa | null, nodos: HTMLElement[], host: HTMLElement): void {
  const marcar = () => {
    const activo = mismoEstado(estado, estadoActual());
    nodos[0]!.toggleAttribute('data-activo', activo);
    for (const el of nodos) activo ? el.setAttribute('aria-current', 'page') : el.removeAttribute('aria-current');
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
