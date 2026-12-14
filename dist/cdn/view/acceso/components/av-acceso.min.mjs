import{j as l,l as p,o as u}from"../../../_chunks/chunk-UGTSWULU.mjs";import"../../../_chunks/chunk-3OLLRFAW.mjs";import"../../../_chunks/chunk-2HRYE656.mjs";import"../../../_chunks/chunk-YFBHZZEU.mjs";import{b as g,l as w}from"../../../_chunks/chunk-VSFVO2UW.mjs";import"../../../_chunks/chunk-VV7G2NJR.mjs";import{e as d,g as m,j as v}from"../../../_chunks/chunk-KJ2BQYUW.mjs";import"../../../_chunks/chunk-QJXG74EX.mjs";import"../../../_chunks/chunk-XOYV4I65.mjs";import"../../../_chunks/chunk-H4VHUAYV.mjs";function f(e){return/inválid|invalid|401/i.test(e)?"Usuario o contrase\xF1a inv\xE1lidos.":/429|intentos/i.test(e)?"Demasiados intentos: espera unos minutos.":/fetch|network|Failed/i.test(e)?"No se pudo contactar el API. Revisa la conexi\xF3n.":e}function h(e,r,a){let o=[...e.shadowRoot?.querySelectorAll("iswc-input")??[]].slice(0,2);for(let t of o){let c=t.getAttribute("type")??t.getAttribute("name")??"",s=/password/i.test(c)||/password|clave|contrase/i.test(t.getAttribute("name")??"")||/password/i.test(t.getAttribute("label")??"")||/contrase/i.test(t.getAttribute("label")??"");t.value=s?a:r,t.dispatchEvent(new Event("input",{bubbles:!0}))}}var E=v(new URL("view/acceso/components/av-acceso.min.mjs",new URL("../../../",import.meta.url)).href,"av-acceso",{ocupado:!1,error:""},(e,r,a)=>{let o=a,t=async s=>{let i=s.currentTarget,{username:n,password:b}=s.detail;o.props={ocupado:!0,error:""};try{await l(n,b),i.reset(),w(g)}catch(A){o.props={error:f(u(A))}}finally{o.props={ocupado:!1}}};e.append(d`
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
    `);let c=e.querySelector("#login");p().then(async s=>{let i=s.find(n=>n.iusuario==="ana")??s.find(n=>n.pin);await customElements.whenDefined("iswc-login"),i&&h(c,i.iusuario,i.pin)}).catch(()=>{})},(e,r)=>{let a=e.querySelector("#login");return a?(a.busy=r.ocupado,r.error?a.setAttribute("error",r.error):a.removeAttribute("error"),!0):!1});m("av-acceso",E);export{h as rellenar};
