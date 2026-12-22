import{e as i,g as o,h as s,j as l}from"./chunk-E2LQLB23.mjs";var n=l(new URL("js/components/av/av-perfiles-tabla.min.mjs",new URL("../",import.meta.url)).href,"av-perfiles-tabla",{abierto:!1},(a,e,t)=>{let r=()=>s(t,"av-perfiles-cerrar",{});a.append(i`
      <iswc-dialog id="dialogo" label="Perfiles de prueba" backdrop-variant="basic" ?open=${e.abierto} oniswc-after-hide=${r}>
        <p class="nota">Cuentas de testing: el PIN es público hasta tener MVP.</p>
        ${e.abierto?i`<av-perfiles-lista modo="select" onav-perfil-usar=${r}></av-perfiles-lista>`:null}
        <iswc-button slot="footer" variant="outlined compact" color="neutral" oniswc-click=${r}>Cerrar</iswc-button>
      </iswc-dialog>
    `)},(a,e)=>e.abierto?!1:(a.querySelector("#dialogo").open=!1,!0));o("av-perfiles-tabla",n);
