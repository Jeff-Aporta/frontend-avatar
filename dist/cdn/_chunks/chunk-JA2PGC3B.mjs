import{b as r}from"./chunk-AY5XRU3N.mjs";import{ra as o,ta as n,wa as e}from"./chunk-ANDF3KUL.mjs";var t=e(new URL("view/finanzas/components/av-finanzas-hoja.min.mjs",new URL("../",import.meta.url)).href,"av-finanzas-hoja",{transacciones:[]},(a,i)=>{let s=r(i.transacciones);a.append(o`
      <p class="nota">Borrador para cuadrar cifras: lo que edites aquí no cambia las transacciones ni se guarda.</p>
      <iswc-spreadsheet class="hoja" part="hoja" locale="es" rows=${s.length+5} cols="12" without-tabs></iswc-spreadsheet>
    `),a.querySelector(".hoja").value=s});n("av-finanzas-hoja",t);
