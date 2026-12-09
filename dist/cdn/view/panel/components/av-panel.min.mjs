import"../../../_chunks/chunk-3X7AW3FG.mjs";import"../../../_chunks/chunk-JVG24D25.mjs";import"../../../_chunks/chunk-OCQTOKVY.mjs";import"../../../_chunks/chunk-3I4T3PRO.mjs";import"../../../_chunks/chunk-JTHSPWFL.mjs";import{b as g}from"../../../_chunks/chunk-MZCXCTZR.mjs";import{c as t,o as w}from"../../../_chunks/chunk-4T36D7SO.mjs";import"../../../_chunks/chunk-3OLLRFAW.mjs";import"../../../_chunks/chunk-2HRYE656.mjs";import{a as n,e as f}from"../../../_chunks/chunk-YFBHZZEU.mjs";import"../../../_chunks/chunk-H2RH6X2H.mjs";import{l as m}from"../../../_chunks/chunk-HYIZGBUU.mjs";import"../../../_chunks/chunk-VV7G2NJR.mjs";import{ra as o,ta as y,wa as b}from"../../../_chunks/chunk-ANDF3KUL.mjs";import{c as d,g as v}from"../../../_chunks/chunk-AHL22RCV.mjs";import"../../../_chunks/chunk-HG76R7NJ.mjs";import{a as u}from"../../../_chunks/chunk-FWBWSRYW.mjs";import"../../../_chunks/chunk-H4VHUAYV.mjs";var S=b(new URL("view/panel/components/av-panel.min.mjs",new URL("../../../",import.meta.url)).href,"av-panel",{resumen:null,error:"",version:0},(a,s,h)=>{let c=h,i=f(),P=()=>a.querySelector("#notificaciones"),l=async()=>{let e=P();if(e){e.props={cargando:!0};try{let r=u.array(v).safeParse(await t().mias());e.props={items:r.success?r.data:[],cargando:!1}}catch{e.props={items:[],cargando:!1}}}},C=async e=>{let{ids:r}=e.detail;await t().leer(r.length?{ids:r}:{}),await l()};a.append(o`
    <div class="pagina" part="pagina" onav-notificaciones-leer=${C}>
      <iswc-page-header id="cabecera">
        <av-escena slot="ilustracion" escena="panel"></av-escena>
        <iswc-button slot="acciones" variant="outlined compact" color="neutral" oniswc-click=${()=>{c.props={resumen:null,error:"",version:(s.version??0)+1}}}><iswc-icon slot="start" icon="mdi:refresh"></iswc-icon>Actualizar</iswc-button>
        <iswc-button variant="compact" slot="acciones" color="brand" oniswc-click=${()=>m("proyectos")}><iswc-icon slot="start" icon="mdi:view-column-outline"></iswc-icon>Ir a proyectos</iswc-button>
      </iswc-page-header>
      ${s.error?o`<iswc-callout color="danger"><strong slot="title">No se pudo cargar el panel</strong>${s.error}</iswc-callout>`:null}
      ${i?o`
        <av-kpis id="kpis"></av-kpis>
        <div class="rejilla" part="rejilla">
          <av-tareas-grafica id="tareas"></av-tareas-grafica>
          <av-embudo-grafica id="embudo"></av-embudo-grafica>
          <av-notificaciones id="notificaciones"></av-notificaciones>
        </div>
      `:o`<iswc-empty-state id="sin-empresa"><iswc-button variant="compact" color="brand" oniswc-click=${()=>m("organizacion")}>Ir a organización</iswc-button></iswc-empty-state>`}
    </div>
  `);let $=n.yo?.empresas.find(e=>e.iempresa===i)?.nombre??"Avatar";a.querySelector("#cabecera").props={titulo:"Panel",subtitulo:`${$} \xB7 hola, ${n.yo?.nombre??n.yo?.iusuario??""}`,icono:"mdi:view-dashboard-outline"};let p=a.querySelector("#sin-empresa");p&&(p.props=g("Pide a un gestor que te invite, o crea la tuya si tienes permiso.")),i&&(a.querySelector("#kpis").props={resumen:s.resumen},a.querySelector("#tareas").props={tareas:s.resumen?.tareas??null},a.querySelector("#embudo").props={clientes:s.resumen?.clientes??null},l(),!s.resumen&&(async()=>{try{let e=d.safeParse(await t().resumen(i));if(!e.success)throw new Error("Resumen con forma inesperada");c.props={resumen:e.data,error:""}}catch(e){c.props={error:w(e)}}})())});y("av-panel",S);
