import{e as a,g as n,j as t}from"./chunk-KJ2BQYUW.mjs";var i=t(new URL("view/asistente/components/av-avo-mensaje.min.mjs",new URL("../",import.meta.url)).href,"av-avo-mensaje",{turno:null,nombre:""},(r,o)=>{let e=o.turno;if(!e)return;let s=e.quien==="avo";r.append(a`
    <article class="turno" part="turno" data-quien=${e.quien}>
      ${s?a`<span class="avo" part="avatar" title="AVO"><iswc-icon icon="mdi:robot-outline"></iswc-icon></span>`:a`<iswc-person class="persona" compacto usuario=${o.nombre||"yo"} nombre=${o.nombre}></iswc-person>`}
      <div class="burbuja" part="burbuja">
        ${s?a`<strong class="quien">AVO</strong>`:null}
        <p class="texto">${e.texto}</p>
        ${e.creado?a`<iswc-relative-time class="cuando" date=${e.creado} format="short"></iswc-relative-time>`:null}
      </div>
    </article>
  `)});n("av-avo-mensaje",i);
