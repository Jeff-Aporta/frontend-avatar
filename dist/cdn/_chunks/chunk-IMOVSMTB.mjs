import{b as v}from"./chunk-AWLDWHWY.mjs";import{ra as u,ta as d,ua as c,wa as m}from"./chunk-ANDF3KUL.mjs";var w=m(new URL("view/admin/components/av-usuario-form.min.mjs",new URL("../",import.meta.url)).href,"av-usuario-form",{abierto:!1,datos:{nuevo:!0,iusuario:"",nombre:"",email:"",password:"",bactivo:!0},ocupado:!1,error:""},(o,a,i)=>{let t=()=>{let n={nuevo:a.datos.nuevo,iusuario:a.datos.nuevo?o.querySelector("#iusuario").value:a.datos.iusuario,nombre:o.querySelector("#nombre").value,email:o.querySelector("#email").value,password:o.querySelector("#password").value,bactivo:o.querySelector("#bactivo").checked},l=v(n),s=o.querySelector("#aviso");if(l.length){s.textContent=l.join(". "),s.hidden=!1;return}s.hidden=!0,c(i,"av-usuario-guardar",{datos:n})},r=()=>c(i,"av-usuario-cerrar",{}),e=a.datos.nuevo;o.append(u`
      <iswc-dialog id="dialogo" label=${e?"Nuevo usuario":`Editar ${a.datos.iusuario}`} backdrop-variant="basic" ?open=${a.abierto} oniswc-hide=${r}>
        <div class="campos" part="campos">
          ${e?u`<iswc-input id="iusuario" label="Usuario" required maxlength="120" autocomplete="off" value=${a.datos.iusuario}></iswc-input>`:null}
          <iswc-input id="nombre" label="Nombre" maxlength="200" value=${a.datos.nombre}></iswc-input>
          <iswc-input id="email" type="email" label="Correo" maxlength="200" value=${a.datos.email}></iswc-input>
          <iswc-input id="password" type="password" label=${e?"Contrase\xF1a":"Nueva contrase\xF1a"} password-toggle autocomplete="new-password" hint=${e?"M\xEDnimo 8 caracteres":"D\xE9jala vac\xEDa para no cambiarla"} ?required=${e}></iswc-input>
          <iswc-switch id="bactivo" ?checked=${a.datos.bactivo}>Activo</iswc-switch>
          <iswc-callout id="aviso" color="danger" ?hidden=${!a.error}>${a.error}</iswc-callout>
        </div>
        <iswc-button slot="footer" variant="outlined compact" color="neutral" oniswc-click=${r}>Cancelar</iswc-button>
        <iswc-button variant="compact" slot="footer" id="guardar" color="brand" ?loading=${a.ocupado} oniswc-click=${t}>${e?"Crear":"Guardar"}</iswc-button>
      </iswc-dialog>
    `)},(o,a,i)=>{if(a.datos!==i.datos)return!1;let t=o.querySelector("#dialogo");if(!t)return!1;t.open=a.abierto;let r=o.querySelector("#aviso");return r.textContent=a.error,r.hidden=!a.error,o.querySelector("#guardar").toggleAttribute("loading",a.ocupado),!0});d("av-usuario-form",w);
