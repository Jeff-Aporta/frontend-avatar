import{a as v,b as h,c as E}from"./chunk-C3A57DEW.mjs";import{a as s}from"./chunk-6MWMI3RB.mjs";import{d as g,e as b}from"./chunk-EYJKOFS6.mjs";import{e,g as w,h as t,j as $}from"./chunk-E2LQLB23.mjs";import{Q as u,R as d,S as p,Z as f}from"./chunk-2UHQZEBN.mjs";var T=$(new URL("view/finanzas/components/av-transaccion-form.min.mjs",new URL("../",import.meta.url)).href,"av-transaccion-form",{abierto:!1,transaccion:null,categorias:[],puedeEscribir:!1,ocupado:!1,error:""},(n,o,r)=>{let a=o.transaccion,c=!o.puedeEscribir||!!a?.ifactura,l=()=>t(r,"av-transaccion-form-cerrar",{}),y=()=>{let i=v(n),m=f.safeParse({itransaccion:a?.itransaccion??null,tipo:i.tipo,categoria:i.categoria??"",descripcion:h(i.descripcion),monto:E(i.monto)??0,moneda:i.moneda,fecha:i.fecha,estado:i.estado});if(!m.success){t(r,"av-transaccion-form-error",{mensaje:"Revisa la categor\xEDa, el monto (mayor que 0) y la fecha"});return}t(r,"av-transaccion-guardar",{datos:m.data})},S=a?`${s[a.tipo]??a.tipo} \xB7 ${a.categoria}`:"Nueva transacci\xF3n";n.append(e`
      <iswc-dialog id="dialogo" label=${S} backdrop-variant="basic" ?open=${o.abierto} oniswc-hide=${l}>
        <div class="campos" part="campos">
          <div class="fila">
            <iswc-select name="tipo" label="Tipo" ?disabled=${c} value=${a?.tipo??"gasto"}>${d.map(i=>e`<iswc-option value=${i}>${s[i]}</iswc-option>`)}</iswc-select>
            <iswc-input name="categoria" label="Categoría" required maxlength="80" ?readonly=${c} value=${a?.categoria??""} hint=${o.categorias.length?`Usadas: ${o.categorias.slice(0,6).join(", ")}`:""}></iswc-input>
          </div>
          <iswc-input name="descripcion" label="Descripción" maxlength="200" ?readonly=${c} value=${a?.descripcion??""}></iswc-input>
          <div class="fila">
            <iswc-input name="monto" type="number" min="0" step="any" label="Monto" required ?readonly=${c} value=${a?String(a.monto):""}></iswc-input>
            <iswc-select name="moneda" label="Moneda" ?disabled=${c} value=${a?.moneda??"COP"}>${u.map(i=>e`<iswc-option value=${i}>${i}</iswc-option>`)}</iswc-select>
          </div>
          <div class="fila">
            <iswc-input name="fecha" type="date" label="Fecha" required ?readonly=${c} value=${a?b(a.fecha):g()}></iswc-input>
            <iswc-select name="estado" label="Estado" ?disabled=${c} value=${a?.estado??"completada"}>${p.map(i=>e`<iswc-option value=${i}>${s[i]}</iswc-option>`)}</iswc-select>
          </div>
          ${o.error?e`<iswc-callout color="danger">${o.error}</iswc-callout>`:null}
          ${a?.ifactura?e`<iswc-callout color="brand">Esta transacción la registró el pago de una factura: se gestiona desde la factura.</iswc-callout>`:o.puedeEscribir?null:e`<iswc-callout color="brand">Solo quien tiene el permiso de finanzas (avatar.finanzas) registra o modifica transacciones.</iswc-callout>`}
        </div>
        ${a&&!c?e`<iswc-button slot="footer" id="eliminar" variant="outlined compact" color="danger"><iswc-icon slot="start" icon="mdi:delete-outline"></iswc-icon>Eliminar</iswc-button><iswc-popconfirm slot="footer" for="eliminar" message="¿Eliminar esta transacción?" oniswc-popconfirm-confirm=${()=>t(r,"av-transaccion-eliminar",{itransaccion:a.itransaccion})}><iswc-button variant="compact" slot="confirm" color="danger">Sí, eliminar</iswc-button><iswc-button slot="cancel" variant="outlined compact" color="neutral">No</iswc-button></iswc-popconfirm>`:null}
        <iswc-button slot="footer" variant="outlined compact" color="neutral" oniswc-click=${l}>${c?"Cerrar":"Cancelar"}</iswc-button>
        ${c?null:e`<iswc-button variant="compact" slot="footer" color="brand" id="guardar" ?loading=${o.ocupado} oniswc-click=${y}>${a?"Guardar":"Registrar"}</iswc-button>`}
      </iswc-dialog>
    `)},(n,o,r)=>{if(o.transaccion!==r.transaccion||o.error!==r.error||o.puedeEscribir!==r.puedeEscribir||o.categorias!==r.categorias)return!1;let a=n.querySelector("#dialogo");return a?(a.open=o.abierto,n.querySelector("#guardar")?.toggleAttribute("loading",o.ocupado),!0):!1});w("av-transaccion-form",T);
