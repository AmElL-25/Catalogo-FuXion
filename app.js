const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const soles=n=>"S/ "+(Number.isInteger(n)?n:n.toFixed(2));
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const waLink=t=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
let carrito={}; try{carrito=JSON.parse(localStorage.getItem("yoss-carrito")||"{}")}catch(e){carrito={}}
// carrito: {id:{cant, nota}}
let catActiva=-1;
let vistaLinea=-1; // -1 = inicio/catálogo general · 0-5 = página temática de la línea
const LINEA_SLUGS=["sistema-base","inmunologica","control-de-peso","anti-edad","vigor-mental","sport-pro-edition"];
const LINEA_DESC=[
 "Bebidas funcionales, fibras, proteínas y minis para tu rutina de todos los días, en presentaciones para la casa y para llevar.",
 "Tés y cafés con ganoderma y la línea de defensas del catálogo, en sticks y sobres listos para preparar.",
 "Tés, cafés, proteínas y programas de 14 días, con opciones mini para empezar de a pocos.",
 "La línea más delicada del catálogo: bebidas en sticks para tu rutina de cuidado personal, mañana y noche.",
 "Enfoque, memoria, descanso y energía mental: la línea Vigor Mental junto a Limitlex, en sticks, spray y snacks.",
 "Antes, durante y después de entrenar: bebidas sport y proteínas Pro Edition, en caja, mini y pote."
];
const guardar=()=>localStorage.setItem("yoss-carrito",JSON.stringify(carrito));
const unidades=()=>Object.values(carrito).reduce((a,i)=>a+i.cant,0);
const total=()=>Object.entries(carrito).reduce((a,[id,i])=>a+PRODUCTOS[id].precio*i.cant,0);
// Imágenes referenciales (referenciales.js, otro agente): siempre con respaldo a la foto exacta
const refImg=p=>(typeof REFERENCIALES!=="undefined" && REFERENCIALES[p.id]) || p.img;
const lineaImg=i=>(typeof LINEA_IMG!=="undefined" && LINEA_IMG[i]) || (PRODUCTOS.find(p=>p.cat===i)||{}).img || "";
const respaldo=p=>`onerror="this.onerror=null;this.src='${p.img}'"`;
// Foto exacta limpia/recortada (encuadres.js) cuando la de la referencia trae defectos
// o la presentación vendida se ve diminuta; si no, la foto de la referencia.
const fotoProd=p=>(typeof FOTO_EXACTA!=="undefined" && FOTO_EXACTA[p.id]) || p.img;
const esMarco=p=>typeof REF_MARCO!=="undefined" && REF_MARCO.includes(p.id);
const icoFlecha='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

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
  return `<article class="card" data-linea="${p.cat}">
    <div class="card-foto" data-ver="${p.id}" role="button" tabindex="0" aria-label="Ver ${esc(p.nombre)}">
      <img src="${fotoProd(p)}" alt="${esc(p.nombre)}" loading="lazy" decoding="async">
      <span class="card-ver">Ver producto</span>
    </div>
    <div class="body"><span class="marca">${esc(p.categoria)}</span>
    <h3 data-ver="${p.id}">${esc(p.nombre)}</h3>
    <p class="pres">${esc(p.presentacion)}</p>
    <div class="precio"><small>PRECIO</small>${soles(p.precio)}</div>${control(p)}</div></article>`;
}
function pintarLineas(){
  $("#lineasGrid").innerHTML=CATEGORIAS.map((c,i)=>{
    const n=PRODUCTOS.filter(p=>p.cat===i).length;
    const primero=PRODUCTOS.find(p=>p.cat===i);
    return `<button class="linea-card" data-linea="${i}" data-ir-linea="${i}" aria-label="Ver ${esc(c)}, ${n} productos">
      <img src="${lineaImg(i)}" alt="" loading="lazy" decoding="async" ${primero?respaldo(primero):""}>
      <span class="linea-txt"><span class="linea-cuerpo"><h3>${esc(c)}</h3><small class="linea-n">${n} productos</small></span>
      <span class="linea-flecha">${icoFlecha}</span></span></button>`;
  }).join("");
}
function pintarChips(){
  const conteos=CATEGORIAS.map((_,i)=>PRODUCTOS.filter(p=>p.cat===i).length);
  $("#chips").innerHTML=`<button class="chip ${vistaLinea===-1?"activa":""}" data-cat="-1"><i></i>Todos <small>${PRODUCTOS.length}</small></button>`+
    CATEGORIAS.map((c,i)=>`<button class="chip ${vistaLinea===i?"activa":""}" data-linea="${i}" data-cat="${i}"><i></i>${esc(c)} <small>${conteos[i]}</small></button>`).join("");
}
function pintar(){
  pintarChips();
  const texto=$("#q").value.trim(), q=norm(texto), orden=$("#orden").value;
  let lista=PRODUCTOS.filter(p=>(vistaLinea===-1||p.cat===vistaLinea)&&(!q||norm(p.nombre+" "+p.presentacion+" "+p.categoria).includes(q)));
  $("#conteo").textContent=lista.length?(vistaLinea===-1?`Mostrando ${lista.length} de ${PRODUCTOS.length} productos`:`${lista.length} producto${lista.length===1?"":"s"} en esta línea`):"Sin resultados";
  // Buscando en la portada, las tarjetas de línea se apartan: los resultados
  // quedan de inmediato bajo el buscador, sin bajar media pantalla.
  document.body.classList.toggle("buscando",!!q&&vistaLinea===-1);
  const cab=$("#resultadosCab");
  if(q){
    cab.hidden=false;
    cab.innerHTML=`<div class="resultados-cab">
      <div><h2>Resultados para “${esc(texto)}”</h2>
      <p>${lista.length} producto${lista.length===1?"":"s"} ${vistaLinea===-1?"en todo el catálogo":"en "+esc(CATEGORIAS[vistaLinea])}</p></div>
      <button class="btn suave" data-limpiar-busqueda>Limpiar búsqueda${vistaLinea===-1?" · Ver todos":""}</button></div>`;
  }else if(vistaLinea===-1&&orden!=="rec"){
    cab.hidden=false;
    cab.innerHTML=`<div class="resultados-cab">
      <div><h2>Todos los productos</h2>
      <p>Ordenados por ${orden==="menor"?"menor":"mayor"} precio</p></div>
      <button class="btn suave" data-por-lineas>Ver por líneas</button></div>`;
  }else{cab.hidden=true;cab.innerHTML="";}
  $("#sinResultados").hidden=lista.length>0;
  if(orden!=="rec") lista=[...lista].sort((a,b)=>orden==="menor"?a.precio-b.precio:b.precio-a.precio);
  if(vistaLinea!==-1||orden!=="rec"||q){
    $("#catalogo").innerHTML=lista.length?`<section class="cat"><div class="grid">${lista.map(tarjeta).join("")}</div></section>`:"";
    return;
  }
  $("#catalogo").innerHTML=CATEGORIAS.map((c,i)=>{
    const items=lista.filter(p=>p.cat===i); if(!items.length) return "";
    return `<section class="cat" data-linea="${i}">
      <div class="cat-cab"><img src="${lineaImg(i)}" alt="" loading="lazy" decoding="async" ${respaldo(items[0])}>
        <div class="cat-cab-txt"><small>Bienestar y nutrición</small><h2>${esc(c)}</h2>
        <p>${items.length} producto${items.length===1?"":"s"} · precios en soles</p></div>
        <button class="cat-ir" data-ir-linea="${i}">Ver estos ${icoFlecha}</button>
        <div class="cat-n"><strong>${items.length}</strong><span>Productos</span></div>
      </div><div class="grid">${items.map(tarjeta).join("")}</div></section>`;
  }).join("");
}
// ---- Páginas temáticas por línea (?linea=slug) ----
function pintarVistaLinea(){
  const v=$("#vistaLinea");
  if(vistaLinea===-1){v.hidden=true;v.innerHTML="";return;}
  const i=vistaLinea, n=PRODUCTOS.filter(p=>p.cat===i).length;
  v.hidden=false; v.dataset.linea=i;
  v.innerHTML=`<div class="linea-hero">
    <div class="linea-hero-txt">
      <button class="volver" data-volver><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg> Volver al catálogo</button>
      <p class="kicker">Catálogo de Yoss · Línea ${i+1} de 6</p>
      <h1>${esc(CATEGORIAS[i])}</h1>
      <p class="linea-desc">${LINEA_DESC[i]}</p>
    </div>
    <div class="linea-hero-foto"><img src="${lineaImg(i)}" alt="${esc(CATEGORIAS[i])}"></div>
  </div>`;
}
function aplicarVista(){
  const enLinea=vistaLinea!==-1;
  document.body.classList.toggle("en-linea",enLinea);
  if(enLinea) document.body.dataset.vista=vistaLinea; else delete document.body.dataset.vista;
  ["heroSec","franjaSec","lineas","pasosSec"].forEach(id=>{const el=document.getElementById(id); if(el) el.hidden=enLinea;});
  // Un solo buscador: en la portada vive a la izquierda de ¿Qué buscas?,
  // en una línea baja bajo su portada. Los chips solo existen en la línea,
  // para cambiar de línea sin volver; en la portada navegan las tarjetas.
  (enLinea?$("#herramientasLinea"):document.querySelector(".busca-izq")).appendChild($("#herramientas"));
  $("#cambiarLinea").hidden=!enLinea;
  $("#verTodos").hidden=enLinea;
  $("#q").placeholder=enLinea?`Buscar en ${CATEGORIAS[vistaLinea]}…`:"Buscar un producto… ej.: Prunex";
  pintarVistaLinea(); pintar();
}
function irLinea(i,empujar=true){
  vistaLinea=i; catActiva=i; $("#q").value="";
  if(empujar) history.pushState(null,"","?linea="+LINEA_SLUGS[i]);
  aplicarVista(); window.scrollTo({top:0,behavior:"instant"});
}
function irInicio(empujar=true,alCatalogo=false){
  vistaLinea=-1; catActiva=-1; $("#q").value="";
  if(empujar) history.pushState(null,"",location.pathname);
  aplicarVista();
  if(alCatalogo) $("#categorias").scrollIntoView({behavior:"smooth"}); else window.scrollTo({top:0,behavior:"instant"});
}
function actualizarBarra(){
  const u=unidades(), b=$("#badge");
  b.hidden=!u; b.textContent=u;
  const barra=$("#barraPedido");
  barra.hidden=!u; document.body.classList.toggle("con-pedido",!!u);
  if(u) barra.textContent=`Ver mi pedido · ${u} producto${u===1?"":"s"} · ${soles(total())}`;
}
// ---- Modales ----
function abrir(html,clase){
  const m=$("#modal");
  m.className="modal"+(clase?" "+clase:"");
  m.innerHTML=`<button class="cerrar" id="cerrar" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="modal-scroll">${html}</div>`;
  $("#overlay").hidden=false;document.body.style.overflow="hidden";
  m.querySelector(".modal-scroll").scrollTop=0;
  $("#cerrar").onclick=cerrar;
}
function cerrar(){$("#overlay").hidden=true;document.body.style.overflow="";
  const destino=vistaLinea===-1?location.pathname:"?linea="+LINEA_SLUGS[vistaLinea];
  if(location.search||vistaLinea!==-1) history.replaceState(null,"",destino);}
