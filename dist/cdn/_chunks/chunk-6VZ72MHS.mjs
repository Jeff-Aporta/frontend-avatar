import{a as p,b as l}from"./chunk-C3A57DEW.mjs";import{e as i,g as u,h as n,j as v}from"./chunk-E2LQLB23.mjs";import{na as m}from"./chunk-2UHQZEBN.mjs";var w=v(new URL("view/inventario/components/av-proveedor-form.min.mjs",new URL("../",import.meta.url)).href,"av-proveedor-form",{abierto:!1,proveedor:null,productos:0,puedeEscribir:!1,ocupado:!1,error:""},(t,o,r)=>{let e=o.proveedor,a=!o.puedeEscribir,s=()=>n(r,"av-proveedor-form-cerrar",{}),f=()=>{let c=p(t),d=m.safeParse({iproveedor:e?.iproveedor??null,nombre:c.nombre??"",contacto:l(c.contacto),email:l(c.email),telefono:l(c.telefono)});if(!d.success){n(r,"av-proveedor-form-error",{mensaje:"Revisa el nombre y el correo"});return}n(r,"av-proveedor-guardar",{datos:d.data})};t.append(i`
      <iswc-dialog id="dialogo" label=${e?e.nombre:"Nuevo proveedor"} backdrop-variant="basic" ?open=${o.abierto} oniswc-hide=${s}>
        <div class="campos" part="campos">
          <iswc-input name="nombre" label="Nombre" required maxlength="160" ?readonly=${a} value=${e?.nombre??""}></iswc-input>
          <iswc-input name="contacto" label="Persona de contacto" maxlength="120" ?readonly=${a} value=${e?.contacto??""}></iswc-input>
          <div class="fila">
            <iswc-input name="email" type="email" label="Correo" maxlength="160" ?readonly=${a} value=${e?.email??""}></iswc-input>
            <iswc-input name="telefono" type="tel" label="Teléfono" maxlength="40" ?readonly=${a} value=${e?.telefono??""}></iswc-input>
          </div>
          ${e?i`<p class="nota"><iswc-icon icon="mdi:package-variant-closed"></iswc-icon> Surte ${o.productos} producto${o.productos===1?"":"s"} del catálogo.</p>`:null}
          ${o.error?i`<iswc-callout color="danger">${o.error}</iswc-callout>`:null}
          ${a?i`<iswc-callout color="brand">Solo quien tiene el permiso de inventario (avatar.inventario) modifica proveedores.</iswc-callout>`:null}
        </div>
        ${e&&!a&&o.productos===0?i`<iswc-button slot="footer" id="eliminar" variant="outlined compact" color="danger"><iswc-icon slot="start" icon="mdi:delete-outline"></iswc-icon>Eliminar</iswc-button><iswc-popconfirm slot="footer" for="eliminar" message="¿Eliminar este proveedor?" oniswc-popconfirm-confirm=${()=>n(r,"av-proveedor-eliminar",{iproveedor:e.iproveedor})}><iswc-button variant="compact" slot="confirm" color="danger">Sí, eliminar</iswc-button><iswc-button slot="cancel" variant="outlined compact" color="neutral">No</iswc-button></iswc-popconfirm>`:null}
        <iswc-button slot="footer" variant="outlined compact" color="neutral" oniswc-click=${s}>${a?"Cerrar":"Cancelar"}</iswc-button>
        ${a?null:i`<iswc-button variant="compact" slot="footer" color="brand" id="guardar" ?loading=${o.ocupado} oniswc-click=${f}>${e?"Guardar":"Crear proveedor"}</iswc-button>`}
      </iswc-dialog>
    `)},(t,o,r)=>{if(o.proveedor!==r.proveedor||o.productos!==r.productos||o.error!==r.error||o.puedeEscribir!==r.puedeEscribir)return!1;let e=t.querySelector("#dialogo");return e?(e.open=o.abierto,t.querySelector("#guardar")?.toggleAttribute("loading",o.ocupado),!0):!1});u("av-proveedor-form",w);
