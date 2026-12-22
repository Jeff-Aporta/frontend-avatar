import{b as i,c as n}from"./chunk-TZV4D57L.mjs";import{e as s,g as o,h as e,j as r}from"./chunk-E2LQLB23.mjs";var l=r(new URL("view/crm/components/av-embudo.min.mjs",new URL("../",import.meta.url)).href,"av-embudo",{etapas:[],activa:null},(p,t,c)=>{p.append(s`
    <div class="fila" part="fila" role="group" aria-label="Embudo por etapa">
      ${t.etapas.map(a=>s`
        <iswc-button class="etapa" variant=${t.activa===a.etapa?"soft":"outlined"} color=${i(a.etapa)} data-etapa=${a.etapa} aria-pressed=${t.activa===a.etapa?"true":"false"}
          oniswc-click=${()=>e(c,"av-crm-filtrar",{etapa:t.activa===a.etapa?null:a.etapa})}>
          <span class="contenido"><span class="label">${a.label}</span><strong class="cantidad">${a.cantidad}</strong><span class="valor">${n(a.valor)}</span></span>
        </iswc-button>
      `)}
    </div>
  `)});o("av-embudo",l);
