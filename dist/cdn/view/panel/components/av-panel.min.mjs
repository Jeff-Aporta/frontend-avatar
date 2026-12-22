import"../../../_chunks/chunk-K3UXDIUM.mjs";import"../../../_chunks/chunk-KMVJ6ZJA.mjs";import"../../../_chunks/chunk-HMWI72FJ.mjs";import"../../../_chunks/chunk-LXCWYGV7.mjs";import"../../../_chunks/chunk-V7V54UDM.mjs";import{b as g}from"../../../_chunks/chunk-V7BXUTNZ.mjs";import{c as t,o as w}from"../../../_chunks/chunk-ABZ75PMA.mjs";import"../../../_chunks/chunk-3OLLRFAW.mjs";import"../../../_chunks/chunk-HQFZJSNT.mjs";import{a as n,e as f}from"../../../_chunks/chunk-YFBHZZEU.mjs";import"../../../_chunks/chunk-WCXVMW6A.mjs";import{l as m}from"../../../_chunks/chunk-YB7POB4S.mjs";import"../../../_chunks/chunk-VV7G2NJR.mjs";import{e as o,g as y,j as b}from"../../../_chunks/chunk-E2LQLB23.mjs";import{g as d,j as v}from"../../../_chunks/chunk-2UHQZEBN.mjs";import{a as u}from"../../../_chunks/chunk-XOYV4I65.mjs";import"../../../_chunks/chunk-P6ESZAWI.mjs";var S=b(new URL("view/panel/components/av-panel.min.mjs",new URL("../../../",import.meta.url)).href,"av-panel",{resumen:null,error:"",version:0},(a,r,h)=>{let c=h,i=f(),P=()=>a.querySelector("#notificaciones"),l=async()=>{let e=P();if(e){e.props={cargando:!0};try{let s=u.array(v).safeParse(await t().mias());e.props={items:s.success?s.data:[],cargando:!1}}catch{e.props={items:[],cargando:!1}}}},C=async e=>{let{ids:s}=e.detail;await t().leer(s.length?{ids:s}:{}),await l()};a.append(o`
    <div class="pagina" part="pagina" onav-notificaciones-leer=${C}>
      <iswc-page-header id="cabecera">
        <av-escena slot="ilustracion" escena="panel"></av-escena>
        <iswc-button slot="acciones" variant="outlined compact" color="neutral" oniswc-click=${()=>{c.props={resumen:null,error:"",version:(r.version??0)+1}}}><iswc-icon slot="start" icon="mdi:refresh"></iswc-icon>Actualizar</iswc-button>
        <iswc-button variant="compact" slot="acciones" color="brand" oniswc-click=${()=>m("proyectos")}><iswc-icon slot="start" icon="mdi:view-column-outline"></iswc-icon>Ir a proyectos</iswc-button>
      </iswc-page-header>
      ${r.error?o`<iswc-callout color="danger"><strong slot="title">No se pudo cargar el panel</strong>${r.error}</iswc-callout>`:null}
      ${i?o`
        <av-kpis id="kpis"></av-kpis>
        <div class="rejilla" part="rejilla">
          <av-tareas-grafica id="tareas"></av-tareas-grafica>
          <av-embudo-grafica id="embudo"></av-embudo-grafica>
          <av-notificaciones id="notificaciones"></av-notificaciones>
        </div>
      `:o`<iswc-empty-state id="sin-empresa"><iswc-button variant="compact" color="brand" oniswc-click=${()=>m("organizacion")}>Ir a organización</iswc-button></iswc-empty-state>`}
    </div>
  `);let $=n.yo?.empresas.find(e=>e.iempresa===i)?.nombre??"Avatar";a.querySelector("#cabecera").props={titulo:"Panel",subtitulo:`${$} \xB7 hola, ${n.yo?.nombre??n.yo?.iusuario??""}`,icono:"mdi:view-dashboard-outline"};let p=a.querySelector("#sin-empresa");p&&(p.props=g("Pide a un gestor que te invite, o crea la tuya si tienes permiso.")),i&&(a.querySelector("#kpis").props={resumen:r.resumen},a.querySelector("#tareas").props={tareas:r.resumen?.tareas??null},a.querySelector("#embudo").props={clientes:r.resumen?.clientes??null},l(),!r.resumen&&(async()=>{try{let e=d.safeParse(await t().resumen(i));if(!e.success)throw new Error("Resumen con forma inesperada");c.props={resumen:e.data,error:""}}catch(e){c.props={error:w(e)}}})())});y("av-panel",S);
