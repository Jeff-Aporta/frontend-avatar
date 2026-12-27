// spa-estado.test.ts — la navegación `?s=` de av-link (modo genérico) y av-spa-redirect, sin navegador.
//
//   W-SPA-01  el href es `?s=<estado>` contra la base y el estado vuelve igual al leerlo
//   W-SPA-02  el clic normal navega por pushState y avisa con iswc:ruta; Ctrl, Meta, Shift y el clic medio quedan nativos
//   W-SPA-03  un estado inválido es null (el enlace va a la raíz) y el orden de claves no cambia la coincidencia
//   W-SPA-04  la redirección conserva los utm_* y descarta el resto de la búsqueda
//   W-SPA-06  a los rastreadores (WhatsApp, Facebook, Google) no se les redirige; a los navegadores sí
//   W-SPA-05  el plugin publicado lista av-link y av-spa-redirect
import { definirPruebas } from "@iswc/pruebas";
import { codificarEstado, esRastreador, hrefDeEstado, manejarClic, mismoEstado, urlRedireccion, validarEstado } from "../../src/js/core/spa-estado.js";

const clic = (extra: Record<string, unknown> = {}) => {
  let prevenido = false;
  return { e: { button: 0, ctrlKey: false, metaKey: false, shiftKey: false, altKey: false, defaultPrevented: false, preventDefault: () => (prevenido = true), ...extra }, prevenido: () => prevenido };
};

export default definirPruebas([
  {
    nombre: "spa W-SPA-01 el href lleva ?s= y es reversible",
    categoria: "what",
    correr({ expect }) {
      const estado = { v: "catalogo", cat: "refrigeracion" };
      const href = hrefDeEstado(estado, "https://ejemplo.dev/tienda/pagina.html?x=1#h");
      const u = new URL(href);
      expect("resuelve contra la base y limpia búsqueda previa", u.pathname === "/tienda/pagina.html" && u.searchParams.get("x") === null && u.hash === "");
      expect("s es el estado codificado", u.searchParams.get("s") === codificarEstado(estado), href);
      expect("sin estado va a la raíz", !new URL(hrefDeEstado(null, "https://ejemplo.dev/a/")).searchParams.has("s"));
    },
  },
  {
    nombre: "spa W-SPA-02 clic normal navega sin recargar; con modificadores es nativo",
    categoria: "what",
    correr({ expect }) {
      const llamadas: string[] = [];
      const eventos: Event[] = [];
      const entorno = { history: { pushState: (_d: unknown, _t: string, u: string) => llamadas.push(u) }, dispatch: (ev: Event) => eventos.push(ev) };
      const estado = { v: "x" };
      const normal = clic();
      expect("atiende el clic normal", manejarClic(normal.e, "https://e.dev/?s=a", estado, entorno) === true);
      expect("evita la recarga", normal.prevenido());
      expect("cambia la URL", llamadas[0] === "https://e.dev/?s=a");
      const ev = eventos[0] as CustomEvent;
      expect("emite iswc:ruta con el estado", ev?.type === "iswc:ruta" && JSON.stringify(ev.detail) === JSON.stringify(estado));
      for (const extra of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { button: 1 }]) {
        const c = clic(extra);
        expect(`nativo con ${JSON.stringify(extra)}`, manejarClic(c.e, "https://e.dev/?s=a", estado, entorno) === false && !c.prevenido());
      }
      expect("los modificadores no navegaron", llamadas.length === 1 && eventos.length === 1);
    },
  },
  {
    nombre: "spa W-SPA-03 estado inválido es null y mismoEstado ignora el orden",
    categoria: "what",
    correr({ expect }) {
      expect("JSON roto", validarEstado("{no") === null);
      expect("array no es estado", validarEstado("[1]") === null && validarEstado(null) === null);
      expect("JSON válido", JSON.stringify(validarEstado('{"a":1}')) === '{"a":1}');
      expect("mismo estado, otro orden", mismoEstado({ a: 1, b: { c: 2, d: 3 } }, { b: { d: 3, c: 2 }, a: 1 }));
      expect("distinto estado", !mismoEstado({ a: 1 }, { a: 2 }) && !mismoEstado(null, null));
    },
  },
  {
    nombre: "spa W-SPA-04 la redirección conserva los utm_*",
    categoria: "what",
    correr({ expect }) {
      const u = new URL(urlRedireccion("https://e.dev/tienda/", { v: "p", id: "7" }, "?utm_source=wa&utm_campaign=x&otro=1"));
      expect("raíz y s", u.pathname === "/tienda/" && u.searchParams.get("s") === codificarEstado({ v: "p", id: "7" }));
      expect("utm conservados", u.searchParams.get("utm_source") === "wa" && u.searchParams.get("utm_campaign") === "x");
      expect("lo demás se descarta", !u.searchParams.has("otro"));
    },
  },
  {
    nombre: "spa W-SPA-06 los rastreadores leen la página y las personas van a la SPA",
    categoria: "what",
    correr({ expect }) {
      for (const ua of ["WhatsApp/2.23.20.0", "facebookexternalhit/1.1", "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", "TelegramBot (like TwitterBot)"]) expect(ua, esRastreador(ua));
      for (const ua of ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 [FBAN/FBIOS;FBAV/500.0]"]) expect(ua, !esRastreador(ua));
    },
  },
  {
    nombre: "spa W-SPA-05 el plugin publicado lista av-link y av-spa-redirect",
    categoria: "what",
    async correr({ expect }) {
      const txt = await Deno.readTextFile(new URL("../../dist/cdn/plugin.json", import.meta.url));
      for (const tag of ["av-link", "av-spa-redirect"]) expect(`plugin.json trae ${tag}`, txt.includes(`"${tag}"`));
    },
  },
]);
