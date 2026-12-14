import{e,f as o,g as n,j as l}from"./chunk-KJ2BQYUW.mjs";var r={barras:"iswc-bar-chart",dona:"iswc-doughnut-chart"};function f(t){let a=t.leyenda?{"legend-position":"bottom"}:{"without-legend":!0};return o(r[t.tipo],{class:"grafica",part:"grafica",role:"img","aria-label":t.etiqueta||t.titulo,...a})}var d=l(new URL("js/components/av/av-grafica.min.mjs",new URL("../",import.meta.url)).href,"av-grafica",{tipo:"barras",titulo:"",icono:"mdi:chart-bar",detalle:"",etiqueta:"",leyenda:!0,config:null,cargando:!1,vacio:{icono:"mdi:chart-bar",titulo:"Sin datos",texto:""}},(t,a)=>{let i=a.config?f(a):null;t.append(e`
      <iswc-card variant="outlined" class="tarjeta" part="tarjeta">
        <strong slot="header" class="titulo"><iswc-icon icon=${a.icono}></iswc-icon> ${a.titulo}${a.detalle?e`<span class="detalle">${a.detalle}</span>`:null}</strong>
        <slot name="acciones" slot="header-actions"></slot>
        ${i??(a.cargando?e`<iswc-empty-state class="vacio" estado="cargando"></iswc-empty-state>`:e`<iswc-empty-state class="vacio" icono=${a.vacio.icono} titulo=${a.vacio.titulo} texto=${a.vacio.texto}></iswc-empty-state>`)}
      </iswc-card>
    `),i&&(i.config=a.config)},(t,a,i)=>{let c=t.querySelector(".grafica"),s=a.tipo===i.tipo&&a.titulo===i.titulo&&a.detalle===i.detalle&&a.leyenda===i.leyenda;return!c||!a.config||!s?!1:(c.config=a.config,!0)});n("av-grafica",d);
