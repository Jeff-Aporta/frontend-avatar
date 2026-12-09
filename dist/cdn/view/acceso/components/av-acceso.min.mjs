import{j as l,l as p,o as u}from"../../../_chunks/chunk-4T36D7SO.mjs";import"../../../_chunks/chunk-3OLLRFAW.mjs";import"../../../_chunks/chunk-2HRYE656.mjs";import"../../../_chunks/chunk-YFBHZZEU.mjs";import{b as g,l as w}from"../../../_chunks/chunk-HYIZGBUU.mjs";import"../../../_chunks/chunk-VV7G2NJR.mjs";import{ra as m,ta as d,wa as v}from"../../../_chunks/chunk-ANDF3KUL.mjs";import"../../../_chunks/chunk-AHL22RCV.mjs";import"../../../_chunks/chunk-HG76R7NJ.mjs";import"../../../_chunks/chunk-FWBWSRYW.mjs";import"../../../_chunks/chunk-H4VHUAYV.mjs";function f(e){return/inválid|invalid|401/i.test(e)?"Usuario o contrase\xF1a inv\xE1lidos.":/429|intentos/i.test(e)?"Demasiados intentos: espera unos minutos.":/fetch|network|Failed/i.test(e)?"No se pudo contactar el API. Revisa la conexi\xF3n.":e}function h(e,r,s){let o=[...e.shadowRoot?.querySelectorAll("iswc-input")??[]].slice(0,2);for(let t of o){let c=t.getAttribute("type")??t.getAttribute("name")??"",a=/password/i.test(c)||/password|clave|contrase/i.test(t.getAttribute("name")??"")||/password/i.test(t.getAttribute("label")??"")||/contrase/i.test(t.getAttribute("label")??"");t.value=a?s:r,t.dispatchEvent(new Event("input",{bubbles:!0}))}}var E=v(new URL("view/acceso/components/av-acceso.min.mjs",new URL("../../../",import.meta.url)).href,"av-acceso",{ocupado:!1,error:""},(e,r,s)=>{let o=s,t=async a=>{let i=a.currentTarget,{username:n,password:b}=a.detail;o.props={ocupado:!0,error:""};try{await l(n,b),i.reset(),w(g)}catch(A){o.props={error:f(u(A))}}finally{o.props={ocupado:!1}}};e.append(m`
      <div class="pagina" part="pagina">
        <iswc-card class="panel" part="panel" variant="filled-outlined">
          <strong slot="header">Entrar a Avatar</strong>
          <iswc-tab-group active="entrar" without-scroll-controls>
            <iswc-tab slot="nav" panel="entrar">Entrar</iswc-tab>
            <iswc-tab slot="nav" panel="como">Entrar como…</iswc-tab>
            <iswc-tab-panel name="entrar">
              <iswc-login id="login" compact provider="Avatar" password-toggle ?busy=${r.ocupado} error=${r.error} oniswc-login-submit=${t}></iswc-login>
            </iswc-tab-panel>
            <iswc-tab-panel name="como"><av-perfiles-lista></av-perfiles-lista></iswc-tab-panel>
          </iswc-tab-group>
        </iswc-card>
        <aside class="lado" part="lado" aria-hidden="true">
          <av-escena class="ilustracion" escena="marca"></av-escena>
        </aside>
      </div>
    `);let c=e.querySelector("#login");p().then(async a=>{let i=a.find(n=>n.iusuario==="ana")??a.find(n=>n.pin);await customElements.whenDefined("iswc-login"),i&&h(c,i.iusuario,i.pin)}).catch(()=>{})},(e,r)=>{let s=e.querySelector("#login");return s?(s.busy=r.ocupado,r.error?s.setAttribute("error",r.error):s.removeAttribute("error"),!0):!1});d("av-acceso",E);export{h as rellenar};
