import"../../../_chunks/chunk-2J3CH4AW.mjs";import{a as c,b as p,c as n,d,e as v,f as m,g as l,h as u}from"../../../_chunks/chunk-J74NKF6E.mjs";import"../../../_chunks/chunk-H3TPQ5EE.mjs";import"../../../_chunks/chunk-H3PBGJO4.mjs";import"../../../_chunks/chunk-FIXATTND.mjs";import{l as e}from"../../../_chunks/chunk-VSFVO2UW.mjs";import"../../../_chunks/chunk-VV7G2NJR.mjs";import{e as r,g as s,j as t}from"../../../_chunks/chunk-KJ2BQYUW.mjs";import"../../../_chunks/chunk-QJXG74EX.mjs";import"../../../_chunks/chunk-XOYV4I65.mjs";import"../../../_chunks/chunk-H4VHUAYV.mjs";var j=t(new URL("view/inicio/components/av-inicio.min.mjs",new URL("../../../",import.meta.url)).href,"av-inicio",{sesion:!1},(o,f)=>{let g=a=>{let{vista:h}=a.detail;e(h)};o.append(r`
    <div class="pagina" part="pagina" onav-inicio-ir=${g}>
      <av-hero id="hero"></av-hero>
      <av-comunidad id="comunidad"></av-comunidad>
      <av-caracteristicas id="caracteristicas"></av-caracteristicas>
      <div class="franja"><av-caracteristicas id="productividad"></av-caracteristicas></div>
      <av-precios id="precios"></av-precios>
      <av-caracteristicas id="tecnologia"></av-caracteristicas>
      <av-abierto id="abierto"></av-abierto>
    </div>
  `);let i=a=>o.querySelector(`#${a}`);i("hero").props={sesion:f.sesion},i("comunidad").props={...c,personas:u(12)},i("caracteristicas").props={titulo:"Caracter\xEDsticas principales",items:p(),variante:"tarjetas",escena:"modulos",lado:"izquierda"},i("productividad").props={titulo:"Productividad para tu equipo",items:n(),variante:"iconos",escena:"marca",lado:"derecha"},i("precios").props={planes:v()},i("tecnologia").props={titulo:"Tecnolog\xEDa que te respalda",items:d(),variante:"iconos"},i("abierto").props={titulo:m,pilares:l()}});s("av-inicio",j);
