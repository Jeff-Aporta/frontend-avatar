import{a as u,j as P,l as p,m as C,o as f}from"./chunk-4T36D7SO.mjs";import{a as y,k,l as x,p as D}from"./chunk-HYIZGBUU.mjs";import{ra as d,ta as A,wa as E,xa as $}from"./chunk-ANDF3KUL.mjs";async function I(a,t){if(await P(a,t),y.includes(k().vista)){location.reload();return}let c=D();x(c.vista,c.id)}var S=(a,t=!1)=>/429|intentos|bloque/i.test(f(a))?"Demasiados intentos: espera unos minutos.":t?"Contrase\xF1a incorrecta.":"PIN incorrecto.",m=null,N=E(new URL("js/components/av/av-perfil-selector.min.mjs",new URL("../",import.meta.url)).href,"av-perfil-selector",{perfiles:[],activo:""},(a,t,c)=>{let T=c,g="",s=!1,i=e=>a.querySelector(e),L=t.perfiles.find(e=>e.iusuario===t.activo),l=e=>{let n=i(".error");n.textContent=e,n.hidden=!e},v=async()=>{let e=i("#pin");if(!s&&!/^\d{4}$/.test(e.value))return l("Escribe los 4 d\xEDgitos.");if(s&&!e.value)return l("Escribe tu contrase\xF1a.");i("#entrar").toggleAttribute("loading",!0);try{await I(g,e.value),i("#dialogo").open=!1}catch(n){l(S(n,s)),e.value="",e.focus()}finally{i("#entrar").toggleAttribute("loading",!1)}},w=(e,n,h,o=!1)=>{g=e,s=o;let r=i("#pin");r.setAttribute("label",o?"Contrase\xF1a":"PIN de 4 d\xEDgitos"),o?(r.removeAttribute("maxlength"),r.removeAttribute("inputmode")):(r.setAttribute("maxlength","4"),r.setAttribute("inputmode","numeric")),i("#dialogo").setAttribute("label",o?"Entrar con contrase\xF1a":"Entrar con PIN"),i(".para").textContent=n,l(h),i("#pin").value="",i("#dialogo").open=!0,setTimeout(()=>i("#pin").focus(),80)},b=async({usuario:e,fin:n})=>{if(e===t.activo)return n?.();if(u(e))return C(e);let o=(t.perfiles.length?t.perfiles:await p().catch(()=>[])).find(r=>r.iusuario===e);if(o&&!o.pin)return w(e,o.nombre,"",!0),n?.();try{if(!/^\d{4}$/.test(o?.pin??""))throw new Error("sin PIN p\xFAblico");await I(e,o.pin)}catch(r){w(e,o?.nombre??e,o?.pin?S(r):"")}finally{n?.()}};a.append(d`
    ${t.activo?d`
      <iswc-dropdown class="menu" part="menu" placement="auto">
        <iswc-button slot="trigger" variant="outlined compact" color="neutral" with-caret aria-label="Cambiar de perfil">
          <iswc-icon slot="start" icon="mdi:account-switch-outline"></iswc-icon>${L?.nombre.split(" ")[0]??"Perfiles"}
        </iswc-button>
        ${t.perfiles.map(e=>d`
          <iswc-dropdown-item value=${e.iusuario} oniswc-click=${()=>{b({usuario:e.iusuario})}}>
            <iswc-icon slot="start" icon=${e.iusuario===t.activo?"mdi:check-circle":u(e.iusuario)?"mdi:account-check-outline":"mdi:lock-outline"}></iswc-icon>${e.nombre} · ${e.rol}
          </iswc-dropdown-item>`)}
      </iswc-dropdown>`:null}
    <iswc-dialog id="dialogo" label="Entrar con PIN" backdrop-variant="basic">
      <div class="campos" part="campos">
        <p class="texto">Perfil: <strong class="para"></strong></p>
        <iswc-input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" label="PIN de 4 dígitos"
          oniswc-input=${e=>{!s&&e.currentTarget.value.length===4&&v()}}></iswc-input>
        <p class="error" role="alert" hidden></p>
      </div>
      <iswc-button slot="footer" variant="outlined compact" color="neutral" oniswc-click=${()=>i("#dialogo").open=!1}>Cancelar</iswc-button>
      <iswc-button variant="compact" slot="footer" id="entrar" color="brand" oniswc-click=${()=>{v()}}>Entrar</iswc-button>
    </iswc-dialog>
  `),m&&removeEventListener("av-perfil-elegir",m),m=e=>{b(e.detail)},addEventListener("av-perfil-elegir",m),t.activo&&!t.perfiles.length&&p().then(e=>T.props={perfiles:e}).catch(e=>$(f(e),"danger"))});A("av-perfil-selector",N);
