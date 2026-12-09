import{a as w,b as f,c as h,d as b,e as v,i as $,j as g,k as y,l as o,m as C}from"./chunk-EBQMR7KP.mjs";import{c as p,d as n,e as s}from"./chunk-YFBHZZEU.mjs";import{ra as c,ta as m,wa as u}from"./chunk-ANDF3KUL.mjs";var S=!1;function r(){S||(S=!0,p("empresa",r));let a=v(),e=s();if(!n()||!e){a?.startsWith("empresa-")&&h();return}a!==`empresa-${e}`&&import("./backend-avatar-KUKCSQNG.mjs").then(({crearBackendAvatar:i})=>{n()&&s()===e&&b(`empresa-${e}`,"canales",()=>i({iempresa:e}))})}var k=a=>c`
  <li class="entrada" data-id=${a.id} data-leida=${a.leida?"1":"0"} data-tipo=${a.tipo}>
    <button class="abrir" type="button" onclick=${()=>y(a)}>
      <iswc-icon class="icono" icon=${w[a.tipo].icono} aria-hidden="true"></iswc-icon>
      <span class="texto">
        <strong class="titulo">${a.titulo}</strong>
        <span class="cuerpo">${a.cuerpo}</span>
        <iswc-relative-time class="cuando" date=${a.ts} format="short"></iswc-relative-time>
      </span>
      ${a.cuenta>1?c`<iswc-badge color="brand" pill>${a.cuenta}</iswc-badge>`:null}
    </button>
    ${a.leida?null:c`<iswc-button class="leer" variant="plain compact" color="neutral" title="Marcar leída" oniswc-click=${()=>{$(a)}}><iswc-icon icon="mdi:check" aria-hidden="true"></iswc-icon></iswc-button>`}
  </li>`;function E(a,e){let i=a.host;i.hidden=!e.activo,a.querySelector(".campana").setAttribute("aria-label",e.total?`Notificaciones, ${e.total} sin leer`:"Notificaciones");let t=a.querySelector(".cifra");t.hidden=e.total===0,t.textContent=e.total>99?"99+":String(e.total),a.querySelector(".conexion").hidden=e.conexion==="conectado",a.querySelector(".lista").replaceChildren(...e.entradas.slice(0,80).map(k)),a.querySelector(".vacio").hidden=e.entradas.length>0,a.querySelector(".todas").toggleAttribute("disabled",e.total===0),a.querySelector(".sonido").checked=e.preferencias.sonido,a.querySelector(".navegador").checked=e.preferencias.navegador}var j=u(new URL("js/components/av/av-campana.min.mjs",new URL("../",import.meta.url)).href,"av-campana",{},(a,e,i)=>{a.append(c`
      <iswc-button class="campana" variant="plain compact" color="neutral" title="Notificaciones" oniswc-click=${()=>{a.querySelector(".cajon").open=!0}}>
        <iswc-icon icon="mdi:bell-outline" aria-hidden="true"></iswc-icon>
        <span class="cifra" hidden></span>
      </iswc-button>
      <iswc-drawer class="cajon" label="Notificaciones" placement="end">
        <div class="panel" part="panel">
          <div class="acciones">
            <iswc-button class="todas" variant="soft compact" color="brand" oniswc-click=${()=>{g()}}><iswc-icon slot="start" icon="mdi:check-all"></iswc-icon>Marcar todas</iswc-button>
            <span class="conexion" hidden><iswc-spinner></iswc-spinner>Reconectando…</span>
          </div>
          <ul class="lista"></ul>
          <iswc-empty-state class="vacio" icono="mdi:bell-check-outline" titulo="Al día" texto="No tienes notificaciones."></iswc-empty-state>
          <div class="ajustes">
            <iswc-switch class="sonido" oniswc-change=${t=>o({sonido:t.detail.checked})}>Sonido</iswc-switch>
            <iswc-switch class="navegador" oniswc-change=${async t=>{let d=t.currentTarget;if(!t.detail.checked)return o({navegador:!1});await C()!=="granted"&&(d.checked=!1)}}>Avisos del navegador</iswc-switch>
          </div>
        </div>
      </iswc-drawer>
    `);let l=f(t=>{if(!i.isConnected)return l();E(a,t)});r()});m("av-campana",j);
