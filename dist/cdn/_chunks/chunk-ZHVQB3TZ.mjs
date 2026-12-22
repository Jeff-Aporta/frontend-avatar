import{a as $}from"./chunk-AGEX4LYI.mjs";import{a as f,b as c,c as v}from"./chunk-C3A57DEW.mjs";import{e as b}from"./chunk-EYJKOFS6.mjs";import{e as l,g as p,h as t,j as w}from"./chunk-E2LQLB23.mjs";import{Ea as d,La as u}from"./chunk-2UHQZEBN.mjs";var E=w(new URL("view/rrhh/components/av-empleado-form.min.mjs",new URL("../",import.meta.url)).href,"av-empleado-form",{abierto:!1,empleado:null,miembros:[],puedeEscribir:!1,ocupado:!1,error:""},(s,a,r)=>{let e=a.empleado,i=!a.puedeEscribir,n=()=>t(r,"av-empleado-form-cerrar",{}),g=()=>{let o=f(s),m=u.safeParse({iempleado:e?.iempleado??null,nombre:o.nombre??"",email:c(o.email),departamento:c(o.departamento),cargo:c(o.cargo),salario:v(o.salario)??0,estado:o.estado||"activo",fingreso:c(o.fingreso),iusuario:c(o.iusuario)});if(!m.success){t(r,"av-empleado-form-error",{mensaje:"Revisa el nombre, el correo y el salario (no negativo)"});return}t(r,"av-empleado-guardar",{datos:m.data})};s.append(l`
      <iswc-dialog id="dialogo" label=${e?e.nombre:"Nuevo empleado"} backdrop-variant="basic" ?open=${a.abierto} oniswc-hide=${n}>
        <div class="campos" part="campos">
          <div class="fila">
            <iswc-input name="nombre" label="Nombre completo" required maxlength="160" ?readonly=${i} value=${e?.nombre??""}></iswc-input>
            <iswc-input name="email" type="email" label="Correo" maxlength="160" ?readonly=${i} value=${e?.email??""}></iswc-input>
          </div>
          <div class="fila">
            <iswc-input name="departamento" label="Departamento" maxlength="80" ?readonly=${i} value=${e?.departamento??""}></iswc-input>
            <iswc-input name="cargo" label="Cargo" maxlength="120" ?readonly=${i} value=${e?.cargo??""}></iswc-input>
          </div>
          <div class="fila">
            <iswc-input name="salario" type="number" min="0" step="1000" label="Salario mensual" prefix="$" ?readonly=${i} value=${String(e?.salario??0)}></iswc-input>
            <iswc-select name="estado" label="Estado" ?disabled=${i} value=${e?.estado??"activo"}>${d.map(o=>l`<iswc-option value=${o}>${$[o]}</iswc-option>`)}</iswc-select>
          </div>
          <div class="fila">
            <iswc-input name="fingreso" type="date" label="Fecha de ingreso" ?readonly=${i} value=${b(e?.fingreso)}></iswc-input>
            <iswc-select name="iusuario" label="Usuario vinculado" clearable placeholder="Sin usuario" hint="Recibe avisos de sus solicitudes" ?disabled=${i} value=${e?.iusuario??""}>
              ${a.miembros.map(o=>l`<iswc-option value=${o.iusuario}>${o.usuario?.nombre||o.iusuario}</iswc-option>`)}
            </iswc-select>
          </div>
          ${a.error?l`<iswc-callout color="danger">${a.error}</iswc-callout>`:null}
          ${i?l`<iswc-callout color="brand">Solo quien tiene el permiso de recursos humanos (avatar.rrhh) modifica empleados.</iswc-callout>`:null}
        </div>
        ${e&&!i?l`<iswc-button slot="footer" id="eliminar" variant="outlined compact" color="danger"><iswc-icon slot="start" icon="mdi:delete-outline"></iswc-icon>Eliminar</iswc-button><iswc-popconfirm slot="footer" for="eliminar" message="¿Eliminar este empleado? Mejor márcalo como retirado si tiene historial." oniswc-popconfirm-confirm=${()=>t(r,"av-empleado-eliminar",{iempleado:e.iempleado})}><iswc-button variant="compact" slot="confirm" color="danger">Sí, eliminar</iswc-button><iswc-button slot="cancel" variant="outlined compact" color="neutral">No</iswc-button></iswc-popconfirm>`:null}
        ${e&&!i&&e.estado!=="retirado"?l`<iswc-button slot="footer" variant="outlined compact" color="brand" oniswc-click=${()=>t(r,"av-solicitud-nueva",{iempleado:e.iempleado})}><iswc-icon slot="start" icon="mdi:calendar-plus"></iswc-icon>Solicitud</iswc-button>`:null}
        <iswc-button slot="footer" variant="outlined compact" color="neutral" oniswc-click=${n}>${i?"Cerrar":"Cancelar"}</iswc-button>
        ${i?null:l`<iswc-button variant="compact" slot="footer" color="brand" id="guardar" ?loading=${a.ocupado} oniswc-click=${g}>${e?"Guardar":"Crear empleado"}</iswc-button>`}
      </iswc-dialog>
    `)},(s,a,r)=>{if(a.empleado!==r.empleado||a.miembros!==r.miembros||a.error!==r.error||a.puedeEscribir!==r.puedeEscribir)return!1;let e=s.querySelector("#dialogo");return e?(e.open=a.abierto,s.querySelector("#guardar")?.toggleAttribute("loading",a.ocupado),!0):!1});p("av-empleado-form",E);
