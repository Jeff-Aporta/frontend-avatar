import{b as p,f as w}from"./chunk-EEK4WZHO.mjs";import{e as o,g as d,h as l,j as v}from"./chunk-E2LQLB23.mjs";import{c}from"./chunk-2UHQZEBN.mjs";var g=v(new URL("view/organizacion/components/av-invitar-form.min.mjs",new URL("../",import.meta.url)).href,"av-invitar-form",{abierto:!1,usuarios:[],ocupado:!1,error:""},(a,i,t)=>{let n=()=>{let r=a.querySelector("#rol").value,u={iusuario:a.querySelector("#usuario").value,rol:c.includes(r)?r:"miembro",cargo:a.querySelector("#cargo").value},m=w(u),s=a.querySelector("#aviso");if(m.length){s.textContent=m.join(". "),s.hidden=!1;return}s.hidden=!0,l(t,"av-invitar-guardar",{datos:u})},e=()=>l(t,"av-invitar-cerrar",{});a.append(o`
      <iswc-dialog id="dialogo" label="Invitar a la empresa" backdrop-variant="basic" ?open=${i.abierto} oniswc-hide=${e}>
        <div class="campos" part="campos">
          ${i.usuarios.length?o`<iswc-select id="usuario" label="Usuario" required placeholder="Elige un usuario">${i.usuarios.map(r=>o`<iswc-option value=${r.iusuario}>${r.nombre||r.iusuario} · ${r.iusuario}</iswc-option>`)}</iswc-select>`:o`<iswc-input id="usuario" label="Usuario" required placeholder="id del usuario" hint="Debe existir: lo crea un administrador."></iswc-input>`}
          <iswc-select id="rol" label="Rol" value="miembro">${c.map(r=>o`<iswc-option value=${r}>${p(r)}</iswc-option>`)}</iswc-select>
          <iswc-input id="cargo" label="Cargo" maxlength="120" placeholder="Opcional"></iswc-input>
          <iswc-callout id="aviso" color="danger" ?hidden=${!i.error}>${i.error}</iswc-callout>
        </div>
        <iswc-button slot="footer" variant="outlined compact" color="neutral" oniswc-click=${e}>Cancelar</iswc-button>
        <iswc-button variant="compact" slot="footer" id="guardar" color="brand" ?loading=${i.ocupado} oniswc-click=${n}><iswc-icon slot="start" icon="mdi:account-plus-outline"></iswc-icon>Invitar</iswc-button>
      </iswc-dialog>
    `)},(a,i,t)=>{if(i.usuarios!==t.usuarios)return!1;let n=a.querySelector("#dialogo");if(!n)return!1;n.open=i.abierto;let e=a.querySelector("#aviso");return e.textContent=i.error,e.hidden=!i.error,a.querySelector("#guardar").toggleAttribute("loading",i.ocupado),!0});d("av-invitar-form",g);
