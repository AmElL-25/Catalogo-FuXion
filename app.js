const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const soles=n=>"S/ "+(Number.isInteger(n)?n:n.toFixed(2));
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const waLink=t=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
let carrito={}; try{carrito=JSON.parse(localStorage.getItem("yoss-carrito")||"{}")}catch(e){carrito={}}
// carrito: {id:{cant, nota}}
let catActiva=-1;
const guardar=()=>localStorage.setItem("yoss-carrito",JSON.stringify(carrito));
const unidades=()=>Object.values(carrito).reduce((a,i)=>a+i.cant,0);
const total=()=>Object.entries(carrito).reduce((a,[id,i])=>a+PRODUCTOS[id].precio*i.cant,0);

function setCant(id,cant,nota){
  if(cant<=0) delete carrito[id];
  else carrito[id]={cant,nota:nota!==undefined?nota:(carrito[id]?.nota||"")};
  guardar(); pintar(); actualizarBarra();
}
function control(p){
  const c=carrito[p.id]?.cant||0;
  if(!c) return `<button class="agregar" data-add="${p.id}">Agregar</button>`;
  return `<div class="stepper"><button data-menos="${p.id}" aria-label="Quitar uno">−</button><b>${c}</b><button data-mas="${p.id}" aria-label="Agregar uno">+</button></div>`;
}
function tarjeta(p){
  return `<article class="card">
    <img src="${p.img}" alt="${esc(p.nombre)}" loading="lazy" data-ver="${p.id}">
    <div class="body"><span class="marca">FUXION</span>
    <h3 data-ver="${p.id}">${esc(p.nombre)}</h3>
    <p class="pres">${esc(p.presentacion)}</p>
    <div class="precio">${soles(p.precio)}</div>${control(p)}</div></article>`;
}
function pintarChips(){
  const conteos=CATEGORIAS.map((_,i)=>PRODUCTOS.filter(p=>p.cat===i).length);
  $("#chips").innerHTML=`<button class="chip ${catActiva===-1?"activa":""}" data-cat="-1">Todos <small>${PRODUCTOS.length}</small></button>`+
    CATEGORIAS.map((c,i)=>`<button class="chip ${catActiva===i?"activa":""}" data-cat="${i}">${esc(c)} <small>${conteos[i]}</small></button>`).join("");
}
function pintar(){
  pintarChips();
  const q=norm($("#q").value.trim()), orden=$("#orden").value;
  let lista=PRODUCTOS.filter(p=>(catActiva===-1||p.cat===catActiva)&&(!q||norm(p.nombre+" "+p.presentacion+" "+p.categoria).includes(q)));
  $("#conteo").textContent=`${lista.length} producto${lista.length===1?"":"s"}`;
  $("#sinResultados").hidden=lista.length>0;
  if(orden!=="rec"){
    lista=[...lista].sort((a,b)=>orden==="menor"?a.precio-b.precio:b.precio-a.precio);
    $("#catalogo").innerHTML=lista.length?`<section class="cat"><div class="grid">${lista.map(tarjeta).join("")}</div></section>`:"";
    return;
  }
  $("#catalogo").innerHTML=CATEGORIAS.map((c,i)=>{
    const items=lista.filter(p=>p.cat===i); if(!items.length) return "";
    return `<section class="cat"><h2>FuXion · ${esc(c)}</h2><p class="n">${items.length} productos</p><div class="grid">${items.map(tarjeta).join("")}</div></section>`;
  }).join("");
}
function actualizarBarra(){
  const u=unidades(), b=$("#badge");
  b.hidden=!u; b.textContent=u;
  const barra=$("#barraPedido");
  barra.hidden=!u;
  if(u) barra.textContent=`Ver pedido · ${u} producto${u===1?"":"s"} · ${soles(total())}`;
}
// ---- Modales ----
function abrir(html){$("#modal").innerHTML=`<button class="cerrar" id="cerrar" aria-label="Cerrar">✕</button>`+html;$("#overlay").hidden=false;document.body.style.overflow="hidden";$("#cerrar").onclick=cerrar;}
function cerrar(){$("#overlay").hidden=true;document.body.style.overflow="";if(location.search)history.replaceState(null,"",location.pathname);}
$("#overlay").addEventListener("click",e=>{if(e.target.id==="overlay")cerrar()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#overlay").hidden)cerrar()});

function verProducto(p){
  history.replaceState(null,"","?ver="+p.slug);
  let cant=carrito[p.id]?.cant||1;
  const rel=PRODUCTOS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
  abrir(`<img class="hero-img" src="${p.img}" alt="${esc(p.nombre)}">
    <p class="marca" style="margin-top:16px">FUXION · ${esc(p.categoria).toUpperCase()}</p>
    <h2 style="margin:6px 0">${esc(p.nombre)}</h2>
    <p class="muted">${esc(p.presentacion)}</p>
    <div class="precio" style="font-size:28px">${soles(p.precio)}</div>
    <label class="f">Comentario (opcional)<input id="notaProd" placeholder="Ej.: es para regalo, lo necesito esta semana…" value="${esc(carrito[p.id]?.nota||"")}"></label>
    <div class="stepper" style="max-width:200px;margin:14px 0"><button id="mMenos">−</button><b id="mCant">${cant}</b><button id="mMas">+</button></div>
    <p>Subtotal: <strong id="mSub">${soles(p.precio*cant)}</strong></p>
    <button class="btn verde" id="mAgregar" style="width:100%">Agregar al pedido</button>
    <p style="text-align:center"><button class="quitar" id="compartir" style="color:#145c3a">Copiar enlace de este producto</button></p>
    <h3>De la misma línea</h3><div class="rel">${rel.map(r=>`<button data-rel="${r.id}"><img src="${r.img}" alt="">${esc(r.nombre)}<br><strong>${soles(r.precio)}</strong></button>`).join("")}</div>`);
  const upd=()=>{$("#mCant").textContent=cant;$("#mSub").textContent=soles(p.precio*cant)};
  $("#mMenos").onclick=()=>{cant=Math.max(1,cant-1);upd()};
  $("#mMas").onclick=()=>{cant++;upd()};
  $("#mAgregar").onclick=()=>{setCant(p.id,cant,$("#notaProd").value.trim());cerrar()};
  $("#compartir").onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent="¡Enlace copiado!"}catch(_){e.target.textContent=location.href}};
  document.querySelectorAll("[data-rel]").forEach(b=>b.onclick=()=>verProducto(PRODUCTOS[b.dataset.rel]));
}
function verPagar(){
  abrir(`<h2>Cómo pagar</h2>
    <p>Pago solo por <strong>Yape</strong>, después de que Yoss confirme tu pedido y el costo de envío por WhatsApp.</p>
    <div class="yape-num">${CONFIG.yape}</div>
    <p style="text-align:center">Titular: <strong>${esc(CONFIG.yapeTitular)}</strong></p>
    <button class="btn verde" id="copiarYape" style="width:100%">Copiar número</button>
    <p></p>
    <a class="btn wa-btn" target="_blank" rel="noopener" href="${waLink(`Hola Yoss, ya pagué por Yape al ${CONFIG.yape} (${CONFIG.yapeTitular}). Te envío la captura de mi pedido FuXion.`)}">Ya pagué · Avisar por WhatsApp</a>
    <p class="aviso">Precios en soles (S/). Disponibilidad y costo de envío sujetos a confirmación por WhatsApp. No se realiza ningún cargo en línea.</p>`);
  $("#copiarYape").onclick=async e=>{try{await navigator.clipboard.writeText(CONFIG.yape);e.target.textContent="¡Número copiado!"}catch(_){}};
}
function verCarrito(){
  if(!unidades()){abrir(`<h2>Tu pedido</h2><p class="muted">Todavía no agregaste productos.</p><button class="btn verde" onclick="document.querySelector('#cerrar').click()">Ver catálogo</button>`);return;}
  const items=Object.entries(carrito).map(([id,i])=>{const p=PRODUCTOS[id];return `<div class="item">
    <img src="${p.img}" alt=""><div class="info"><h4>${esc(p.nombre)}</h4>
    <small class="muted">${esc(p.presentacion)}${i.nota?" · "+esc(i.nota):""}</small>
    <div class="stepper" style="max-width:150px;margin-top:8px"><button data-cmenos="${id}">−</button><b>${i.cant}</b><button data-cmas="${id}">+</button></div>
    <button class="quitar" data-quitar="${id}">Quitar</button></div>
    <strong>${soles(p.precio*i.cant)}</strong></div>`}).join("");
  abrir(`<h2>Tu pedido</h2>${items}
    <fieldset><legend>Entrega</legend>
      <div class="radio">
        <label><input type="radio" name="entrega" value="Recoger en Cajamarca" checked> Recoger<br><small class="muted">Cajamarca</small></label>
        <label><input type="radio" name="entrega" value="A domicilio"> A domicilio<br><small class="muted">Envíos a nivel nacional</small></label>
      </div>
      <div id="dirBox" hidden>
        <label class="f">Dirección *<input id="direccion" placeholder="Calle, número, urbanización"></label>
        <label class="f">Referencia<input id="referencia" placeholder="Ej.: frente al parque"></label>
        <label class="f">Distrito / ciudad<input id="distrito" placeholder="Ej.: Cajamarca, Trujillo, Lima…"></label>
      </div>
    </fieldset>
    <fieldset><legend>Tus datos</legend>
      <label class="f">Nombre *<input id="nombre" autocomplete="name"></label>
      <label class="f">WhatsApp *<input id="telefono" type="tel" autocomplete="tel" placeholder="9xx xxx xxx"></label>
      <label class="f">Correo (opcional)<input id="correo" type="email" autocomplete="email"></label>
      <label class="f">Nota (opcional)<textarea id="nota" rows="2" placeholder="Algo que Yoss deba saber de tu pedido"></textarea></label>
    </fieldset>
    <div class="total"><span>Subtotal</span><span>${soles(total())}</span></div>
    <div class="total" style="border-top:1px solid #e7eee7"><span>Total (sin envío)</span><span>${soles(total())}</span></div>
    <p class="aviso">Precios en soles (S/). Disponibilidad y envío sujetos a confirmación por WhatsApp. No se realiza ningún cargo en línea. Pago por Yape ${CONFIG.yape} (${esc(CONFIG.yapeTitular)}) cuando Yoss confirme tu pedido.</p>
    <p class="error" id="error"></p>
    <button class="btn wa-btn" id="enviar">Enviar pedido por WhatsApp</button>`);
  document.querySelectorAll("[data-cmas]").forEach(b=>b.onclick=()=>{setCant(+b.dataset.cmas,carrito[b.dataset.cmas].cant+1);verCarrito()});
  document.querySelectorAll("[data-cmenos]").forEach(b=>b.onclick=()=>{setCant(+b.dataset.cmenos,carrito[b.dataset.cmenos].cant-1);verCarrito()});
  document.querySelectorAll("[data-quitar]").forEach(b=>b.onclick=()=>{setCant(+b.dataset.quitar,0);verCarrito()});
  document.querySelectorAll("input[name=entrega]").forEach(r=>r.onchange=()=>{$("#dirBox").hidden=document.querySelector("input[name=entrega]:checked").value!=="A domicilio"});
  $("#enviar").onclick=()=>{
    const entrega=document.querySelector("input[name=entrega]:checked").value;
    const nombre=$("#nombre").value.trim(), tel=$("#telefono").value.trim();
    const err=$("#error");
    if(entrega==="A domicilio"&&!$("#direccion").value.trim()){err.textContent="Escribe la dirección de entrega.";$("#direccion").focus();return;}
    if(!nombre){err.textContent="Escribe tu nombre.";$("#nombre").focus();return;}
    if(tel.replace(/\D/g,"").length<9){err.textContent="Escribe un WhatsApp válido.";$("#telefono").focus();return;}
    const lineas=Object.entries(carrito).map(([id,i])=>{const p=PRODUCTOS[id];
      return `• ${i.cant} x ${p.nombre} (${p.presentacion}) — ${soles(p.precio*i.cant)}${i.nota?"\n  Nota: "+i.nota:""}`});
    let msg=`Hola Yoss, quiero hacer este pedido FuXion:\n\n${lineas.join("\n")}\n\nSubtotal: ${soles(total())}\nTotal sin envío: ${soles(total())}\n\nEntrega: ${entrega}`;
    if(entrega==="A domicilio"){
      msg+=`\nDirección: ${$("#direccion").value.trim()}`;
      if($("#referencia").value.trim()) msg+=`\nReferencia: ${$("#referencia").value.trim()}`;
      if($("#distrito").value.trim()) msg+=`\nDistrito/ciudad: ${$("#distrito").value.trim()}`;
    }
    msg+=`\n\nNombre: ${nombre}\nWhatsApp: ${tel}`;
    if($("#correo").value.trim()) msg+=`\nCorreo: ${$("#correo").value.trim()}`;
    if($("#nota").value.trim()) msg+=`\nNota: ${$("#nota").value.trim()}`;
    msg+=`\n\nSé que el pago es por Yape ${CONFIG.yape} (${CONFIG.yapeTitular}) cuando me confirmes disponibilidad y costo de envío. Gracias.`;
    window.open(waLink(msg),"_blank");
  };
}
// ---- Eventos ----
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-add],[data-mas],[data-menos],[data-ver],[data-cat],[data-pagar]"); if(!t) return;
  if(t.dataset.pagar!==undefined&&t.hasAttribute("data-pagar")){e.preventDefault();verPagar();return;}
  if(t.dataset.cat!==undefined){catActiva=+t.dataset.cat;pintar();return;}
  if(t.dataset.add!==undefined){setCant(+t.dataset.add,1);return;}
  if(t.dataset.mas!==undefined){setCant(+t.dataset.mas,carrito[t.dataset.mas].cant+1);return;}
  if(t.dataset.menos!==undefined){setCant(+t.dataset.menos,carrito[t.dataset.menos].cant-1);return;}
  if(t.dataset.ver!==undefined) verProducto(PRODUCTOS[t.dataset.ver]);
});
$("#q").addEventListener("input",pintar);
$("#orden").addEventListener("change",pintar);
$("#limpiar").onclick=()=>{$("#q").value="";catActiva=-1;pintar()};
$("#btnBuscar").onclick=()=>{$("#categorias").scrollIntoView({behavior:"smooth"});setTimeout(()=>$("#q").focus(),350)};
$("#btnCarrito").onclick=verCarrito;
$("#barraPedido").onclick=verCarrito;
const saludo=waLink("Hola Yoss, vi tu catálogo FuXion y quiero hacerte una consulta.");
$("#waHeader").href=saludo; $("#waFloat").href=saludo; $("#waHero").href=saludo;
$("#waContacto").href=saludo; $("#waContacto").textContent=CONFIG.whatsappVisible;
pintar(); actualizarBarra();
const slug=new URLSearchParams(location.search).get("ver");
if(slug){const p=PRODUCTOS.find(x=>x.slug===slug); if(p) verProducto(p);}
