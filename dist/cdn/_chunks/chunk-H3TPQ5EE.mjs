import{e as c,g as i,h as a,j as e}from"./chunk-KJ2BQYUW.mjs";var t=e(new URL("view/inicio/components/av-precios.min.mjs",new URL("../",import.meta.url)).href,"av-precios",{planes:[]},(o,l,n)=>{o.append(c`
    <section class="seccion" part="seccion" aria-labelledby="t">
      <iswc-heading level="2" id="t" class="titulo">Planes y precios</iswc-heading>
      <div class="rejilla" part="rejilla">
        ${l.planes.map(s=>c`
          <iswc-card variant=${s.destacado?"accent":"outlined"} class="plan" data-destacado=${s.destacado?"1":"0"}>
            <strong slot="header" class="cabeza">${s.titulo}${s.destacado?c`<iswc-badge color="success" pill>Recomendado</iswc-badge>`:null}</strong>
            <p class="precio"><span class="valor">${s.precio}</span> <span class="periodo">${s.periodo}</span></p>
            <ul class="incluye">${s.incluye.map(r=>c`<li><iswc-icon icon="mdi:check"></iswc-icon>${r}</li>`)}</ul>
            <iswc-button slot="footer" color=${s.destacado?"brand":"neutral"} variant=${s.destacado?"filled":"outlined"} oniswc-click=${()=>a(n,"av-inicio-ir",{vista:"acceso",plan:s.id})}>Suscribirse</iswc-button>
          </iswc-card>
        `)}
      </div>
    </section>
  `)});i("av-precios",t);
