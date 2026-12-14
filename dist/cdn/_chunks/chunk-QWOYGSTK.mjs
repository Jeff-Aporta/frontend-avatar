import{p as u,q as v}from"./chunk-6MWMI3RB.mjs";import{g as i}from"./chunk-EYJKOFS6.mjs";import{e as t,g as l,h as d,j as m}from"./chunk-KJ2BQYUW.mjs";function p(e,a){let n=e.querySelector(".resultado"),s=a.resultado;n.toggleAttribute("data-ocupado",a.ocupado),n.replaceChildren(t`
    ${a.error?t`<span class="error">${a.error}</span>`:s?t`<span class="cifra" part="cifra">${i(s.resultado,s.a)}</span><span class="tasa">1 ${s.de} = ${i(s.tasa,s.a)} · ${i(s.monto,s.de)}</span>`:t`<span class="tasa">Escribe un monto para convertir</span>`}
  `)}var f=m(new URL("view/finanzas/components/av-conversor.min.mjs",new URL("../",import.meta.url)).href,"av-conversor",{tasas:[],monto:1e3,de:"USD",a:"COP",resultado:null,ocupado:!1,error:""},(e,a,n)=>{let s=u(a.tasas),c=()=>({monto:Number(e.querySelector("#monto").value||0),de:e.querySelector("#de").value||a.de,a:e.querySelector("#a").value||a.a}),r=()=>d(n,"av-conversor-convertir",c()),w=()=>{let o=c();e.querySelector("#de").value=o.a,e.querySelector("#a").value=o.de,r()};e.append(t`
      <iswc-card variant="outlined" class="tarjeta" part="tarjeta">
        <strong slot="header" class="titulo"><iswc-icon icon="mdi:swap-horizontal-circle-outline"></iswc-icon> Conversor de monedas</strong>
        <div class="fila" part="fila">
          <iswc-input id="monto" class="monto" type="number" min="0" step="any" label="Monto" value=${String(a.monto)} oniswc-input=${r}></iswc-input>
          <iswc-select id="de" class="moneda" label="De" value=${a.de} oniswc-change=${r}>${s.map(o=>t`<iswc-option value=${o}>${o}</iswc-option>`)}</iswc-select>
          <iswc-button class="invertir" variant="soft compact" color="brand" aria-label="Intercambiar monedas" title="Intercambiar" oniswc-click=${w}><iswc-icon icon="mdi:swap-horizontal"></iswc-icon></iswc-button>
          <iswc-select id="a" class="moneda" label="A" value=${a.a} oniswc-change=${r}>${s.map(o=>t`<iswc-option value=${o}>${o}</iswc-option>`)}</iswc-select>
        </div>
        <div class="resultado" part="resultado" aria-live="polite"></div>
        <div class="tasas" part="tasas">
          ${v(a.tasas).map(o=>t`<span class="equivalencia"><iswc-tag color="neutral" variant="outlined" pill>${o.moneda}</iswc-tag><span>${o.texto}</span></span>`)}
        </div>
      </iswc-card>
    `),p(e,a)},(e,a,n)=>a.tasas!==n.tasas&&JSON.stringify(a.tasas)!==JSON.stringify(n.tasas)||!e.querySelector(".resultado")?!1:(p(e,a),!0));l("av-conversor",f);
