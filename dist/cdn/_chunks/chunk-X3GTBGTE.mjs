import{a as f,b as k,c as u,d as m}from"./chunk-PHMD62CV.mjs";import{a as g,b as s,c as l}from"./chunk-C3A57DEW.mjs";import{e as a,g as b,h as t,j as $}from"./chunk-KJ2BQYUW.mjs";import{ka as w}from"./chunk-QJXG74EX.mjs";var h=$(new URL("view/inventario/components/av-producto-form.min.mjs",new URL("../",import.meta.url)).href,"av-producto-form",{abierto:!1,producto:null,proveedores:[],relacionados:[],puedeEscribir:!1,ocupado:!1,error:""},(n,i,e)=>{let o=i.producto,c=!i.puedeEscribir,p=()=>t(e,"av-producto-form-cerrar",{}),y=()=>{let r=g(n),v=w.safeParse({iproducto:o?.iproducto??null,nombre:r.nombre??"",categoria:s(r.categoria),marca:s(r.marca),modelo:s(r.modelo),precio:l(r.precio)??0,costo:l(r.costo)??0,stock_minimo:l(r.stock_minimo)??0,ubicacion:s(r.ubicacion),iproveedor:l(r.iproveedor),bactivo:n.querySelector("#bactivo")?.checked??!0});if(!v.success){t(e,"av-producto-form-error",{mensaje:"Revisa el nombre, los precios (no negativos) y el stock m\xEDnimo (entero)"});return}t(e,"av-producto-guardar",{datos:v.data})},d=o?m(o):null;n.append(a`
      <iswc-dialog id="dialogo" label=${o?o.nombre:"Nuevo producto"} backdrop-variant="basic" ?open=${i.abierto} oniswc-hide=${p}>
        <div class="campos" part="campos">
          ${o&&d?a`
            <div class="stock" part="stock" data-nivel=${d}>
              <div class="cifra"><span class="rotulo">Stock</span><strong>${o.stock}</strong><iswc-tag color=${u(d)} pill>${k[d]} · mín ${o.stock_minimo}</iswc-tag></div>
              ${c?null:a`<div class="mover">
                <iswc-button variant="soft compact" color="success" oniswc-click=${()=>t(e,"av-producto-mover",{iproducto:o.iproducto,tipo:"entrada"})}><iswc-icon slot="start" icon="mdi:tray-arrow-down"></iswc-icon>Entrada</iswc-button>
                <iswc-button variant="soft compact" color="danger" ?disabled=${o.stock<=0} oniswc-click=${()=>t(e,"av-producto-mover",{iproducto:o.iproducto,tipo:"salida"})}><iswc-icon slot="start" icon="mdi:tray-arrow-up"></iswc-icon>Salida</iswc-button>
                <iswc-button variant="outlined compact" color="neutral" oniswc-click=${()=>t(e,"av-producto-mover",{iproducto:o.iproducto,tipo:"ajuste"})}><iswc-icon slot="start" icon="mdi:counter"></iswc-icon>Ajuste</iswc-button>
              </div>`}
              ${o.sku?a`<span class="sku">${o.sku}</span>`:null}
            </div>`:null}
          <iswc-input name="nombre" label="Nombre" required maxlength="160" ?readonly=${c} value=${o?.nombre??""}></iswc-input>
          <div class="fila">
            <iswc-input name="categoria" label="Categoría" maxlength="80" ?readonly=${c} value=${o?.categoria??""}></iswc-input>
            <iswc-input name="marca" label="Marca" maxlength="80" ?readonly=${c} value=${o?.marca??""}></iswc-input>
            <iswc-input name="modelo" label="Modelo" maxlength="80" ?readonly=${c} value=${o?.modelo??""}></iswc-input>
          </div>
          <div class="fila">
            <iswc-input name="precio" type="number" min="0" step="any" label="Precio de venta" prefix="$" ?readonly=${c} value=${String(o?.precio??0)}></iswc-input>
            <iswc-input name="costo" type="number" min="0" step="any" label="Costo" prefix="$" ?readonly=${c} value=${String(o?.costo??0)}></iswc-input>
            <iswc-input name="stock_minimo" type="number" min="0" step="1" label="Stock mínimo" ?readonly=${c} value=${String(o?.stock_minimo??0)}></iswc-input>
          </div>
          <div class="fila dos">
            <iswc-input name="ubicacion" label="Ubicación" placeholder="A1-B2" maxlength="40" ?readonly=${c} value=${o?.ubicacion??""}></iswc-input>
            <iswc-select name="iproveedor" label="Proveedor" clearable placeholder="Sin proveedor" ?disabled=${c} value=${o?.iproveedor?String(o.iproveedor):""}>
              ${i.proveedores.map(r=>a`<iswc-option value=${String(r.iproveedor)}>${r.nombre}</iswc-option>`)}
            </iswc-select>
          </div>
          <iswc-switch id="bactivo" ?checked=${o?o.bactivo!==!1:!0} ?disabled=${c}>Activo en el catálogo</iswc-switch>
          ${o&&o.precio!=null&&o.costo!=null&&Number(o.precio)>0?a`<p class="margen">Margen: ${f(Number(o.precio)-Number(o.costo))} por unidad (${Math.round((Number(o.precio)-Number(o.costo))/Number(o.precio)*100)} %)</p>`:null}
          ${i.relacionados.length?a`
            <section class="relacionados" part="relacionados" aria-label="Productos relacionados">
              <iswc-heading level="3" class="rotulo"><iswc-icon icon="mdi:vector-link"></iswc-icon> Productos relacionados</iswc-heading>
              <div class="chips">${i.relacionados.map(r=>a`<iswc-button variant="outlined compact" color=${u(m(r))} oniswc-click=${()=>t(e,"av-inventario-abrir",{entidad:"productos",id:r.iproducto})}>${r.nombre}<span slot="end" class="r-stock">${r.stock}</span></iswc-button>`)}</div>
            </section>`:null}
          ${i.error?a`<iswc-callout color="danger">${i.error}</iswc-callout>`:null}
          ${c?a`<iswc-callout color="brand">Solo quien tiene el permiso de inventario (avatar.inventario) modifica el catálogo o mueve stock.</iswc-callout>`:null}
        </div>
        <iswc-button slot="footer" variant="outlined compact" color="neutral" oniswc-click=${p}>${c?"Cerrar":"Cancelar"}</iswc-button>
        ${c?null:a`<iswc-button variant="compact" slot="footer" color="brand" id="guardar" ?loading=${i.ocupado} oniswc-click=${y}>${o?"Guardar":"Crear producto"}</iswc-button>`}
      </iswc-dialog>
    `)},(n,i,e)=>{if(i.producto!==e.producto||i.proveedores!==e.proveedores||i.relacionados!==e.relacionados||i.error!==e.error||i.puedeEscribir!==e.puedeEscribir)return!1;let o=n.querySelector("#dialogo");return o?(o.open=i.abierto,n.querySelector("#guardar")?.toggleAttribute("loading",i.ocupado),!0):!1});b("av-producto-form",h);
