import"../../../_chunks/chunk-HUG6E7BN.mjs";import{a as c,b as p,c as n,d,e as v,f as m,g as l,h as u}from"../../../_chunks/chunk-BB77G245.mjs";import"../../../_chunks/chunk-PT4SRBAI.mjs";import"../../../_chunks/chunk-3L5S7BPR.mjs";import"../../../_chunks/chunk-6MVRHOGL.mjs";import{l as t}from"../../../_chunks/chunk-HYIZGBUU.mjs";import"../../../_chunks/chunk-VV7G2NJR.mjs";import{ra as r,ta as s,wa as e}from"../../../_chunks/chunk-ANDF3KUL.mjs";import"../../../_chunks/chunk-AHL22RCV.mjs";import"../../../_chunks/chunk-HG76R7NJ.mjs";import"../../../_chunks/chunk-FWBWSRYW.mjs";import"../../../_chunks/chunk-H4VHUAYV.mjs";var j=e(new URL("view/inicio/components/av-inicio.min.mjs",new URL("../../../",import.meta.url)).href,"av-inicio",{sesion:!1},(o,h)=>{let f=a=>{let{vista:g}=a.detail;t(g)};o.append(r`
    <div class="pagina" part="pagina" onav-inicio-ir=${f}>
      <av-hero id="hero"></av-hero>
      <av-comunidad id="comunidad"></av-comunidad>
      <av-caracteristicas id="caracteristicas"></av-caracteristicas>
      <div class="franja"><av-caracteristicas id="productividad"></av-caracteristicas></div>
      <av-precios id="precios"></av-precios>
      <av-caracteristicas id="tecnologia"></av-caracteristicas>
      <av-abierto id="abierto"></av-abierto>
    </div>
  `);let i=a=>o.querySelector(`#${a}`);i("hero").props={sesion:h.sesion},i("comunidad").props={...c,personas:u(12)},i("caracteristicas").props={titulo:"Caracter\xEDsticas principales",items:p(),variante:"tarjetas",escena:"modulos",lado:"izquierda"},i("productividad").props={titulo:"Productividad para tu equipo",items:n(),variante:"iconos",escena:"marca",lado:"derecha"},i("precios").props={planes:v()},i("tecnologia").props={titulo:"Tecnolog\xEDa que te respalda",items:d(),variante:"iconos"},i("abierto").props={titulo:m,pilares:l()}});s("av-inicio",j);
