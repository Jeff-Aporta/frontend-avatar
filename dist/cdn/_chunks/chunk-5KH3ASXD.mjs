import{a as q}from"./chunk-2A7NIFPA.mjs";import{e as b,l as C,m as A,n as E}from"./chunk-3U2BWSGE.mjs";import{b as I}from"./chunk-DJIGVK5X.mjs";import{ra as o,ta as k,ua as e,wa as y}from"./chunk-ANDF3KUL.mjs";var R=y(new URL("js/components/chat/av-chat-info.min.mjs",new URL("../",import.meta.url)).href,"av-chat-info",{abierto:!1,tema:null,modo:"chat",id:null,tipo:"directo",nombre:"",descripcion:"",foto:null,iniciales:"",color:0,estado:"",yo:"",soyAdmin:!1,miembros:[],fijado:!1,silenciado:!1,archivado:!1,multimedia:[],archivos:[],enlaces:[],destacados:[],mensaje:null},(u,a,S)=>{let t=S;if(!a.id)return;let n=I(),v=()=>e(t,"av-chat-panel-cerrar",{panel:"info"}),h=i=>i?`${A(C(i),n)} \xB7 ${E(i)}`:"";if(a.modo==="mensaje"&&a.mensaje){let i=a.mensaje,c=i.filas.filter(s=>s.leido),m=i.filas.filter(s=>!s.leido&&s.entregado),L=i.filas.filter(s=>!s.leido&&!s.entregado),$=(s,H,p,j,P)=>p.length?o`
        <section class="bloque ${P}">
          <iswc-heading level="4"><iswc-icon icon=${H}></iswc-icon>${s}</iswc-heading>
          <ul class="gente">${p.map(l=>o`<li><span class="foto" data-color=${String(l.color)}><iswc-avatar initials=${b(l.nombre)} label=${l.nombre}></iswc-avatar></span><span class="datos"><strong>${l.nombre}</strong>${j?o`<span>${h(l[j])}</span>`:null}</span></li>`)}</ul>
        </section>`:null;u.append(o`
        <aside class="info" part="info">
          <header class="cabeza"><iswc-button variant="plain compact" color="neutral" title=${n.cerrar} aria-label=${n.cerrar} oniswc-click=${v}><iswc-icon icon="mdi:close"></iswc-icon></iswc-button><iswc-heading level="3">${n.infoMensaje}</iswc-heading></header>
          <div class="cuerpo">
            <blockquote class="previa"><p>${i.texto}</p><span>${h(i.ts)}</span></blockquote>
            ${$(n.leidoPor,"mdi:check-all",c,"leido","leidos")}
            ${$(n.entregadoA,"mdi:check-all",m,"entregado","entregados")}
            ${$(n.pendienteDe,"mdi:clock-outline",L,null,"pendientes")}
          </div>
        </aside>
      `);return}let r=a.tipo!=="directo",w=i=>e(t,"av-chat-preferencias",{icanal:a.id,...i}),d=()=>o`<p class="nada">${n.sinElementos}</p>`,D=i=>i.length?o`<div class="mosaico">${i.map(c=>o`<iswc-button class="mini" variant="row" color="neutral" title=${c.titulo} onclick=${()=>e(t,"av-chat-accion",{accion:"ver",imensaje:c.ref})}>${c.tipo==="video"?o`<video src=${c.url} preload="metadata" muted></video><iswc-icon class="play" icon="mdi:play-circle"></iswc-icon>`:o`<img src=${c.url} alt=${c.titulo} loading="lazy">`}</iswc-button>`)}</div>`:d(),G=i=>i.length?o`<ul class="filas">${i.map(c=>o`<li><iswc-icon class="ico" icon=${q(c.titulo,c.tipo)}></iswc-icon><span class="datos"><strong>${c.titulo}</strong><span><iswc-format-bytes value=${String(c.bytes)} autofit></iswc-format-bytes> · ${c.detalle}</span></span><iswc-button variant="plain compact" color="neutral" href=${c.url} download=${c.titulo} title=${n.descargar} aria-label=${n.descargar}><iswc-icon icon="mdi:download"></iswc-icon></iswc-button></li>`)}</ul>`:d(),_=i=>i.length?o`<ul class="filas">${i.map(c=>o`<li><iswc-icon class="ico" icon="mdi:link-variant"></iswc-icon><span class="datos"><a href=${c.url} target="_blank" rel="noopener noreferrer">${c.url}</a><span>${c.detalle}</span></span></li>`)}</ul>`:d(),z=i=>i.length?o`<ul class="filas">${i.map(c=>o`<li><iswc-button class="destacado" variant="row" color="neutral" onclick=${()=>e(t,"av-chat-abrir",{icanal:a.id,imensaje:c.ref})}><iswc-icon class="ico estrella" icon="mdi:star"></iswc-icon><span class="datos"><strong data-color=${String(c.color)}>${c.titulo}</strong><span>${c.detalle}</span></span></iswc-button></li>`)}</ul>`:d(),g=t.__tab??"multimedia";u.append(o`
      <aside class="info" part="info">
        <header class="cabeza">
          <iswc-button variant="plain compact" color="neutral" title=${n.cerrar} aria-label=${n.cerrar} oniswc-click=${v}><iswc-icon icon="mdi:close"></iswc-icon></iswc-button>
          <iswc-heading level="3">${r?n.infoGrupo:n.infoContacto}</iswc-heading>
          ${r&&a.soyAdmin?o`<iswc-button variant="plain compact" color="neutral" title=${n.editarGrupo} aria-label=${n.editarGrupo} oniswc-click=${()=>e(t,"av-chat-panel",{panel:"grupo-editar"})}><iswc-icon icon="mdi:pencil-outline"></iswc-icon></iswc-button>`:null}
        </header>
        <div class="cuerpo">
          <section class="heroe">
            <span class="foto grande" data-color=${String(a.color)}><iswc-avatar initials=${a.iniciales} image=${a.foto??""} label=${a.nombre}></iswc-avatar></span>
            <iswc-heading level="2">${a.nombre}</iswc-heading>
            <p class="estado">${r?`${a.miembros.length} ${n.integrantes}`:a.estado}</p>
            ${a.descripcion?o`<p class="descripcion">${a.descripcion}</p>`:null}
          </section>
          <section class="interruptores">
            <iswc-button variant=${a.silenciado?"soft":"plain"} color=${a.silenciado?"brand":"neutral"} oniswc-click=${()=>w({silenciado:!a.silenciado})}><iswc-icon slot="start" icon=${a.silenciado?"mdi:bell-off":"mdi:bell-outline"}></iswc-icon>${a.silenciado?n.activarSonido:n.silenciar}</iswc-button>
            <iswc-button variant=${a.fijado?"soft":"plain"} color=${a.fijado?"brand":"neutral"} oniswc-click=${()=>w({fijado:!a.fijado})}><iswc-icon slot="start" icon="mdi:pin-outline"></iswc-icon>${a.fijado?n.desfijarChat:n.fijarChat}</iswc-button>
            <iswc-button variant=${a.archivado?"soft":"plain"} color=${a.archivado?"brand":"neutral"} oniswc-click=${()=>w({archivado:!a.archivado})}><iswc-icon slot="start" icon="mdi:archive-outline"></iswc-icon>${a.archivado?n.desarchivar:n.archivar}</iswc-button>
          </section>
          <av-chat-tema class="tema"></av-chat-tema>
          <iswc-tab-group class="pestanas" active=${g} oniswc-tab-show=${i=>{t.__tab=i.detail?.name??g}}>
            <iswc-tab slot="nav" panel="multimedia">${n.multimedia} <small>${a.multimedia.length}</small></iswc-tab>
            <iswc-tab slot="nav" panel="archivos">${n.archivos} <small>${a.archivos.length}</small></iswc-tab>
            <iswc-tab slot="nav" panel="enlaces">${n.enlaces} <small>${a.enlaces.length}</small></iswc-tab>
            <iswc-tab slot="nav" panel="destacados">${n.destacados} <small>${a.destacados.length}</small></iswc-tab>
            <iswc-tab-panel name="multimedia">${D(a.multimedia)}</iswc-tab-panel>
            <iswc-tab-panel name="archivos">${G(a.archivos)}</iswc-tab-panel>
            <iswc-tab-panel name="enlaces">${_(a.enlaces)}</iswc-tab-panel>
            <iswc-tab-panel name="destacados">${z(a.destacados)}</iswc-tab-panel>
          </iswc-tab-group>
          ${r?o`
            <section class="integrantes">
              <iswc-heading level="4"><span>${a.miembros.length} ${n.integrantes}</span>
                ${a.soyAdmin?o`<iswc-button variant="soft compact" color="brand" pill oniswc-click=${()=>e(t,"av-chat-panel",{panel:"grupo-agregar"})}><iswc-icon slot="start" icon="mdi:account-plus-outline"></iswc-icon>${n.agregarIntegrantes}</iswc-button>`:null}
              </iswc-heading>
              <ul class="gente">
                ${a.miembros.map(i=>o`
                  <li>
                    <iswc-button class="persona" variant="row" color="neutral" ?disabled=${i.id===a.yo} onclick=${()=>e(t,"av-chat-directo",{iusuario:i.id})}>
                      <span class="foto" data-color=${String(i.color)}><iswc-avatar initials=${b(i.nombre)} image=${i.foto??""} label=${i.nombre}></iswc-avatar>${i.enLinea?o`<span class="presencia"></span>`:null}</span>
                      <span class="datos"><strong>${i.id===a.yo?`${i.nombre} (${n.tu})`:i.nombre}</strong><span>${i.detalle}</span></span>
                      ${i.rol==="admin"?o`<iswc-tag class="rol" color="brand" pill>${n.admin}</iswc-tag>`:null}
                    </iswc-button>
                    ${a.soyAdmin&&i.id!==a.yo?o`
                      <iswc-dropdown placement="bottom-end" oniswc-select=${c=>{let m=c.detail?.item?.value;m&&e(t,"av-chat-miembros",{accion:m,usuarios:[i.id]})}}>
                        <iswc-button slot="trigger" variant="plain compact" color="neutral" title=${n.menu} aria-label=${n.menu}><iswc-icon icon="mdi:dots-vertical"></iswc-icon></iswc-button>
                        ${i.rol==="admin"?o`<iswc-dropdown-item value="miembro"><iswc-icon slot="icon" icon="mdi:shield-off-outline"></iswc-icon>${n.quitarAdmin}</iswc-dropdown-item>`:o`<iswc-dropdown-item value="admin"><iswc-icon slot="icon" icon="mdi:shield-account-outline"></iswc-icon>${n.hacerAdmin}</iswc-dropdown-item>`}
                        <iswc-dropdown-item value="quitar" color="danger"><iswc-icon slot="icon" icon="mdi:account-remove-outline"></iswc-icon>${n.quitarDelGrupo}</iswc-dropdown-item>
                      </iswc-dropdown>`:null}
                  </li>`)}
              </ul>
              <iswc-button class="salir" variant="soft compact" color="danger" oniswc-click=${()=>e(t,"av-chat-miembros",{accion:"salir",usuarios:[]})}><iswc-icon slot="start" icon="mdi:exit-run"></iswc-icon>${n.salirDelGrupo}</iswc-button>
            </section>`:null}
        </div>
      </aside>
    `);let f=u.querySelector("av-chat-tema");f&&(f.props={tema:a.tema})});k("av-chat-info",R);
