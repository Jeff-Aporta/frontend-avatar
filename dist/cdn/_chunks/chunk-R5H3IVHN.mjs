import{b}from"./chunk-DJIGVK5X.mjs";import{ra as m,ta as p,ua as d,wa as g}from"./chunk-ANDF3KUL.mjs";var L=["todos","noleidos","grupos","directos"];function y(i,a){let s=b(),t=i.querySelector(".filas");if(!t)return;for(let e of i.querySelectorAll("[data-filtro]")){let v=e.dataset.filtro===a.filtro;e.setAttribute("variant",v?"soft":"plain"),e.setAttribute("color",v?"brand":"neutral"),e.setAttribute("aria-pressed",v?"true":"false")}let f=i.querySelector(".cabeza");f.dataset.archivados=a.archivados?"1":"0",i.querySelector(".titulo").textContent=a.archivados?s.archivados:a.titulo||s.chats;let w=i.querySelector(".archivados");w.hidden=a.archivados||a.cantidadArchivados===0,i.querySelector(".archivados-n").textContent=String(a.cantidadArchivados);let o=i.querySelector(".conexion");o.hidden=a.conexion==="conectado",o.dataset.estado=a.conexion,o.querySelector("span").textContent=a.conexion==="conectando"?s.conectando:s.desconectado;let c=i.querySelector(".buscador");(c.value??"")!==a.q&&!c.matches(":focus-within")&&(c.value=a.q);let n=new Map;for(let e of[...t.children])n.set(e.dataset.id??"",e);a.chats.forEach((e,v)=>{let u=n.get(e.id);u||(u=document.createElement("av-chat-item"),u.dataset.id=e.id,u.setAttribute("role","option")),n.delete(e.id),u.props={chat:e,activo:e.id===a.activo},u.setAttribute("aria-selected",e.id===a.activo?"true":"false"),t.children[v]!==u&&t.insertBefore(u,t.children[v]??null)});for(let e of n.values())e.remove();let l=[...t.children],r=l.find(e=>e===i.activeElement)??l.find(e=>e.dataset.id===a.activo)??l[0];for(let e of l)e.tabIndex=e===r?0:-1;let h=i.querySelector(".vacio");h.hidden=a.chats.length>0||a.cargando,h.querySelector("strong").textContent=a.q?s.sinResultados:a.archivados?s.sinElementos:s.sinChats,h.querySelector("span").textContent=a.q||a.archivados?"":s.sinChatsTexto,i.querySelector(".esqueletos").hidden=!(a.cargando&&a.chats.length===0)}var q=g(new URL("js/components/chat/av-chat-lista.min.mjs",new URL("../",import.meta.url)).href,"av-chat-lista",{chats:[],activo:null,filtro:"todos",q:"",archivados:!1,cantidadArchivados:0,conexion:"conectado",titulo:"",cargando:!1},(i,a,s)=>{let t=b(),f={todos:t.todos,noleidos:t.noLeidos,grupos:t.grupos,directos:t.directos},w=o=>{let c=o,n=[...i.querySelectorAll(".filas > av-chat-item")],l=n.indexOf(i.activeElement),r;if(c.key==="ArrowDown")r=n[Math.min(n.length-1,l+1)];else if(c.key==="ArrowUp")r=n[Math.max(0,l-1)];else if(c.key==="Home")r=n[0];else if(c.key==="End")r=n[n.length-1];else if((c.key==="Enter"||c.key===" ")&&l>=0&&c.target===n[l]){c.preventDefault(),d(s,"av-chat-abrir",{icanal:n[l].dataset.id});return}else return;if(c.preventDefault(),!!r){for(let h of n)h.tabIndex=-1;r.tabIndex=0,r.focus()}};i.append(m`
      <nav class="lista" part="lista" aria-label=${t.chats}>
        <header class="cabeza" part="cabeza">
          <iswc-button class="atras" variant="plain compact" color="neutral" title=${t.volverChats} aria-label=${t.volverChats} oniswc-click=${()=>d(s,"av-chat-lista-filtro",{archivados:!1})}><iswc-icon icon="mdi:arrow-left"></iswc-icon></iswc-button>
          <iswc-heading class="titulo" level="2"></iswc-heading>
          <span class="acciones">
            <iswc-button variant="plain compact" color="neutral" title=${t.buscarMensajes} aria-label=${t.buscarMensajes} oniswc-click=${()=>d(s,"av-chat-panel",{panel:"busqueda"})}><iswc-icon icon="mdi:text-search"></iswc-icon></iswc-button>
            <iswc-button variant="plain compact" color="neutral" title=${t.nuevoGrupo} aria-label=${t.nuevoGrupo} oniswc-click=${()=>d(s,"av-chat-panel",{panel:"grupo"})}><iswc-icon icon="mdi:account-multiple-plus-outline"></iswc-icon></iswc-button>
            <iswc-button class="nuevo" variant="soft compact" color="brand" title=${t.nuevoChat} aria-label=${t.nuevoChat} oniswc-click=${()=>d(s,"av-chat-panel",{panel:"nuevo"})}><iswc-icon icon="mdi:message-plus-outline"></iswc-icon></iswc-button>
          </span>
        </header>
        <div class="conexion" role="status" hidden><iswc-spinner></iswc-spinner><span></span></div>
        <div class="herramientas">
          <iswc-input class="buscador" type="search" clearable placeholder=${t.buscarChats} aria-label=${t.buscarChats}
            oniswc-input=${o=>d(s,"av-chat-lista-filtro",{q:o.currentTarget.value??""})}>
            <iswc-icon slot="start" icon="mdi:magnify"></iswc-icon>
          </iswc-input>
          <div class="filtros" role="group" aria-label=${t.todos}>
            ${L.map(o=>m`<iswc-button pill data-filtro=${o} variant="plain compact" color="neutral" oniswc-click=${()=>d(s,"av-chat-lista-filtro",{filtro:o})}>${f[o]}</iswc-button>`)}
          </div>
        </div>
        <iswc-button class="archivados" variant="row" color="neutral" hidden onclick=${()=>d(s,"av-chat-lista-filtro",{archivados:!0})}>
          <iswc-icon icon="mdi:archive-outline"></iswc-icon><span class="archivados-t">${t.archivados}</span><span class="archivados-n"></span>
        </iswc-button>
        <div class="filas" part="filas" role="listbox" aria-label=${t.chats} onkeydown=${w}></div>
        <div class="esqueletos" hidden>${[1,2,3,4,5].map(()=>m`<iswc-skeleton class="esqueleto"></iswc-skeleton>`)}</div>
        <div class="vacio" hidden><iswc-icon icon="mdi:chat-processing-outline"></iswc-icon><strong></strong><span></span></div>
      </nav>
    `),y(i,a)},(i,a)=>i.querySelector(".filas")?(y(i,a),!0):!1);p("av-chat-lista",q);
