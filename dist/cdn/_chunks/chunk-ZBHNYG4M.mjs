import{a as w}from"./chunk-JE23IH4M.mjs";import{e as t,g as b,h as c,j as p}from"./chunk-KJ2BQYUW.mjs";import{L as m,O as d}from"./chunk-QJXG74EX.mjs";function f(i){let e={};for(let r of i.querySelectorAll("[name]")){let o=r.getAttribute("name");o&&(e[o]=r.value==null?"":String(r.value))}return e}var l=i=>i&&i.trim()?i.trim():null;function v(i){if(!i||!i.trim())return null;let e=Number(i);return Number.isFinite(e)?e:null}var g=p(new URL("view/crm/components/av-cliente-form.min.mjs",new URL("../",import.meta.url)).href,"av-cliente-form",{abierto:!1,cliente:null,miembros:[],puedeEscribir:!1,ocupado:!1,error:""},(i,e,r)=>{let o=e.cliente,a=!e.puedeEscribir,s=()=>c(r,"av-cliente-form-cerrar",{}),$=()=>{let n=f(i),u=d.safeParse({icliente:o?.icliente??null,nombre:(n.nombre??"").trim(),organizacion:l(n.organizacion),email:l(n.email),telefono:l(n.telefono),etapa:n.etapa||"contacto",valor:v(n.valor)??0,responsable:l(n.responsable),notas:l(n.notas)});if(!u.success){c(r,"av-cliente-form-error",{mensaje:"Revisa el nombre, el correo y el valor"});return}c(r,"av-cliente-guardar",{datos:u.data})};i.append(t`
      <iswc-dialog id="dialogo" label=${o?o.nombre:"Nuevo cliente"} backdrop-variant="basic" ?open=${e.abierto} oniswc-hide=${s}>
        <div class="campos" part="campos">
          <div class="fila">
            <iswc-input name="nombre" label="Nombre" required ?readonly=${a} value=${o?.nombre??""}></iswc-input>
            <iswc-input name="organizacion" label="Organización" ?readonly=${a} value=${o?.organizacion??""}></iswc-input>
          </div>
          <div class="fila">
            <iswc-input name="email" type="email" label="Correo" ?readonly=${a} value=${o?.email??""}></iswc-input>
            <iswc-input name="telefono" type="tel" label="Teléfono" ?readonly=${a} value=${o?.telefono??""}></iswc-input>
          </div>
          <div class="fila">
            <iswc-select name="etapa" label="Etapa" ?disabled=${a} value=${o?.etapa??"contacto"}>${m.map(n=>t`<iswc-option value=${n}>${w[n]}</iswc-option>`)}</iswc-select>
            <iswc-input name="valor" type="number" min="0" step="1000" label="Valor" prefix="$" ?readonly=${a} value=${String(o?.valor??0)}></iswc-input>
          </div>
          <iswc-select name="responsable" label="Responsable" clearable ?disabled=${a} value=${o?.responsable??""}>
            <iswc-option value="">Sin responsable</iswc-option>
            ${e.miembros.map(n=>t`<iswc-option value=${n.iusuario}>${n.usuario?.nombre||n.iusuario}</iswc-option>`)}
          </iswc-select>
          <iswc-textarea name="notas" label="Notas" rows="3" ?readonly=${a} value=${o?.notas??""}></iswc-textarea>
          ${e.error?t`<iswc-callout color="danger">${e.error}</iswc-callout>`:null}
          ${a?t`<iswc-callout color="brand">Solo un gestor puede modificar clientes.</iswc-callout>`:null}
        </div>
        ${o&&!a?t`<iswc-button slot="footer" id="eliminar" variant="outlined compact" color="danger"><iswc-icon slot="start" icon="mdi:delete-outline"></iswc-icon>Eliminar</iswc-button><iswc-popconfirm slot="footer" for="eliminar" message="¿Eliminar este cliente?" oniswc-popconfirm-confirm=${()=>c(r,"av-cliente-eliminar",{icliente:o.icliente})}><iswc-button variant="compact" slot="confirm" color="danger">Sí, eliminar</iswc-button><iswc-button slot="cancel" variant="outlined compact" color="neutral">No</iswc-button></iswc-popconfirm>`:null}
        <iswc-button slot="footer" variant="outlined compact" color="neutral" oniswc-click=${s}>${a?"Cerrar":"Cancelar"}</iswc-button>
        ${a?null:t`<iswc-button variant="compact" slot="footer" color="brand" id="guardar" ?loading=${e.ocupado} oniswc-click=${$}>${o?"Guardar":"Crear"}</iswc-button>`}
      </iswc-dialog>
    `)},(i,e,r)=>{if(e.cliente!==r.cliente||e.miembros!==r.miembros||e.error!==r.error||e.puedeEscribir!==r.puedeEscribir)return!1;let o=i.querySelector("#dialogo");return o?(o.open=e.abierto,i.querySelector("#guardar")?.toggleAttribute("loading",e.ocupado),!0):!1});b("av-cliente-form",g);