$("#overlay").addEventListener("click",e=>{if(e.target.id==="overlay")cerrar()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#overlay").hidden)cerrar()});

// Recomendaciones puntuales: misma línea, sin el propio ni su misma
// presentación base (Mini/pote/sabor), empezando después del producto
// en el orden de la línea para que no salgan siempre los mismos cuatro.
const baseProd=p=>norm(p.nombre.split("·")[0])
  .replace(/\bmini\b/g,"").replace(/vainilla y canela|chocolate con avellanas/g,"")
  .replace(/crema .*/,"").replace(/\bspray\b/g,"").replace(/\s+/g," ").trim();
function recomendados(p){
  const linea=PRODUCTOS.filter(x=>x.cat===p.cat);
  const i=linea.findIndex(x=>x.id===p.id);
  const orden=[...linea.slice(i+1),...linea.slice(0,i)];
  const vistas=new Set([baseProd(p)]), out=[];
  for(const x of orden){
    const b=baseProd(x);
    if(vistas.has(b)) continue;
    vistas.add(b); out.push(x);
    if(out.length===4) break;
  }
  return out;
}
function verProducto(p){
  history.replaceState(null,"",(vistaLinea===-1?"?":"?linea="+LINEA_SLUGS[vistaLinea]+"&")+"ver="+p.slug);
  let cant=carrito[p.id]?.cant||1;
  const rel=recomendados(p);
  const desc=descripcionDe(p);
  abrir(`<div data-linea="${p.cat}">
    <div class="detalle-top">
      <div class="detalle-hero${esMarco(p)?" marco":""}" data-prod="${p.id}">
        <img src="${refImg(p)}" alt="${esc(p.nombre)}" loading="eager" fetchpriority="high" decoding="async" ${respaldo(p)}>
        <span class="detalle-linea-tag">${esc(p.categoria)}</span>
        <figure class="detalle-exacta"><img src="${fotoProd(p)}" alt="Foto del producto ${esc(p.nombre)}">
          <figcaption>${esc(p.presentacion)}</figcaption></figure>
      </div>
      <div class="detalle-info">
        <span class="detalle-chip"><i></i>${esc(p.categoria)}</span>
        <h2>${esc(p.nombre)}</h2>
        <p class="detalle-pres">${esc(p.presentacion)}</p>
        ${desc?`<p class="detalle-desc">${esc(desc.corta)}</p>
        <button class="btn-mas" id="verMas" aria-expanded="false">Ver más detalles <span aria-hidden="true">▾</span></button>
        <div class="detalle-mas" id="masDetalles" hidden>
          ${desc.larga?`<p>${esc(desc.larga)}</p>`:""}
          ${desc.ingredientes?`<p><b>Ingredientes:</b> ${esc(desc.ingredientes)}</p>`:""}
          ${desc.uso?`<p><b>Cómo se usa:</b> ${esc(desc.uso)}</p>`:""}
          <p class="detalle-salud">Alimento funcional. No es un medicamento y no cura, trata ni previene enfermedades. Si estás en tratamiento, estás embarazada o tienes una condición de salud, consulta a tu médico. Revisa ingredientes y registro sanitario en el envase.</p>
        </div>`:""}
        <div class="detalle-precio"><strong>${soles(p.precio)}</strong><span>Precio en soles</span></div>
        <ul class="detalle-datos2">
          <li>Cajamarca · Envíos a nivel nacional</li>
          <li>Pedido por WhatsApp · Yape al confirmar</li>
        </ul>
        <label class="f">Comentario (opcional)<input id="notaProd" placeholder="Ej.: es para regalo, lo necesito esta semana…" value="${esc(carrito[p.id]?.nota||"")}"></label>
        <div class="cant-fila">
          <div class="stepper"><button id="mMenos" aria-label="Quitar uno">−</button><b id="mCant">${cant}</b><button id="mMas" aria-label="Agregar uno">+</button></div>
          <div class="subtotal"><small>Subtotal</small><strong id="mSub">${soles(p.precio*cant)}</strong></div>
        </div>
        <div class="detalle-acciones">
          <button class="agregar" id="mAgregar">Agregar al pedido</button>
          <button class="btn-enlace" id="compartir"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 5.9"/><path d="M14 10a5 5 0 0 0-7.1 0L4.5 12.4a5 5 0 0 0 7.1 7.1L13 18.1"/></svg><span>Copiar enlace</span></button>
        </div>
        <p class="detalle-nota">La foto grande es referencial; el producto que recibes es el de la tarjeta blanca. Disponibilidad y costo de envío se confirman por WhatsApp antes de pagar.</p>
      </div>
    </div>
    ${rel.length?`<div class="detalle-rel"><h3>Combina con <small>· ${esc(p.categoria)}</small></h3>
      <div class="rel">${rel.map(r=>`<article class="rel-card">
        <button class="rel-abrir" data-rel="${r.id}" aria-label="Ver ${esc(r.nombre)}">
          <span class="rel-foto"><img src="${fotoProd(r)}" alt="" loading="lazy"></span>
          <b>${esc(r.nombre.split("·")[0].trim())}</b>
          <small>${esc(r.nombre.split("·")[1]?.trim()||r.presentacion)}</small>
        </button>
        <div class="rel-pie"><span>${soles(r.precio)}</span>
          <button class="rel-add" data-rel-add="${r.id}" aria-label="Agregar ${esc(r.nombre)} al pedido">${carrito[r.id]?"✓":"+"}</button></div>
      </article>`).join("")}</div></div>`:""}
  </div>`,"detalle-modal");
  const upd=()=>{$("#mCant").textContent=cant;$("#mSub").textContent=soles(p.precio*cant)};
  $("#mMenos").onclick=()=>{cant=Math.max(1,cant-1);upd()};
  $("#mMas").onclick=()=>{cant++;upd()};
  $("#mAgregar").onclick=()=>{setCant(p.id,cant,$("#notaProd").value.trim());cerrar()};
  const vm=$("#verMas");
  if(vm) vm.onclick=()=>{const m=$("#masDetalles");m.hidden=!m.hidden;
    vm.setAttribute("aria-expanded",String(!m.hidden));
    vm.innerHTML=m.hidden?'Ver más detalles <span aria-hidden="true">▾</span>':'Ver menos <span aria-hidden="true">▴</span>';
    if(!m.hidden) m.scrollIntoView({block:"nearest",behavior:"smooth"});};
  $("#compartir").onclick=async e=>{const t=e.currentTarget.querySelector("span");try{await navigator.clipboard.writeText(location.href);t.textContent="¡Enlace copiado!"}catch(_){t.textContent=location.href}};
  document.querySelectorAll("[data-rel]").forEach(b=>b.onclick=()=>verProducto(PRODUCTOS[b.dataset.rel]));
  document.querySelectorAll("[data-rel-add]").forEach(b=>b.onclick=()=>{
    const id=+b.dataset.relAdd;
    setCant(id,(carrito[id]?.cant||0)+1);
    b.textContent="✓"; b.classList.add("ok");
  });
}
function verPagar(){
  abrir(`<div class="modal-cuerpo">
    <p class="kicker">Pago simple</p>
    <h2>Cómo <em>pagar</em></h2>
    <p class="muted">Pago solo por <strong>Yape</strong>, y recién después de que Yoss confirme tu pedido y el costo de envío por WhatsApp.</p>
    <div class="yape-card"><small>Yape</small>
      <div class="yape-num">${CONFIG.yape}</div>
      <p>Titular: <strong>${esc(CONFIG.yapeTitular)}</strong></p>
    </div>
    <ol class="pago-pasos">
      <li>Envía tu pedido por WhatsApp desde este catálogo.</li>
      <li>Yoss te confirma disponibilidad, envío y el total.</li>
      <li>Yapeas al número de arriba y le mandas la captura.</li>
    </ol>
    <div class="detalle-acciones">
      <button class="btn verde" id="copiarYape" style="width:100%">Copiar número de Yape</button>
      <a class="btn wa-btn" target="_blank" rel="noopener" href="${waLink(`Hola Yoss, ya pagué por Yape al ${CONFIG.yape} (${CONFIG.yapeTitular}). Te envío la captura de mi pedido.`)}">Ya pagué · Avisar por WhatsApp</a>
    </div>
    <p class="aviso" style="margin-top:18px">Precios al público en soles. El envío se calcula y se confirma antes de pagar; no se cobra ningún cargo no informado. Disponibilidad sujeta a confirmación.</p>
  </div>`);
  $("#copiarYape").onclick=async e=>{try{await navigator.clipboard.writeText(CONFIG.yape);e.target.textContent="¡Número copiado!"}catch(_){}};
}
function verCarrito(){
  if(!unidades()){abrir(`<div class="modal-cuerpo"><div class="vacio-modal">
    <span class="empty-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg></span>
    <h2>Tu pedido está <em>vacío</em></h2><p class="muted">Todavía no agregaste productos. Recorre las 6 líneas y elige los tuyos.</p>
    <button class="btn verde" style="margin-top:14px" onclick="document.querySelector('#cerrar').click()">Ver catálogo</button></div></div>`);return;}
  const items=Object.entries(carrito).map(([id,i])=>{const p=PRODUCTOS[id];return `<div class="item" data-linea="${p.cat}">
    <span class="item-foto"><img src="${fotoProd(p)}" alt=""></span><div class="info"><span class="marca">${esc(p.categoria).toUpperCase()}</span><h4>${esc(p.nombre)}</h4>
    <small class="muted">${esc(p.presentacion)}${i.nota?" · "+esc(i.nota):""}</small>
    <div class="stepper"><button data-cmenos="${id}" aria-label="Quitar uno">−</button><b>${i.cant}</b><button data-cmas="${id}" aria-label="Agregar uno">+</button></div>
    <button class="quitar" data-quitar="${id}">Quitar del pedido</button></div>
    <span class="item-precio">${soles(p.precio*i.cant)}</span></div>`}).join("");
  abrir(`<div class="modal-cuerpo"><p class="kicker">Catálogo de Yoss</p><h2>Tu <em>pedido</em></h2>
    <p class="muted" style="margin-top:0">${unidades()} producto${unidades()===1?"":"s"} · se envía por WhatsApp, sin cargos en línea.</p>${items}
    <fieldset><legend>¿Cómo lo recibes?</legend>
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
    <fieldset><legend>Tu nombre y tu WhatsApp</legend>
      <label class="f">Nombre *<input id="nombre" autocomplete="name"></label>
      <label class="f">WhatsApp *<input id="telefono" type="tel" autocomplete="tel" placeholder="9xx xxx xxx"></label>
      <label class="f">Nota (opcional)<textarea id="nota" rows="2" placeholder="Algo que Yoss deba saber de tu pedido"></textarea></label>
    </fieldset>
    <div class="total"><span>Subtotal</span><span>${soles(total())}</span></div>
    <div class="total grande"><span>Total (sin envío)</span><span>${soles(total())}</span></div>
    <p class="aviso">Precios al público en soles. El envío se calcula y se confirma antes de pagar; no se cobra ningún cargo no informado. Disponibilidad sujeta a confirmación. Pago por Yape ${CONFIG.yape} (${esc(CONFIG.yapeTitular)}) cuando Yoss confirme tu pedido.</p>
    <p class="privacidad">Usaremos tu nombre, WhatsApp y dirección solo para atender y entregar tu pedido. Puedes pedir acceso, corrección o eliminación escribiéndonos al WhatsApp.</p>
    <p class="error" id="error"></p>
    <button class="btn wa-btn" id="enviar" style="padding:18px;font-size:16px">Enviar por WhatsApp</button></div>`);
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
    let msg=`Hola Yoss, quiero hacer este pedido:\n\n${lineas.join("\n")}\n\nSubtotal: ${soles(total())}\nTotal sin envío: ${soles(total())}\n\nEntrega: ${entrega}`;
    if(entrega==="A domicilio"){
      msg+=`\nDirección: ${$("#direccion").value.trim()}`;
      if($("#referencia").value.trim()) msg+=`\nReferencia: ${$("#referencia").value.trim()}`;
      if($("#distrito").value.trim()) msg+=`\nDistrito/ciudad: ${$("#distrito").value.trim()}`;
    }
    msg+=`\n\nNombre: ${nombre}\nWhatsApp: ${tel}`;
    if($("#nota").value.trim()) msg+=`\nNota: ${$("#nota").value.trim()}`;
    msg+=`\n\nSé que el pago es por Yape ${CONFIG.yape} (${CONFIG.yapeTitular}) cuando me confirmes disponibilidad y costo de envío. Gracias.`;
    window.open(waLink(msg),"_blank");
  };
}

// ---- Cómo comprar (términos cortos) y Libro de Reclamaciones ----
function verComprar(){
  abrir(`<div class="modal-cuerpo">
    <p class="kicker">Simple y claro</p>
    <h2>Cómo <em>comprar</em></h2>
    <ol class="pago-pasos">
      <li><strong>Eliges</strong> tus productos aquí y los agregas a tu pedido.</li>
      <li><strong>Lo envías por WhatsApp</strong> con tu nombre. No pagas nada todavía.</li>
      <li><strong>Te confirmamos</strong> disponibilidad, costo de envío y el total antes de pagar. No se cobra ningún cargo no informado.</li>
      <li><strong>Pagas por Yape ${CONFIG.yape}</strong>, a nombre de ${esc(CONFIG.yapeTitular)}, y nos mandas la captura.</li>
      <li><strong>Lo recibes:</strong> recoges en Cajamarca o te lo enviamos a cualquier parte del Perú.</li>
    </ol>
    <div class="terminos">
      <p><b>Precios.</b> Precios al público en soles${CONFIG.preciosIncluyenImpuestos?", incluyen impuestos":""}. El envío se calcula y se confirma antes de pagar. Disponibilidad sujeta a confirmación.</p>
      <p><b>Producto original y sellado.</b> Recibes el producto en su envase original, cerrado, con su etiqueta y registro sanitario en el envase. La foto grande de cada ficha es referencial.</p>
      <p><b>Si algo sale mal.</b> Si tu producto llega dañado o no es el que pediste, escríbenos por WhatsApp apenas lo recibas, con una foto, y lo resolvemos contigo.</p>
      <p><b>Quién te vende.</b> Este es el catálogo personal de Yoselyn Núñez, a título personal, en Cajamarca, Perú. No es la página oficial de la marca de los productos ni habla en su nombre. WhatsApp ${esc(CONFIG.whatsappVisible)}.</p>
      <p><b>Salud.</b> Alimentos funcionales. No son medicamentos y no curan, tratan ni previenen enfermedades. Si estás en tratamiento, estás embarazada o tienes una condición de salud, consulta a tu médico.</p>
      <p><b>Tus datos.</b> Usaremos tu nombre, WhatsApp y dirección solo para atender y entregar tu pedido. Puedes pedir acceso, corrección o eliminación escribiéndonos al WhatsApp.</p>
    </div>
    <div class="detalle-acciones">
      <button class="btn verde" id="comprarVer" style="width:100%">Ver productos</button>
      <button class="btn suave" id="comprarLibro" style="width:100%">Libro de Reclamaciones</button>
    </div>
  </div>`);
  $("#comprarVer").onclick=()=>{cerrar();$("#categorias").scrollIntoView({behavior:"smooth"})};
  $("#comprarLibro").onclick=verReclamo;
}
function verReclamo(){
  abrir(`<div class="modal-cuerpo">
    <p class="kicker">Te escuchamos</p>
    <h2>Libro de <em>Reclamaciones</em></h2>
    <p class="muted">Cuéntanos qué pasó. Tu reclamo o queja llega directo al WhatsApp de Yoss, te confirmamos que lo recibimos y te respondemos por ese mismo medio. Guarda la conversación como constancia.</p>
    <fieldset><legend>¿Qué quieres registrar?</legend>
      <div class="radio">
        <label><input type="radio" name="tipoReclamo" value="Reclamo" checked> Reclamo<br><small class="muted">El producto o la entrega no fue como se ofreció</small></label>
        <label><input type="radio" name="tipoReclamo" value="Queja" > Queja<br><small class="muted">Disconformidad con la atención</small></label>
      </div>
    </fieldset>
    <fieldset><legend>Tus datos</legend>
      <label class="f">Nombre completo *<input id="rNombre" autocomplete="name"></label>
      <label class="f">WhatsApp o correo de contacto *<input id="rContacto" autocomplete="tel" placeholder="9xx xxx xxx"></label>
      <label class="f">Producto o pedido (si aplica)<input id="rProducto" placeholder="Ej.: Prunex1, pedido del martes"></label>
      <label class="f">¿Qué pasó? *<textarea id="rDetalle" rows="4" placeholder="Cuéntanos con tus palabras, y qué solución esperas"></textarea></label>
    </fieldset>
    <p class="privacidad">Usaremos estos datos solo para atender tu reclamo o queja. Puedes pedir acceso, corrección o eliminación escribiéndonos al WhatsApp.</p>
    <p class="error" id="rError"></p>
    <button class="btn wa-btn" id="rEnviar" style="padding:18px;font-size:16px">Enviar por WhatsApp</button>
  </div>`);
  $("#rEnviar").onclick=()=>{
    const nombre=$("#rNombre").value.trim(), contacto=$("#rContacto").value.trim(), detalle=$("#rDetalle").value.trim();
    const err=$("#rError");
    if(!nombre){err.textContent="Escribe tu nombre completo.";$("#rNombre").focus();return;}
    if(!contacto){err.textContent="Escribe un WhatsApp o correo para responderte.";$("#rContacto").focus();return;}
    if(!detalle){err.textContent="Cuéntanos qué pasó.";$("#rDetalle").focus();return;}
    const tipo=document.querySelector("input[name=tipoReclamo]:checked").value;
    const fecha=new Date().toLocaleString("es-PE",{dateStyle:"long",timeStyle:"short"});
    let msg=`LIBRO DE RECLAMACIONES — Catálogo personal de Yoselyn Núñez\n\nTipo: ${tipo}\nFecha: ${fecha}\nNombre: ${nombre}\nContacto: ${contacto}`;
    if($("#rProducto").value.trim()) msg+=`\nProducto o pedido: ${$("#rProducto").value.trim()}`;
    msg+=`\n\nDetalle:\n${detalle}\n\nPor favor, confirmen que lo recibieron y respóndanme por este medio.`;
    window.open(waLink(msg),"_blank");
  };
}
// Datos legales condicionales: solo se muestran si config.js los trae de verdad
(function(){
  const lineas=[];
  if(CONFIG.codigoEmprendedora) lineas.push(`Emprendedora Independiente${CONFIG.marcaAutorizada?" "+esc(CONFIG.marcaAutorizada):""} · Código ${esc(CONFIG.codigoEmprendedora)}`);
  if(CONFIG.ruc) lineas.push(`RUC ${esc(CONFIG.ruc)}`);
  if(CONFIG.correo) lineas.push(`<a href="mailto:${esc(CONFIG.correo)}">${esc(CONFIG.correo)}</a>`);
  if(CONFIG.replicadora) lineas.push(`<a href="${esc(CONFIG.replicadora)}" target="_blank" rel="noopener">Mi tienda replicadora oficial</a>`);
  if(lineas.length) $("#footerDatos").innerHTML="<p>"+lineas.join("<br>")+"</p>";
  if(CONFIG.preciosIncluyenImpuestos) $("#footerPrecios").textContent=$("#footerPrecios").textContent.replace("en soles.","en soles, incluyen impuestos.");
  // Dominio libre: canonical y compartir siguen el dominio que se esté usando,
  // sin ninguna URL fija en el código.
  const base=location.origin+location.pathname;
  const can=document.createElement("link"); can.rel="canonical"; can.href=base; document.head.appendChild(can);
  const og=document.createElement("meta"); og.setAttribute("property","og:url"); og.content=base; document.head.appendChild(og);
  const img=document.querySelector('meta[property="og:image"]'); if(img) img.content=new URL(img.getAttribute("content"),location.href).href;
})();

// ---- Eventos ----
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-add],[data-mas],[data-menos],[data-ver],[data-cat],[data-pagar],[data-comprar],[data-reclamo],[data-ir-linea],[data-volver],[data-limpiar-busqueda],[data-por-lineas]"); if(!t) return;
  if(t.hasAttribute("data-limpiar-busqueda")){$("#q").value="";pintar();return;}
  if(t.hasAttribute("data-por-lineas")){$("#orden").value="rec";pintar();return;}
  if(t.hasAttribute("data-volver")){irInicio(true,true);return;}
  if(t.dataset.irLinea!==undefined){irLinea(+t.dataset.irLinea);return;}
  if(t.hasAttribute("data-comprar")){e.preventDefault();verComprar();return;}
  if(t.hasAttribute("data-reclamo")){e.preventDefault();verReclamo();return;}
  if(t.dataset.pagar!==undefined&&t.hasAttribute("data-pagar")){e.preventDefault();verPagar();return;}
  if(t.dataset.cat!==undefined){const c=+t.dataset.cat; c===-1?irInicio(true,true):irLinea(c); return;}
  if(t.dataset.add!==undefined){setCant(+t.dataset.add,1);return;}
  if(t.dataset.mas!==undefined){setCant(+t.dataset.mas,carrito[t.dataset.mas].cant+1);return;}
  if(t.dataset.menos!==undefined){setCant(+t.dataset.menos,carrito[t.dataset.menos].cant-1);return;}
  if(t.dataset.ver!==undefined) verProducto(PRODUCTOS[t.dataset.ver]);
});
$("#q").addEventListener("input",()=>{if(vistaLinea===-1) catActiva=-1; pintar();});
$("#orden").addEventListener("change",pintar);
$("#limpiar").onclick=()=>{vistaLinea===-1?($("#q").value="",pintar()):irInicio(true,true)};
$("#verTodosN").textContent=`(${PRODUCTOS.length})`;
$("#verTodos").onclick=()=>{$("#q").value="";pintar();$("#categorias").scrollIntoView({behavior:"smooth"})};
$("#btnBuscar").onclick=()=>{(vistaLinea===-1?$("#lineas"):$("#categorias")).scrollIntoView({behavior:"smooth"});setTimeout(()=>$("#q").focus(),350)};
$("#btnCarrito").onclick=verCarrito;
$("#barraPedido").onclick=verCarrito;
const saludo=waLink("Hola Yoss, vi tu catálogo y quiero hacerte una consulta.");
$("#waHeader").href=saludo; $("#waFloat").href=saludo; $("#waHero").href=saludo;
$("#waContacto").href=saludo; $("#waContacto").textContent=CONFIG.whatsappVisible;
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches(".card-foto[data-ver]")){e.preventDefault();verProducto(PRODUCTOS[e.target.dataset.ver])}});
function desdeURL(){
  const par=new URLSearchParams(location.search);
  const li=LINEA_SLUGS.indexOf(par.get("linea"));
  vistaLinea=li; catActiva=li; aplicarVista();
  const slug=par.get("ver");
  if(slug){const p=PRODUCTOS.find(x=>x.slug===slug); if(p) verProducto(p);} else if(!$("#overlay").hidden) cerrar();
}
window.addEventListener("popstate",desdeURL);
pintarLineas(); desdeURL(); actualizarBarra();
// En una página de línea, Inicio/Líneas/Catálogo vuelven a la vista general
document.addEventListener("click",e=>{
  const a=e.target.closest('a[href="#inicio"],a[href="#lineas"],a[href="#categorias"]');
  if(!a||vistaLinea===-1) return;
  e.preventDefault();
  const destino=a.getAttribute("href");
  irInicio(true,false);
  if(destino!=="#inicio") setTimeout(()=>document.querySelector(destino)?.scrollIntoView({behavior:"smooth"}),30);
});
