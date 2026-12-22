import{b as r}from"./chunk-6MWMI3RB.mjs";import{e as o,g as e,j as n}from"./chunk-E2LQLB23.mjs";var t=n(new URL("view/finanzas/components/av-finanzas-hoja.min.mjs",new URL("../",import.meta.url)).href,"av-finanzas-hoja",{transacciones:[]},(a,i)=>{let s=r(i.transacciones);a.append(o`
      <p class="nota">Borrador para cuadrar cifras: lo que edites aquí no cambia las transacciones ni se guarda.</p>
      <iswc-spreadsheet class="hoja" part="hoja" locale="es" rows=${s.length+5} cols="12" without-tabs></iswc-spreadsheet>
    `),a.querySelector(".hoja").value=s});e("av-finanzas-hoja",t);
