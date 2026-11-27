/* Jugos La Base — js/app.js
   Menú, carrito, ventana de producto, Especiales y panel Admin.
   IMPORTANTE: la página lee el menú DE AQUÍ (arreglos JUICES, SALADS y SPECIALS
   abajo), NO lee menu.json. menu.json es solo una copia de consulta/exportación.
   Para cambiar un precio o un producto y que se vea en la página, cámbialo AQUÍ
   y también en menu.json para que no se desfasen.
   La clave del Admin está en una sola línea más abajo, marcada como
   CLAVE DEL ADMINISTRADOR — CÁMBIALA AQUÍ. */

/* ========== DATA ========== */
let JUICES=[
 {id:'verde',name:'Verde Clásico',cat:'verdes',tag:'El favorito',img:'assets/jugo-verde-clasico.jpg',alt:'Vaso de jugo verde con espinaca y manzana verde',ingredients:'Espinaca, manzana verde, pepino, apio, perejil, limón y jengibre',benefit:'Ideal para empezar el día ligero y con fibra.',p500:55,p1000:85},
 {id:'naranja',name:'Naranja Pura',cat:'citricos',tag:'Clásico',img:'assets/jugo-naranja.jpg',alt:'Vaso de jugo de naranja recién exprimido con naranjas',ingredients:'100% naranja Valencia recién exprimida, sin agua ni azúcar añadida',benefit:'Vitamina C directa, tal cual sale de la fruta.',p500:45,p1000:70},
 {id:'mandarina',name:'Mandarina de Temporada',cat:'citricos',tag:'De temporada',img:'assets/jugo-mandarina.webp',alt:'Jugo de mandarina con mandarinas frescas alrededor',ingredients:'Mandarina de temporada y un toque de limón para realzar el sabor',benefit:'Dulce natural y muy aromática. Hasta agotar temporada.',p500:50,p1000:78},
 {id:'antigripal',name:'Antigripal La Base',cat:'especiales',tag:'Refuerzo',img:'assets/jugo-antigripal.jpg',alt:'Bebida antigripal con jengibre, limón y miel',ingredients:'Naranja, guayaba, piña, jengibre, cúrcuma, limón y miel de abeja',benefit:'El de batalla cuando sientes que te va a dar gripa.',p500:60,p1000:90},
 {id:'vampiro',name:'Vampiro',cat:'especiales',tag:'Energía',img:'assets/jugo-vampiro.webp',alt:'Jugo vampiro de betabel de color rojo intenso',ingredients:'Betabel, zanahoria, naranja, manzana roja y apio',benefit:'Color intenso y favorito antes de entrenar.',p500:55,p1000:85},
 {id:'zanahoria',name:'Zanahoria Dorada',cat:'citricos',tag:'Vista y piel',img:'assets/jugo-zanahoria-dorada.webp',alt:'Jugo de zanahoria y naranja con zanahorias frescas',ingredients:'Zanahoria, naranja, jengibre y un toque de cúrcuma',benefit:'Dulzor natural de la zanahoria con el toque cítrico.',p500:50,p1000:75},
 {id:'pina',name:'Piña Tropical',cat:'verdes',tag:'Refrescante',img:'assets/jugo-pina-tropical.jpg',alt:'Jugo de piña con piña fresca',ingredients:'Piña, hierbabuena, pepino, limón y agua de coco',benefit:'El más refrescante para días de calor.',p500:52,p1000:80},
 {id:'toronja',name:'Toronja Rosa',cat:'citricos',tag:'Ligero',img:'assets/jugo-toronja-rosa.webp',alt:'Jugo de toronja rosa con mitades de toronja y menta',ingredients:'Toronja rosa, fresa, hierbabuena y limón',benefit:'Ácido, fresco y ligero — perfecto en ayunas.',p500:52,p1000:80},
];
/* ========== ENSALADAS Y FRUTA PICADA — precio por orden, sin tamaño ========== */
let SALADS=[
 {id:'fruta-base',name:'Fruta picada La Base',tag:'Fruta picada',img:'assets/fruta-picada-la-base.jpg',alt:'Vasitos de fruta picada con papaya, piña, guayaba, manzana y melón',ingredients:'Papaya, piña, guayaba, manzana, melón, plátano y limón',benefit:'La clásica de la casa: dulce natural, fresca y ligera, con mucha fibra y vitamina C.',price:60},
 {id:'fruta-chile',name:'Fruta picada con chile y limón',tag:'Fruta picada',img:'assets/fruta-picada-chile-limon.webp',alt:'Vaso de fruta picada con chile y limón',ingredients:'Papaya, piña, jícama, manzana, limón y chile de árbol',benefit:'Dulce, ácida y picosa: el antojo mexicano de siempre, con limón y chile de árbol al gusto.',price:65},
 {id:'bowl-granola',name:'Bowl de frutas con granola',tag:'Bowl',img:'assets/bowl-frutas-granola.jpg',alt:'Bowl de frutas con granola, papaya, plátano y uva',ingredients:'Papaya, plátano, uva, granola, chía, nuez y arándanos',benefit:'Desayuno completo: fruta, fibra de la granola y la chía, y el crujido de la nuez.',price:70},
 {id:'verde-base',name:'Ensalada verde La Base',tag:'Ensalada',img:'assets/ensalada-verde-la-base.jpg',alt:'Ensalada verde con aguacate, pepino, jitomate y hojas verdes',ingredients:'Lechuga romana, espinaca, pepino, jitomate, zanahoria, aguacate y limón',benefit:'Fresca y ligera: hierro de la espinaca, fibra y la grasa buena del aguacate.',price:75},
 {id:'betabel',name:'Ensalada de betabel con naranja y nuez',tag:'Ensalada',img:'assets/ensalada-betabel-naranja-nuez.webp',alt:'Ensalada de betabel con gajos de naranja y nuez',ingredients:'Betabel, naranja, nuez, lechuga italiana y limón',benefit:'Color y energía: el betabel con el cítrico de la naranja y el crujido de la nuez.',price:85},
 {id:'nopales',name:'Ensalada de nopales',tag:'Ensalada',img:'assets/ensalada-nopales.jpg',alt:'Ensalada de nopales con jitomate, cebolla y aguacate',ingredients:'Nopales, jitomate, cebolla morada, cilantro, limón y aguacate',benefit:'La más mexicana y ligera: fibra del nopal, fresca y llenadora sin ser pesada.',price:70},
 {id:'jicama',name:'Ensalada de jícama con piña y pepino',tag:'Ensalada',img:'assets/ensalada-jicama-pina-pepino.jpg',alt:'Ensalada de jícama con piña y pepino',ingredients:'Jícama, piña, pepino, limón y chile serrano verde',benefit:'Crujiente y refrescante: la jícama con piña, limón y un toque de chile serrano.',price:70},
 {id:'brocoli',name:'Ensalada de brócoli y coliflor',tag:'Ensalada',img:'assets/ensalada-brocoli-coliflor.jpg',alt:'Ensalada de brócoli y coliflor con zanahoria y chícharo',ingredients:'Brócoli, coliflor, zanahoria, chícharo y limón',benefit:'Verdura suave y nutritiva: fibra, vitamina C y color en el plato.',price:75},
 {id:'lentejas',name:'Ensalada de lentejas con verduras',tag:'Ensalada',img:'assets/ensalada-lentejas-verduras.jpg',alt:'Ensalada de lentejas con jitomate, pepino y aguacate',ingredients:'Lentejas, jitomate, pepino, cebolla, cilantro, limón y aguacate',benefit:'La que más llena: proteína y fibra de la lenteja, con aguacate y limón.',price:80},
 {id:'garbanzos',name:'Ensalada de garbanzos con aguacate',tag:'Ensalada',img:'assets/ensalada-garbanzos-aguacate.webp',alt:'Ensalada de garbanzos con aguacate, jitomate y pepino',ingredients:'Garbanzos, jitomate, pepino, cebolla morada, perejil, limón y aguacate',benefit:'Proteína vegetal con aguacate: fresca, completa y sin carne.',price:80},
 {id:'leonila',name:'Ensalada de mamá Leonila',tag:'Receta familiar',img:'assets/ensalada-mama-leonila.jpg',alt:'Ensalada de manzana picada con espinaca, arándanos, nuez y pera',ingredients:'Manzana picada, espinaca, arándanos, nuez y pera',benefit:'La receta de mamá Leonila: dulce de la fruta, hierro de la espinaca y el crujido de la nuez. Elegante y ligera.',price:85},
 {id:'naranja-espinaca',name:'Naranja picada con espinaca',tag:'Elegante',img:'assets/ensalada-naranja-espinaca.webp',alt:'Ensalada de naranja picada con espinaca, arándanos y nuez',ingredients:'Naranja, espinaca, arándanos, nuez, aguacate y limón',benefit:'Cítrica y elegante: vitamina C de la naranja, hierro de la espinaca y la grasa buena del aguacate.',price:85},
 {id:'toronja-espinaca',name:'Toronja picada con espinaca',tag:'Elegante',img:'assets/ensalada-toronja-espinaca.webp',alt:'Ensalada de toronja picada con espinaca y aguacate',ingredients:'Toronja, espinaca, arándanos, nuez, aguacate y limón',benefit:'Ácida y refrescante: la toronja con la espinaca y el aguacate, con el crujido de la nuez.',price:85},
 {id:'pina-espinaca',name:'Piña picada con espinaca y nuez',tag:'Elegante',img:'assets/ensalada-pina-espinaca.jpg',alt:'Ensalada de piña picada con espinaca, arándanos y nuez',ingredients:'Piña, espinaca, arándanos, nuez y manzana',benefit:'Dulce y tropical: la piña con la espinaca y la nuez, fresca y ligera.',price:80},
 {id:'papaya-espinaca',name:'Papaya picada con espinaca',tag:'Elegante',img:'assets/ensalada-papaya-espinaca.jpg',alt:'Ensalada de papaya picada con espinaca y nuez',ingredients:'Papaya, espinaca, arándanos, nuez y uva',benefit:'Suave y dulce: la papaya con la espinaca y la nuez, con el toque fresco de la uva.',price:80},
 {id:'pera-lechuga',name:'Pera picada con lechuga italiana',tag:'Elegante',img:'assets/ensalada-pera-lechuga.jpg',alt:'Ensalada de pera picada con lechuga italiana, manzana y nuez',ingredients:'Pera, lechuga italiana, manzana, nuez, arándanos y limón',benefit:'Elegante y suave: la pera con la manzana y la nuez, fresca y ligera.',price:85},
];
/* ========== ESPECIALES / OFERTAS — se publican desde el Administrador ========== */
let SPECIALS=[];
function findProduct(id){
  const j=JUICES.find(x=>x.id===id); if(j) return {type:'juice',data:j};
  const s=SALADS.find(x=>x.id===id); if(s) return {type:'salad',data:s};
  const e=SPECIALS.find(x=>x.id===id); if(e) return {type:'special',data:e};
  return null;
}
function isSoldOut(p){ return !!(p && p.soldOut); }
const FAVORITES_KEY='jugos-la-base-favorites-v1';
const CART_KEY='jugos-la-base-cart-v1';
let favoriteIds=(()=>{try{return new Set(JSON.parse(localStorage.getItem(FAVORITES_KEY)||'[]'))}catch{return new Set()}})();
function toggleFavorite(id){favoriteIds.has(id)?favoriteIds.delete(id):favoriteIds.add(id);try{localStorage.setItem(FAVORITES_KEY,JSON.stringify([...favoriteIds]))}catch{} renderMenu();renderSalads();renderSpecials();renderFavorites()}
function favoriteControl(p){return `<button type="button" class="favorite-toggle${favoriteIds.has(p.id)?' is-favorite':''}" aria-label="${favoriteIds.has(p.id)?'Quitar de':'Agregar a'} favoritos" aria-pressed="${favoriteIds.has(p.id)}">${favoriteIds.has(p.id)?'♥':'♡'}</button>`}
function bindFavorite(card,p){const button=card.querySelector('.favorite-toggle');button?.addEventListener('click',e=>{e.stopPropagation();toggleFavorite(p.id)})}
function renderFavorites(){const grid=document.getElementById('favoritesGrid'),empty=document.getElementById('favoritesEmpty');if(!grid)return;const all=[...JUICES.map(p=>({...p,type:'juice'})),...SALADS.map(p=>({...p,type:'salad'})),...SPECIALS.map(p=>({...p,type:'special'}))].filter(p=>favoriteIds.has(p.id));grid.innerHTML='';empty.style.display=all.length?'none':'';all.forEach(p=>{const card=document.createElement('article');card.className='jcard';card.innerHTML=`<div class="imgwrap"><img src="${p.img}" alt="${p.alt||p.name}" loading="lazy" decoding="async">${favoriteControl(p)}</div><div class="jcard-body"><span class="tag">${p.tag||'Favorito'}</span><h3>${p.name}</h3><p class="ingredients"><strong>Qué lleva:</strong> ${p.ingredients||''}</p><div class="price-row"><span class="price">${p.type==='juice'?'desde '+money(p.p500):money(p.price)}</span><button type="button" class="add-btn" aria-label="Personalizar ${p.name}">+</button></div></div>`;bindFavorite(card,p);card.addEventListener('click',()=>openSheet(p.id,card.querySelector('img')));grid.appendChild(card)})}
/* Adicionales para jugos, con precio por vaso */
const EXTRAS=[
 {id:'jengibre',name:'Extra jengibre',price:10},
 {id:'curcuma',name:'Extra cúrcuma',price:10},
 {id:'miel',name:'Miel de abeja',price:12},
 {id:'chia',name:'Chía',price:8},
 {id:'linaza',name:'Linaza',price:8},
];
const TEXTURE_OPTS=['Sin colar','Colado'];
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const money=n=>'$'+n;

/* ========== MENU RENDER + REVEAL ========== */
const grid=document.getElementById('juiceGrid');
let currentFilter='todos';
function renderMenu(){
  grid.innerHTML='';
  JUICES.filter(j=>currentFilter==='todos'||j.cat===currentFilter).forEach((j,i)=>{
    const sold=isSoldOut(j);
    const el=document.createElement('article'); el.className='jcard'+(sold?' sold-out':'');
    el.style.animationDelay=(i%4)*70+'ms';
    el.setAttribute('role','button'); el.setAttribute('tabindex','0'); el.setAttribute('aria-label',sold?(j.name+' — agotado'):'Ver y personalizar '+j.name);
    if(sold) el.setAttribute('aria-disabled','true');
    el.innerHTML=`<div class="imgwrap">${sold?'<span class="sold-badge">AGOTADO · </span>':''}<img src="${j.img}" alt="${j.alt}" loading="lazy" decoding="async">${favoriteControl(j)}</div><div class="jcard-body">
      <span class="tag">${j.tag} · ${j.cat} · </span><h3>${j.name}</h3>
      <p class="ingredients"><strong>Qué lleva:</strong> ${j.ingredients}</p>
      <p class="benefit">${j.benefit}</p>
      <div class="price-row"><span class="price"><small>desde</small> $${j.p500}</span><button class="add-btn${sold?' sold':''}" type="button" aria-label="${sold?'Agotado':'Agregar '+j.name}">${sold?'Agotado':'+'}</button></div></div>`;
    const open=()=>openSheet(j.id, el.querySelector('img'));
    el.addEventListener('click',open);
    el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(); } });
    bindFavorite(el,j); grid.appendChild(el);
  });
}
document.getElementById('filters').addEventListener('click',e=>{
  if(e.target.tagName!=='BUTTON')return;
  document.querySelectorAll('#filters button').forEach(b=>b.classList.remove('active')); e.target.classList.add('active');
  currentFilter=e.target.dataset.filter; renderMenu();
});
renderMenu();

/* ========== SALADS RENDER ========== */
const saladGrid=document.getElementById('saladGrid');
function renderSalads(){
  saladGrid.innerHTML='';
  SALADS.forEach((s,i)=>{
    const sold=isSoldOut(s);
    const el=document.createElement('article'); el.className='jcard'+(sold?' sold-out':'');
    el.style.animationDelay=(i%4)*70+'ms';
    el.setAttribute('role','button'); el.setAttribute('tabindex','0'); el.setAttribute('aria-label',sold?(s.name+' — agotado'):'Ver y personalizar '+s.name);
    if(sold) el.setAttribute('aria-disabled','true');
    el.innerHTML=`<div class="imgwrap">${sold?'<span class="sold-badge">AGOTADO · </span>':''}<img src="${s.img}" alt="${s.alt}" loading="lazy" decoding="async">${favoriteControl(s)}</div><div class="jcard-body">
      <span class="tag">${s.tag} · </span><h3>${s.name}</h3>
      <p class="ingredients"><strong>Qué lleva:</strong> ${s.ingredients}</p>
      <p class="benefit">${s.benefit}</p>
      <div class="price-row"><span class="price">$${s.price}</span><button class="add-btn${sold?' sold':''}" type="button" aria-label="${sold?'Agotado':'Agregar '+s.name}">${sold?'Agotado':'+'}</button></div></div>`;
    const open=()=>openSheet(s.id, el.querySelector('img'));
    el.addEventListener('click',open);
    el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(); } });
    bindFavorite(el,s); saladGrid.appendChild(el);
  });
}
renderSalads();

/* ========== SPECIALS RENDER ========== */
const specialGrid=document.getElementById('specialGrid');
function renderSpecials(){
  specialGrid.innerHTML='';
  document.getElementById('specialEmpty').style.display=SPECIALS.length?'none':'';
  SPECIALS.forEach((s,i)=>{
    const sold=isSoldOut(s);
    const el=document.createElement('article'); el.className='jcard special-card'+(sold?' sold-out':'');
    el.style.animationDelay=(i%4)*70+'ms';
    el.setAttribute('role','button'); el.setAttribute('tabindex','0'); el.setAttribute('aria-label',sold?(s.name+' — agotado'):'Ver especial '+s.name);
    if(sold) el.setAttribute('aria-disabled','true');
    el.innerHTML=`<div class="imgwrap">${sold?'<span class="sold-badge">AGOTADO · </span>':''}<img src="${s.img}" alt="${s.alt||('Foto de '+s.name)}" loading="lazy" decoding="async">${favoriteControl(s)}</div><div class="jcard-body">
      <span class="tag">⭐ ${s.tag||'Especial'} · </span><h3>${s.name}</h3>
      <p class="ingredients"><strong>Qué lleva:</strong> ${s.ingredients}</p>
      ${s.benefit?`<p class="benefit">${s.benefit}</p>`:''}
      <div class="price-row"><span class="price">$${s.price}</span><button class="add-btn${sold?' sold':''}" type="button" aria-label="${sold?'Agotado':'Agregar '+s.name}">${sold?'Agotado':'+'}</button></div></div>`;
    const open=()=>openSheet(s.id, el.querySelector('img'));
    el.addEventListener('click',open);
    el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(); } });
    bindFavorite(el,s); specialGrid.appendChild(el);
  });
}
renderSpecials();
renderFavorites();

/* Actualiza las cartas destacadas (CardSwap) tras editar en el Admin */
function refreshSwap(){
  document.querySelectorAll('#swapStage .swap-card').forEach((card,i)=>{
    const j=JUICES[i];
    if(!j){ card.style.display='none'; return; }
    card.style.display='';
    card.dataset.productId=j.id;
    card.classList.toggle('sold-out',isSoldOut(j));
    card.setAttribute('aria-label',j.name+'. Toca para personalizar, desliza para cambiar de carta');
    const img=card.querySelector('img'); if(img){ img.src=j.img; img.alt=j.alt||('Foto de '+j.name); }
    const price=card.querySelector('.sc-price'); if(price) price.textContent='$'+j.p500+' · 500 ml';
    const h=card.querySelector('h3'); if(h) h.textContent=j.name;
    const p=card.querySelector('.sc-body p'); if(p) p.textContent=j.ingredients;
    let badge=card.querySelector('.sc-soldout');
    if(isSoldOut(j) && !badge){ badge=document.createElement('span'); badge.className='sc-soldout'; badge.textContent='AGOTADO'; card.appendChild(badge); }
    if(!isSoldOut(j) && badge) badge.remove();
  });
  document.querySelectorAll('#swapDots button').forEach((d,i)=>{ const j=JUICES[i]; if(j) d.setAttribute('aria-label','Ver '+j.name); });
}

/* ========== PRODUCT SHEET ========== */
const overlay=document.getElementById('sheetOverlay');
const sheet=document.getElementById('productSheet');
let S=null; /* estado de la ventana: {product,type,size,qty,extras:Set,ice,texture,sweet,preference,sourceImg} */
function chip(label,price,on,onclick){
  const b=document.createElement('button'); b.type='button'; b.className='chip'+(on?' on':'');
  b.setAttribute('aria-pressed',on?'true':'false');
  b.innerHTML=label+(price!=null?`<span class="chip-price">+$${price} · </span>`:'');
  b.onclick=onclick; return b;
}
function sheetUnit(){
  if(S.type==='salad'||S.type==='special') return S.product.price;
  return (S.size==='500'?S.product.p500:S.product.p1000) + (S.packaging==='bolsa'?-2:0) + [...S.extras].reduce((s,id)=>{const x=EXTRAS.find(e=>e.id===id);return s+(x?x.price:0);},0);
}
function paintSheet(){
  const p=S.product, isJuice=S.type==='juice';
  document.getElementById('sheetImg').src=p.img; document.getElementById('sheetImg').alt=p.alt;
  document.getElementById('sheetFromPrice').textContent=isJuice?('desde '+money(p.p500)):(money(p.price)+(S.type==='special'?' · especial':' · por orden'));
  document.getElementById('sheetTag').textContent=isJuice?(p.tag+' · '+p.cat):(S.type==='special'?('⭐ '+(p.tag||'Especial')):p.tag);
  document.getElementById('sheetName').textContent=p.name; document.getElementById('sheetIngredients').innerHTML='<strong>Qué lleva:</strong> '+p.ingredients;
  const ben=document.getElementById('sheetBenefit'); if(p.benefit){ben.style.display='';ben.textContent=p.benefit}else ben.style.display='none';
  document.getElementById('sheetSizeGroup').style.display=isJuice?'':'none'; document.getElementById('sheetPackagingGroup').style.display=isJuice?'':'none';
  document.getElementById('sheetExtrasGroup').style.display=isJuice?'':'none'; document.getElementById('sheetTextureGroup').style.display=isJuice?'':'none';
  document.getElementById('sheetNoteTitle').textContent='Instrucciones para este producto';
  document.getElementById('sheetNoteHint').textContent='Indica si quieres omitir algún ingrediente o hacer un ajuste.';
  document.getElementById('sheetNote').placeholder=S.type==='salad'?'Ej. Sin piña ni arándanos; sin manzana, por favor.':'Ej. Sin jengibre, por favor.';
  if(isJuice){const sizes=document.getElementById('sheetSizes');sizes.innerHTML='';[['500','500 ml · '+money(p.p500)],['1000','1 litro · '+money(p.p1000)]].forEach(([v,l])=>sizes.appendChild(chip(l,null,S.size===v,()=>{S.size=v;paintSheetOptions()})));}
  const packs=document.getElementById('sheetPackaging'); packs.innerHTML=''; ['vaso','bolsa'].forEach(v=>packs.appendChild(chip(v==='vaso'?'Vaso':'Bolsa',v==='bolsa'?-2:null,S.packaging===v,()=>{S.packaging=v;paintSheetOptions()})));
  paintSheetOptions();
}
function paintSheetOptions(){
  if(!S) return;
  document.querySelectorAll('#sheetSizes .chip').forEach((button,index)=>{
    const selected=(index===0&&S.size==='500')||(index===1&&S.size==='1000');
    button.classList.toggle('on',selected); button.setAttribute('aria-pressed',selected?'true':'false');
  });
  document.querySelectorAll('#sheetPackaging .chip').forEach((button,index)=>{
    const selected=(index===0&&S.packaging==='vaso')||(index===1&&S.packaging==='bolsa');
    button.classList.toggle('on',selected); button.setAttribute('aria-pressed',selected?'true':'false');
  });
  const extras=document.getElementById('sheetExtras'); extras.innerHTML='';
  EXTRAS.forEach(extra=>extras.appendChild(chip(extra.name,extra.price,S.extras.has(extra.id),()=>{
    S.extras.has(extra.id)?S.extras.delete(extra.id):S.extras.add(extra.id); paintSheetOptions();
  })));
  const texture=document.getElementById('sheetTexture'); texture.innerHTML='';
  TEXTURE_OPTS.forEach(option=>texture.appendChild(chip(option,null,S.texture===option,()=>{S.texture=option;paintSheetOptions()})));
  document.getElementById('qtyVal').textContent=S.qty;
  document.getElementById('sheetTotal').textContent=money(sheetUnit()*S.qty);
}
function openSheet(productId,sourceImg){
  const found=findProduct(productId); if(!found) return;
  if(isSoldOut(found.data)){ showToast('😔 '+found.data.name+' está agotado por hoy'); return; }
  S={product:found.data,type:found.type,size:'500',packaging:'vaso',qty:1,extras:new Set(),texture:'Sin colar',preference:'Tal cual',sourceImg:sourceImg||null};
  document.getElementById('sheetNote').value='';
  paintSheet();
  overlay.classList.add('open'); sheet.classList.add('open');
  document.body.classList.add('locked');
  document.getElementById('sheetClose').focus({preventScroll:true});
}
function closeSheet(){
  overlay.classList.remove('open'); sheet.classList.remove('open');
  if(!orderView.classList.contains('open')) document.body.classList.remove('locked');
  S=null;
}
document.getElementById('sheetClose').onclick=closeSheet;
overlay.onclick=closeSheet;
document.getElementById('qtyMinus').onclick=()=>{ if(S&&S.qty>1){ S.qty--; paintSheetOptions(); } };
document.getElementById('qtyPlus').onclick=()=>{ if(S&&S.qty<20){ S.qty++; paintSheetOptions(); } };
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ if(sheet.classList.contains('open')) closeSheet(); else if(typeof adminView!=='undefined' && adminView.classList.contains('open')) closeAdmin(); else if(orderView.classList.contains('open')) closeOrder(); } });

/* ========== CART ========== */
let cart=(()=>{try{const saved=JSON.parse(localStorage.getItem(CART_KEY)||'[]');return Array.isArray(saved)?saved:[]}catch{return []}})(); let uidSeq=cart.reduce((max,item)=>Math.max(max,Number(item.uid)||0),0);
function lineUnit(l){
  const found=findProduct(l.productId); if(!found) return 0;
  if(found.type==='salad'||found.type==='special') return found.data.price;
  return (l.size==='500'?found.data.p500:found.data.p1000) + (l.packaging==='bolsa'?-2:0) + l.extras.reduce((s,id)=>{const x=EXTRAS.find(e=>e.id===id);return s+(x?x.price:0);},0);
}
function lineProduct(l){ const f=findProduct(l.productId); return f?f.data:null; }
function cartTotals(){ let count=0,total=0; cart.forEach(l=>{ count+=l.qty; total+=lineUnit(l)*l.qty; }); return {count,total}; }
document.getElementById('sheetAdd').onclick=()=>{
  if(!S) return;
  if(isSoldOut(S.product)){ showToast('😔 Este producto está agotado por hoy'); closeSheet(); return; }
  const note=document.getElementById('sheetNote').value.trim();
  const extrasArr=[...S.extras];
  const sig=l=>l.productId===S.product.id&&l.type===S.type&&l.size===S.size&&l.packaging===S.packaging&&l.texture===S.texture&&l.preference===S.preference&&l.note===note&&JSON.stringify([...l.extras].sort())===JSON.stringify([...extrasArr].sort());
  const existing=cart.find(sig);
  if(existing) existing.qty+=S.qty;
  else cart.push({uid:++uidSeq,productId:S.product.id,type:S.type,size:S.size,packaging:S.packaging,extras:extrasArr,texture:S.texture,preference:S.preference,note:note,qty:S.qty});
  const srcImg=S.sourceImg, juiceName=S.product.name, addedQty=S.qty;
  closeSheet();
  renderCart();
  flyToCart(srcImg);
  showToast('✓ '+addedQty+' × '+juiceName+' agregado a tu pedido');
  const bar=document.getElementById('stickyCart');
  bar.classList.remove('pulse'); void bar.offsetWidth; bar.classList.add('pulse');
};
function flyToCart(imgEl){
  if(reducedMotion || !imgEl) return;
  const bar=document.getElementById('stickyCart'); if(!bar.classList.contains('show')) return;
  const r=imgEl.getBoundingClientRect(), t=bar.getBoundingClientRect();
  if(!r.width) return;
  const ghost=imgEl.cloneNode(); ghost.className='fly-img';
  ghost.style.left=r.left+'px'; ghost.style.top=r.top+'px'; ghost.style.width=r.width+'px'; ghost.style.height=r.height+'px';
  document.body.appendChild(ghost);
  const dx=t.left+t.width/2-(r.left+r.width/2), dy=t.top+t.height/2-(r.top+r.height/2);
  const anim=ghost.animate([
    {transform:'translate(0,0) scale(1)',opacity:1,borderRadius:'16px'},
    {transform:`translate(${dx}px,${dy}px) scale(.08)`,opacity:.35,borderRadius:'50%'}
  ],{duration:750,easing:'cubic-bezier(.22,1,.36,1)'});
  anim.onfinish=()=>ghost.remove();
  setTimeout(()=>ghost.remove(),900);
}
let toastTimer=null;
function showToast(msg){
  const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2600);
}
function renderCart(){
  try{localStorage.setItem(CART_KEY,JSON.stringify(cart))}catch{}
  const {count,total}=cartTotals();
  const bar=document.getElementById('stickyCart');
  document.getElementById('stickyText').textContent=`🧾 ${count} producto${count!==1?'s':''} · ${money(total)}`;
  bar.classList.toggle('show',count>0 && !orderView.classList.contains('open'));
  /* Vista del pedido */
  const list=document.getElementById('ovList');
  const checkout=document.getElementById('ovCheckout');
  if(!cart.length){
    list.innerHTML=`<div class="ov-empty"><div class="big">🥤</div><h3 style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;margin:10px 0 4px">Tu pedido está vacío</h3><p>Regresa al menú y toca un jugo o una ensalada para personalizarlo y agregarlo.</p></div>`;
    checkout.style.display='none'; return;
  }
  checkout.style.display='';
  list.innerHTML='';
  cart.forEach(l=>{
    const j=lineProduct(l); if(!j) return; const unit=lineUnit(l); const isJuice=l.type==='juice';
    const extrasTxt=isJuice?l.extras.map(id=>{const x=EXTRAS.find(e=>e.id===id);return x?x.name:id;}).join(', '):'';
    const changes=isJuice&&l.texture&&l.texture!=='Sin colar'?(l.texture||''):'';
    const row=document.createElement('div'); row.className='ov-item';
    row.innerHTML=`<img src="${j.img}" alt="${j.alt||('Foto de '+j.name)}">
      <div class="ov-item-main">
        <div class="ov-item-top"><h4>${j.name}${isJuice?` <span style="color:var(--muted);font-weight:600">· ${l.size==='500'?'500 ml':'1 litro'} · ${l.packaging==='bolsa'?'bolsa':'vaso'}</span>`:''}</h4><button class="ov-remove" type="button">Quitar ✕</button></div>
        <p class="ov-detail">${extrasTxt?`<b>Adicionales:</b> ${extrasTxt}<br>`:''}${isJuice?`<b>Presentación:</b> ${l.packaging==='bolsa'?'Bolsa':'Vaso'}${changes?' · Textura: '+changes:''}`:(l.type==='special'?`<b>Especial</b>`:(l.preference&&l.preference!=='Tal cual'?`<b>Indicaciones:</b> ${l.preference}`:''))}${l.note?`<br><b>Instrucciones:</b> “${l.note}”`:''}<br>${money(unit)} ${isJuice?'por '+(l.packaging==='bolsa'?'bolsa':'vaso'):'por orden'}</p>
        <div class="ov-item-foot">
          <div class="qty"><button type="button" aria-label="Quitar uno">−</button><span>${l.qty} · </span><button type="button" aria-label="Agregar uno">+</button></div>
          <span class="ov-sub">${money(unit*l.qty)} · </span>
        </div>
      </div>`;
    const [minus,plus]=row.querySelectorAll('.qty button');
    minus.onclick=()=>{ l.qty--; if(l.qty<=0) cart=cart.filter(x=>x.uid!==l.uid); renderCart(); };
    plus.onclick=()=>{ if(l.qty<20){ l.qty++; renderCart(); } };
    row.querySelector('.ov-remove').onclick=()=>{ cart=cart.filter(x=>x.uid!==l.uid); renderCart(); };
    list.appendChild(row);
  });
  document.getElementById('ovSubtotal').textContent=money(total);
  document.getElementById('ovTotal').textContent=money(total);
}

/* ========== ORDER VIEW ========== */
const orderView=document.getElementById('orderView');
function openOrder(){ if(!cart.length){document.getElementById('menu').scrollIntoView({behavior:'smooth'});showToast('Elige algo del menú para empezar tu pedido');return;}
  orderView.classList.add('prep');
  void orderView.offsetWidth; /* aplica el estado inicial antes de deslizar */
  requestAnimationFrame(()=>orderView.classList.add('open'));
  document.body.classList.add('locked'); document.getElementById('stickyCart').classList.remove('show');
  document.getElementById('ovBack').focus({preventScroll:true});
}
function closeOrder(){
  orderView.classList.remove('open'); document.body.classList.remove('locked'); renderCart();
  setTimeout(()=>{ if(!orderView.classList.contains('open')) orderView.classList.remove('prep'); },540);
}
document.getElementById('stickyCart').addEventListener('click',openOrder);
const heroOrder=document.getElementById('heroOrderBtn'); if(heroOrder) heroOrder.remove();
document.getElementById('ovBack').addEventListener('click',closeOrder);
document.getElementById('ovContinue').addEventListener('click',closeOrder);
renderCart();

document.getElementById('sendWA').onclick=()=>{
  const name=document.getElementById('custName').value.trim();
  const msgEl=document.getElementById('formMsg');
  if(!cart.length){ msgEl.textContent='Agrega al menos un producto antes de enviar.'; return; }
  if(!name){ msgEl.textContent='Escribe tu nombre para identificar tu pedido en el local.'; document.getElementById('custName').focus(); return; }
  msgEl.textContent='';
  const {total}=cartTotals();
  let text=`Hola, quiero hacer este pedido:\n`;
  cart.forEach(l=>{
    const j=lineProduct(l); if(!j) return; const unit=lineUnit(l); const isJuice=l.type==='juice';
    text+=`\n• ${l.qty} × ${j.name}${isJuice?` (${l.size==='500'?'500 ml':'1 litro'}, ${l.packaging==='bolsa'?'bolsa':'vaso'})`:''}${l.type==='special'?' (especial)':''} — ${money(unit*l.qty)}`;
    if(isJuice && l.extras.length) text+=`\n   Adicionales: ${l.extras.map(id=>{const x=EXTRAS.find(e=>e.id===id);return x?x.name:id;}).join(', ')}`;
    if(isJuice && l.texture && l.texture!=='Sin colar') text+=`\n   Textura: ${l.texture}`;
    else if(l.type==='salad' && l.preference && l.preference!=='Tal cual') text+=`\n   Presentación: ${l.preference}`;
    if(l.note) text+=`\n   Nota: ${l.note}`;
  });
  text+=`\n\nTotal: ${money(total)}\nNombre: ${name}`;
  const comments=document.getElementById('comments').value.trim(); if(comments) text+=`\nNota: ${comments}`;
  const time=document.getElementById('pickupTime').value.trim(); if(time) text+=`\nHora aproximada: ${time}`;
  text+=`\nForma de pago: ${document.getElementById('paymentMethod').value}\n\nGracias.`;
  window.open('https://wa.me/525543628190?text='+encodeURIComponent(text),'_blank');
};

/* ============================================================
   ★ CLAVE DEL ADMINISTRADOR — CÁMBIALA AQUÍ ★
   ------------------------------------------------------------
   Esta es la ÚNICA línea que tienes que tocar para cambiar
   tu clave. El botón "Admin" del pie de página pide esta
   clave ANTES de mostrar el panel: si la clave escrita no
   es exactamente esta, el panel y todos sus controles
   (editar precios, agregar o quitar productos, marcar
   agotado y especiales) NO se muestran.
   Escribe tu clave nueva entre las comillas y guarda:
   ============================================================ */
const ADMIN_PASSWORD = "LaBase2026";
/* ============================================================ */

/* ========== ADMINISTRADOR ==========
   Cambios solo en esta sesión (página estática): se aplican al momento en
   menú, especiales, CardSwap, ventana del producto y totales. Para
   guardarlos en VS Code se exporta menu.json o el código JS.
   El panel SOLO se abre desde tryAdminLogin(), después de
   comprobar la clave contra ADMIN_PASSWORD (arriba). */
const adminView=document.getElementById('adminView');
function openAdmin(){
  renderAdmin();
  adminView.classList.add('prep');
  void adminView.offsetWidth;
  requestAnimationFrame(()=>adminView.classList.add('open'));
  document.body.classList.add('locked'); document.getElementById('stickyCart').classList.remove('show');
  document.getElementById('adminBack').focus({preventScroll:true});
}
function closeAdmin(){
  adminView.classList.remove('open'); document.body.classList.remove('locked'); renderCart();
  setTimeout(()=>{ if(!adminView.classList.contains('open')) adminView.classList.remove('prep'); },540);
}
/* ---- Puerta de acceso: pide la clave antes de abrir el panel ---- */
const adminGate=document.getElementById('adminGate');
const adminGateOverlay=document.getElementById('adminGateOverlay');
const adminKeyInput=document.getElementById('adminKeyInput');
const adminGateError=document.getElementById('adminGateError');
function openAdminGate(){
  /* Nunca se abre el panel desde aquí: primero se pide la clave. */
  adminKeyInput.value=''; adminGateError.textContent='';
  adminGateOverlay.classList.add('open'); adminGate.classList.add('open');
  document.body.classList.add('locked');
  setTimeout(()=>adminKeyInput.focus({preventScroll:true}),80);
}
function closeAdminGate(){
  adminGateOverlay.classList.remove('open'); adminGate.classList.remove('open');
  adminKeyInput.value=''; adminGateError.textContent='';
  if(!orderView.classList.contains('open') && !adminView.classList.contains('open') && !sheet.classList.contains('open')) document.body.classList.remove('locked');
}
function tryAdminLogin(){
  if(adminKeyInput.value===ADMIN_PASSWORD){
    closeAdminGate();
    openAdmin();
  }else{
    /* Clave incorrecta: no se abre el panel ni se muestra ningún control. */
    adminGateError.textContent='Clave incorrecta. Inténtalo de nuevo.';
    adminKeyInput.value=''; adminKeyInput.focus({preventScroll:true});
  }
}
document.getElementById('adminOpenBtn').addEventListener('click',openAdminGate);
document.getElementById('adminGateForm').addEventListener('submit',e=>{ e.preventDefault(); tryAdminLogin(); });
document.getElementById('adminGateCancel').addEventListener('click',closeAdminGate);
adminGateOverlay.addEventListener('click',closeAdminGate);
document.addEventListener('keydown',e=>{ if(e.key==='Escape' && adminGate.classList.contains('open')) closeAdminGate(); });
document.getElementById('adminBack').addEventListener('click',closeAdmin);
document.getElementById('adminClose2').addEventListener('click',closeAdmin);
function refreshStorefront(){
  renderMenu(); renderSalads(); renderSpecials(); renderFavorites(); refreshSwap(); renderCart();
}
function slugify(name){
  const base=(name||'producto').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'producto';
  let id=base, n=2;
  while(findProduct(id)){ id=base+'-'+n; n++; }
  return id;
}
function adminField(label,value,onchange,type,full){
  const wrap=document.createElement('div'); wrap.className='field'+(full?' full':'');
  const lab=document.createElement('label'); lab.textContent=label; wrap.appendChild(lab);
  const inp=document.createElement('input'); inp.value=value==null?'':value;
  if(type) inp.type=type;
  if(type==='number'){ inp.min='0'; inp.step='1'; }
  inp.addEventListener('change',()=>onchange(inp.value));
  wrap.appendChild(inp);
  return {wrap,inp};
}
function buildAdminItem(product,kind){
  const isJuice=kind==='juice';
  const box=document.createElement('div'); box.className='admin-item'+(isSoldOut(product)?' is-sold':'');
  const head=document.createElement('div'); head.className='admin-item-head';
  const himg=document.createElement('img'); himg.src=product.img; himg.alt=''; head.appendChild(himg);
  const htxt=document.createElement('div');
  const h4=document.createElement('h4'); h4.textContent=product.name; htxt.appendChild(h4);
  const hp=document.createElement('p'); hp.textContent=(isJuice?('Jugo · desde $'+product.p500):('$'+product.price+' · por orden'))+(isSoldOut(product)?' · AGOTADO':''); htxt.appendChild(hp);
  head.appendChild(htxt); box.appendChild(head);
  const gridEl=document.createElement('div'); gridEl.className='admin-grid';
  const num=v=>{ const n=parseInt(v,10); return isNaN(n)||n<0?0:n; };
  const after=(msg)=>{ hp.textContent=(isJuice?('Jugo · desde $'+product.p500):('$'+product.price+' · por orden'))+(isSoldOut(product)?' · AGOTADO':''); h4.textContent=product.name; himg.src=product.img; refreshStorefront(); if(msg) showToast(msg); };
  gridEl.appendChild(adminField('Nombre',product.name,v=>{ if(v.trim()){ product.name=v.trim(); product.alt='Foto de '+product.name; after('✓ Nombre actualizado'); } }).wrap);
  gridEl.appendChild(adminField('Etiqueta',product.tag||'',v=>{ product.tag=v.trim(); after(); }).wrap);
  if(isJuice){
    gridEl.appendChild(adminField('Precio 500 ml ($)',product.p500,v=>{ product.p500=num(v); after('✓ Precio actualizado'); },'number').wrap);
    gridEl.appendChild(adminField('Precio 1 litro ($)',product.p1000,v=>{ product.p1000=num(v); after('✓ Precio actualizado'); },'number').wrap);
    const catWrap=document.createElement('div'); catWrap.className='field';
    const catLab=document.createElement('label'); catLab.textContent='Categoría'; catWrap.appendChild(catLab);
    const sel=document.createElement('select');
    [['verdes','Verdes'],['citricos','Cítricos'],['especiales','Especiales']].forEach(([val,txt])=>{ const o=document.createElement('option'); o.value=val; o.textContent=txt; sel.appendChild(o); });
    sel.value=product.cat||'verdes';
    sel.addEventListener('change',()=>{ product.cat=sel.value; after(); });
    catWrap.appendChild(sel); gridEl.appendChild(catWrap);
  } else {
    gridEl.appendChild(adminField(kind==='special'?'Precio ($)':'Precio por orden ($)',product.price,v=>{ product.price=num(v); after('✓ Precio actualizado'); },'number').wrap);
  }
  gridEl.appendChild(adminField('Qué lleva',product.ingredients,v=>{ product.ingredients=v; after(); },null,true).wrap);
  gridEl.appendChild(adminField(isJuice||kind==='salad'?'Beneficio':'Descripción corta',product.benefit||'',v=>{ product.benefit=v; after(); },null,true).wrap);
  gridEl.appendChild(adminField('Foto (ruta en assets/ o URL https)',product.img,v=>{ if(v.trim()){ product.img=v.trim(); after('✓ Foto actualizada'); } },null,true).wrap);
  const fileWrap=document.createElement('div'); fileWrap.className='field full file-pick';
  const fl=document.createElement('label'); fl.textContent='…o elige una foto de tu teléfono/PC (se previsualiza en esta sesión)'; fileWrap.appendChild(fl);
  const finp=document.createElement('input'); finp.type='file'; finp.accept='image/*';
  finp.addEventListener('change',()=>{
    const f=finp.files&&finp.files[0]; if(!f) return;
    const r=new FileReader();
    r.onload=()=>{ product.img=String(r.result); after('✓ Foto cargada en esta sesión'); renderAdmin(); };
    r.readAsDataURL(f);
  });
  fileWrap.appendChild(finp); gridEl.appendChild(fileWrap);
  box.appendChild(gridEl);
  const actions=document.createElement('div'); actions.className='admin-actions';
  const stockBtn=document.createElement('button'); stockBtn.type='button'; stockBtn.className='admin-stock'+(isSoldOut(product)?' on':'');
  stockBtn.textContent=isSoldOut(product)?'✓ Agotado — tocar para poner disponible':'Marcar agotado';
  stockBtn.setAttribute('aria-pressed',isSoldOut(product)?'true':'false');
  stockBtn.onclick=()=>{
    product.soldOut=!product.soldOut;
    if(product.soldOut){ cart=cart.filter(l=>l.productId!==product.id); }
    refreshStorefront(); renderAdmin();
    showToast(product.soldOut?('🚫 '+product.name+' marcado como agotado'):('✓ '+product.name+' disponible de nuevo'));
  };
  actions.appendChild(stockBtn);
  const delBtn=document.createElement('button'); delBtn.type='button'; delBtn.className='admin-del'; delBtn.textContent=kind==='special'?'Quitar especial':'Quitar producto';
  delBtn.onclick=()=>{
    if(!delBtn.classList.contains('armed')){ delBtn.classList.add('armed'); delBtn.textContent='¿Seguro? Toca otra vez para quitar'; setTimeout(()=>{ delBtn.classList.remove('armed'); delBtn.textContent=kind==='special'?'Quitar especial':'Quitar producto'; },3500); return; }
    if(kind==='juice') JUICES=JUICES.filter(x=>x.id!==product.id);
    else if(kind==='salad') SALADS=SALADS.filter(x=>x.id!==product.id);
    else SPECIALS=SPECIALS.filter(x=>x.id!==product.id);
    cart=cart.filter(l=>l.productId!==product.id);
    refreshStorefront(); renderAdmin();
    showToast('🗑 '+product.name+' quitado del menú');
  };
  actions.appendChild(delBtn);
  box.appendChild(actions);
  return box;
}
function renderAdminList(elId,arr,kind){
  const wrap=document.getElementById(elId); wrap.innerHTML='';
  if(!arr.length){ const p=document.createElement('p'); p.style.color='var(--muted)'; p.textContent=kind==='special'?'Todavía no hay especiales publicados. Agrega el primero con el formulario de abajo.':'Sin productos por ahora.'; wrap.appendChild(p); return; }
  arr.forEach(p=>wrap.appendChild(buildAdminItem(p,kind)));
}
function renderAdmin(){
  renderAdminList('adminJuices',JUICES,'juice');
  renderAdminList('adminSalads',SALADS,'salad');
  renderAdminList('adminSpecials',SPECIALS,'special');
}
/* Agregar productos */
document.getElementById('addJuiceBtn').onclick=()=>{
  const msg=document.getElementById('addJuiceMsg');
  const name=document.getElementById('newJuiceName').value.trim();
  const ing=document.getElementById('newJuiceIng').value.trim();
  const p500=parseInt(document.getElementById('newJuiceP500').value,10);
  const p1000=parseInt(document.getElementById('newJuiceP1000').value,10);
  if(!name||!ing||isNaN(p500)||isNaN(p1000)){ msg.textContent='Completa nombre, qué lleva y los dos precios.'; return; }
  msg.textContent='';
  const img=document.getElementById('newJuiceImg').value.trim()||'assets/jugo-verde-clasico.jpg';
  JUICES.push({id:slugify(name),name:name,cat:document.getElementById('newJuiceCat').value,tag:document.getElementById('newJuiceTag').value.trim()||'Nuevo',img:img,alt:'Foto de '+name,ingredients:ing,benefit:document.getElementById('newJuiceBen').value.trim(),p500:p500,p1000:p1000,soldOut:false});
  ['newJuiceName','newJuiceTag','newJuiceP500','newJuiceP1000','newJuiceIng','newJuiceBen','newJuiceImg'].forEach(id=>document.getElementById(id).value='');
  refreshStorefront(); renderAdmin(); showToast('✓ '+name+' agregado al menú de jugos');
};
document.getElementById('addSaladBtn').onclick=()=>{
  const msg=document.getElementById('addSaladMsg');
  const name=document.getElementById('newSaladName').value.trim();
  const ing=document.getElementById('newSaladIng').value.trim();
  const price=parseInt(document.getElementById('newSaladPrice').value,10);
  if(!name||!ing||isNaN(price)){ msg.textContent='Completa nombre, qué lleva y el precio.'; return; }
  msg.textContent='';
  const img=document.getElementById('newSaladImg').value.trim()||'assets/ensalada-verde-la-base.jpg';
  SALADS.push({id:slugify(name),name:name,tag:document.getElementById('newSaladTag').value.trim()||'Ensalada',img:img,alt:'Foto de '+name,ingredients:ing,benefit:document.getElementById('newSaladBen').value.trim(),price:price,soldOut:false});
  ['newSaladName','newSaladTag','newSaladPrice','newSaladIng','newSaladBen','newSaladImg'].forEach(id=>document.getElementById(id).value='');
  refreshStorefront(); renderAdmin(); showToast('✓ '+name+' agregada a ensaladas');
};
document.getElementById('addSpecialBtn').onclick=()=>{
  const msg=document.getElementById('addSpecialMsg');
  const name=document.getElementById('newSpecialName').value.trim();
  const ing=document.getElementById('newSpecialIng').value.trim();
  const price=parseInt(document.getElementById('newSpecialPrice').value,10);
  if(!name||!ing||isNaN(price)){ msg.textContent='Completa nombre, qué lleva / en qué consiste y el precio.'; return; }
  msg.textContent='';
  const img=document.getElementById('newSpecialImg').value.trim()||'assets/jugo-naranja.jpg';
  SPECIALS.push({id:slugify(name),name:name,tag:document.getElementById('newSpecialTag').value.trim()||'Especial',img:img,alt:'Foto de '+name,ingredients:ing,benefit:document.getElementById('newSpecialBen').value.trim(),price:price,soldOut:false});
  ['newSpecialName','newSpecialTag','newSpecialPrice','newSpecialIng','newSpecialBen','newSpecialImg'].forEach(id=>document.getElementById(id).value='');
  refreshStorefront(); renderAdmin(); showToast('⭐ Especial publicado: '+name);
};
/* Exportar para VS Code */
function cleanForExport(p,isJuice){
  const o={id:p.id,name:p.name};
  if(isJuice) o.cat=p.cat;
  o.tag=p.tag; o.img=(p.img&&p.img.indexOf('data:')===0)?'assets/REEMPLAZA-ESTA-FOTO.jpg':p.img;
  o.alt=p.alt||('Foto de '+p.name); o.ingredients=p.ingredients; o.benefit=p.benefit||'';
  if(isJuice){ o.p500=p.p500; o.p1000=p.p1000; } else { o.price=p.price; }
  o.soldOut=!!p.soldOut;
  return o;
}
function exportData(){
  return {jugos:JUICES.map(p=>cleanForExport(p,true)),ensaladas:SALADS.map(p=>cleanForExport(p,false)),especiales:SPECIALS.map(p=>cleanForExport(p,false))};
}
document.getElementById('exportJsonBtn').onclick=()=>{
  const blob=new Blob([JSON.stringify(exportData(),null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='menu.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  document.getElementById('exportMsg').textContent='✓ menu.json descargado. Guárdalo en la carpeta de tu proyecto en VS Code.';
};
document.getElementById('exportJsBtn').onclick=()=>{
  const d=exportData();
  const txt='let JUICES='+JSON.stringify(d.jugos,null,1)+';\nlet SALADS='+JSON.stringify(d.ensaladas,null,1)+';\nlet SPECIALS='+JSON.stringify(d.especiales,null,1)+';';
  const done=()=>{ document.getElementById('exportMsg').textContent='✓ Código copiado. Pégalo en tu index.html reemplazando los arreglos JUICES, SALADS y SPECIALS.'; showToast('📋 Código JS copiado'); };
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done).catch(()=>{ fallbackCopy(txt); done(); }); }
  else { fallbackCopy(txt); done(); }
};
function fallbackCopy(txt){
  const ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0';
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand('copy'); }catch(_){}
  ta.remove();
}

/* ========== CARD SWAP — 6 destacadas, arrastrable (dedo + mouse) ========== */
(function(){
  const stage=document.getElementById('swapStage'); if(!stage) return;
  const HAS_GSAP=!!window.gsap;
  const featured=JUICES.slice(0,6);
  let suppressClick=false, suppressTimer=null;
  function markSuppress(){ suppressClick=true; clearTimeout(suppressTimer); suppressTimer=setTimeout(()=>{ suppressClick=false; },350); }
  const cards=featured.map((j)=>{
    const b=document.createElement('button'); b.type='button'; b.className='swap-card'; b.dataset.productId=j.id; b.setAttribute('aria-label',j.name+'. Toca para personalizar, desliza para cambiar de carta');
    b.innerHTML=`<img src="${j.img}" alt="${j.alt}" decoding="async" draggable="false"><span class="sc-price">$${j.p500} · 500 ml · </span><span class="sc-body" style="display:block"><h3>${j.name}</h3><p>${j.ingredients}</p> · </span>`;
    b.addEventListener('click',()=>{ if(suppressClick) return; openSheet(b.dataset.productId, b.querySelector('img')); });
    /* Evita que el navegador inicie un drag de imagen/botón y robe el gesto */
    b.addEventListener('dragstart',e=>e.preventDefault());
    stage.appendChild(b); return b;
  });
  const dotsWrap=document.getElementById('swapDots');
  const dotBtns=featured.map((j,i)=>{ const d=document.createElement('button'); d.type='button'; d.textContent=i+1; d.setAttribute('aria-label','Ver '+j.name); d.addEventListener('click',()=>{ bringToFront(i); resetAutoplay(); }); dotsWrap.appendChild(d); return d; });
  function updateDots(){ dotBtns.forEach((d,i)=>{ const on=order[0]===i; d.classList.toggle('active',on); if(on) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); }); }

  const isMobile=window.innerWidth<560;
  /* Con 6 cartas el abanico se compacta para que quepa sin salirse */
  const cardDistance=isMobile?5:8, verticalDistance=isMobile?8:10, skewAmount=2, delay=4600, dropY=isMobile?95:135;
  const config={ease:'elastic.out(0.6,0.9)',durDrop:1.35,durMove:1.35,durReturn:1.35,promoteOverlap:0.9,returnDelay:0.05};
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let order=cards.map((_,i)=>i); let tl=null; let interval=null;
  let stageVisible=true, isDragging=false, isHovering=false, animating=false;
  if('IntersectionObserver' in window){
    new IntersectionObserver(es=>{ stageVisible=es[0].isIntersecting; },{threshold:0.05}).observe(stage);
  }
  function startAutoplay(){
    if(reduced) return;
    clearInterval(interval);
    interval=setInterval(()=>{ if(stageVisible && !document.hidden && !isDragging && !isHovering && !animating) swap(); },delay);
  }
  function stopAutoplay(){ clearInterval(interval); interval=null; }
  function resetAutoplay(){ stopAutoplay(); if(!isDragging && !isHovering) startAutoplay(); }
  function makeSlot(i){ return {x:i*cardDistance, y:-i*verticalDistance, z:-i*cardDistance*1.5, zIndex:cards.length-i}; }
  function transformFor(slot, extraX, extraY){ return `translate(-50%,-50%) translate(${slot.x+(extraX||0)}px, ${(slot.y+(extraY||0))}px) translateZ(${slot.z}px) skewY(${skewAmount}deg)`; }
  function placeNow(el,slot){
    if(HAS_GSAP){ gsap.killTweensOf(el); gsap.set(el,{x:slot.x,y:slot.y,z:slot.z,xPercent:-50,yPercent:-50,skewY:skewAmount,rotation:0,transformOrigin:'center center',zIndex:slot.zIndex,force3D:true}); }
    else { el.style.transition='none'; el.style.transform=transformFor(slot); el.style.zIndex=slot.zIndex; el.style.transformOrigin='center center'; }
  }
  cards.forEach((c,i)=>placeNow(c,makeSlot(i)));
  updateDots();
  function swapVanilla(){
    if(order.length<2 || animating) return;
    animating=true;
    const [front,...rest]=order; const elFront=cards[front]; if(!elFront){ animating=false; return; }
    const frontSlot=makeSlot(0); const backSlot=makeSlot(cards.length-1);
    const dropAnim=elFront.animate([
      {transform:transformFor(frontSlot,0)},
      {transform:transformFor(frontSlot,0,dropY), offset:0.45},
      {transform:transformFor(backSlot,0)}
    ],{duration:1100, easing:'cubic-bezier(.34,1.56,.64,1)', fill:'forwards'});
    elFront.style.zIndex=1;
    rest.forEach((idx,i)=>{ const el=cards[idx]; const slot=makeSlot(i); el.style.zIndex=slot.zIndex; el.style.transition='transform 800ms cubic-bezier(.34,1.4,.64,1)'; el.style.transform=transformFor(slot); });
    let finished=false;
    const finish=()=>{ if(finished)return; finished=true; elFront.style.transform=transformFor(backSlot); elFront.style.zIndex=backSlot.zIndex; if(order[0]===front){ order=[...rest,front]; } dropAnim.cancel(); animating=false; updateDots(); };
    dropAnim.onfinish=finish;
    setTimeout(()=>{ if(animating) finish(); },1250);
  }
  function swap(){
    if(animating || isDragging) return;
    if(reduced){ const [f,...r]=order; order=[...r,f]; order.forEach((ci,si)=>placeNow(cards[ci],makeSlot(si))); updateDots(); return; }
    if(!HAS_GSAP){ swapVanilla(); return; }
    if(order.length<2) return;
    animating=true;
    const [front,...rest]=order; const elFront=cards[front]; if(!elFront){ animating=false; return; }
    if(tl) tl.kill();
    tl=gsap.timeline({onComplete:()=>{ animating=false; updateDots(); }});
    tl.to(elFront,{y:'+='+dropY,duration:config.durDrop,ease:config.ease});
    tl.addLabel('promote',`-=${config.durDrop*config.promoteOverlap}`);
    rest.forEach((idx,i)=>{ const el=cards[idx]; const slot=makeSlot(i); tl.set(el,{zIndex:slot.zIndex},'promote'); tl.to(el,{x:slot.x,y:slot.y,z:slot.z,duration:config.durMove,ease:config.ease},`promote+=${i*0.12}`); });
    const backSlot=makeSlot(cards.length-1);
    tl.addLabel('return',`promote+=${config.durMove*config.returnDelay}`);
    tl.call(()=>gsap.set(elFront,{zIndex:backSlot.zIndex}),null,'return');
    tl.to(elFront,{x:backSlot.x,y:backSlot.y,z:backSlot.z,duration:config.durReturn,ease:config.ease},'return');
    tl.call(()=>{ order=[...rest,front]; updateDots(); });
  }
  function swapPrev(){
    if(animating || isDragging || order.length<2) return;
    if(reduced){ const last0=order[order.length-1]; order=[last0,...order.slice(0,-1)]; order.forEach((ci,si)=>placeNow(cards[ci],makeSlot(si))); updateDots(); return; }
    const last=order[order.length-1]; const rest=order.slice(0,-1);
    const newOrder=[last,...rest];
    animating=true;
    if(HAS_GSAP){
      if(tl) tl.kill();
      /* La última carta salta al frente cayendo desde arriba, las demás retroceden un lugar */
      const elFront=cards[last]; const frontSlot=makeSlot(0);
      gsap.set(elFront,{zIndex:99});
      tl=gsap.timeline({onComplete:()=>{ order=newOrder; animating=false; updateDots(); }});
      tl.fromTo(elFront,{y:frontSlot.y-dropY*0.7},{x:frontSlot.x,y:frontSlot.y,z:frontSlot.z,duration:1.1,ease:config.ease},0);
      rest.forEach((idx,i)=>{ const el=cards[idx]; const slot=makeSlot(i+1); tl.set(el,{zIndex:slot.zIndex},0); tl.to(el,{x:slot.x,y:slot.y,z:slot.z,duration:1.1,ease:config.ease},i*0.1); });
      tl.call(()=>{ gsap.set(elFront,{zIndex:frontSlot.zIndex}); order=newOrder; updateDots(); });
    } else {
      newOrder.forEach((cardIdx,slotIdx)=>{ const el=cards[cardIdx]; const slot=makeSlot(slotIdx); el.style.zIndex=slot.zIndex; el.style.transition='transform 800ms cubic-bezier(.34,1.4,.64,1)'; el.style.transform=transformFor(slot); });
      order=newOrder; setTimeout(()=>{ animating=false; updateDots(); },850); updateDots();
    }
  }
  function bringToFront(targetIdx){
    if(animating) return;
    let guard=0; while(order[0]!==targetIdx && guard<cards.length){ const [f,...r]=order; order=[...r,f]; guard++; }
    order.forEach((cardIdx,slotIdx)=>placeNow(cards[cardIdx],makeSlot(slotIdx)));
    updateDots();
    if(HAS_GSAP) gsap.fromTo(cards[targetIdx],{scale:.96},{scale:1,duration:.5,ease:'power2.out'});
    else { const s0=makeSlot(0); cards[targetIdx].animate([{transform:transformFor(s0)+' scale(.96)'},{transform:transformFor(s0)}],{duration:450,easing:'ease-out'}); }
  }
  /* Flechas */
  const prevBtn=document.getElementById('swapPrev'), nextBtn=document.getElementById('swapNext');
  if(nextBtn) nextBtn.addEventListener('click',()=>{ swap(); resetAutoplay(); });
  if(prevBtn) prevBtn.addEventListener('click',()=>{ swapPrev(); resetAutoplay(); });

  /* ===== Arrastre con dedo (touch) y mouse (Pointer Events) =====
     La carta del frente sigue el dedo/cursor; al soltarla más allá del
     umbral sale disparada y entra la siguiente (o la anterior si se
     arrastró hacia la derecha/abajo según el eje dominante). Si no llega
     al umbral, regresa elástica a su lugar. Un toque corto sin arrastrar
     sigue abriendo la ventana del producto. */
  const THRESHOLD=64;
  let pId=null, startX=0, startY=0, dx=0, dy=0, moved=false;
  function frontEl(){ return cards[order[0]]; }
  function dragApply(){
    const el=frontEl(); if(!el) return;
    const slot=makeSlot(0);
    const followY=dy*0.35, rot=Math.max(-7,Math.min(7,dx*0.045));
    if(HAS_GSAP){ gsap.killTweensOf(el); gsap.set(el,{x:slot.x+dx,y:slot.y+followY,z:slot.z,xPercent:-50,yPercent:-50,skewY:skewAmount,rotation:rot,transformOrigin:'center center',zIndex:slot.zIndex,force3D:true}); }
    else { el.style.transition='none'; el.style.transform=transformFor(slot,dx,followY)+` rotate(${rot}deg)`; }
  }
  function snapBack(){
    const el=frontEl(); if(!el) return;
    const slot=makeSlot(0);
    if(HAS_GSAP){ gsap.to(el,{x:slot.x,y:slot.y,z:slot.z,rotation:0,duration:.7,ease:'elastic.out(0.7,0.8)'}); }
    else { el.style.transition='transform 550ms cubic-bezier(.34,1.4,.64,1)'; el.style.transform=transformFor(slot); }
  }
  stage.addEventListener('pointerdown',e=>{
    if(animating || pId!==null) return;
    /* Solo la carta del frente se arrastra; las de atrás se cambian con flechas/puntos */
    if(!e.target.closest || !frontEl().contains(e.target)) return;
    pId=e.pointerId; startX=e.clientX; startY=e.clientY; dx=0; dy=0; moved=false;
    isDragging=true; stage.classList.add('dragging');
    stopAutoplay();
    if(tl && tl.pause) tl.pause();
    try{ stage.setPointerCapture(pId); }catch(_){}
  });
  stage.addEventListener('pointermove',e=>{
    if(!isDragging || e.pointerId!==pId) return;
    dx=e.clientX-startX; dy=e.clientY-startY;
    if(!moved && Math.hypot(dx,dy)>7){ moved=true; markSuppress(); }
    if(moved) dragApply();
  });
  function endDrag(e){
    if(!isDragging || (e && e.pointerId!==pId)) return;
    const wasMoved=moved, fdx=dx, fdy=dy;
    isDragging=false; pId=null; stage.classList.remove('dragging');
    if(tl && tl.play && !animating) tl.play();
    if(wasMoved){
      markSuppress();
      const useX=Math.abs(fdx)>=Math.abs(fdy);
      const dist=useX?fdx:fdy;
      if(Math.abs(dist)>=THRESHOLD){
        /* Primero regresa la carta a su ranura sin animación larga y luego corre el cambio normal */
        placeNow(frontEl(),makeSlot(0));
        if(dist<0) swap(); else swapPrev();
      } else {
        snapBack();
      }
    }
    dx=0; dy=0; moved=false;
    /* El automático vuelve, pero no mientras se arrastra: aquí ya se soltó */
    setTimeout(()=>{ if(!isDragging && !isHovering) startAutoplay(); },600);
  }
  stage.addEventListener('pointerup',endDrag);
  stage.addEventListener('pointercancel',endDrag);

  if(!reduced){
    startAutoplay();
    stage.addEventListener('mouseenter',()=>{ isHovering=true; if(tl&&tl.pause&&animating)tl.pause(); stopAutoplay(); });
    stage.addEventListener('mouseleave',()=>{ isHovering=false; if(tl&&tl.play&&animating)tl.play(); if(!isDragging) startAutoplay(); });
  }
})();

/* ========== LIQUID METAL SHADER — versión frutal, optimizado ========== */
(function(){
  const canvas=document.getElementById('liquidCanvas'); const hero=document.getElementById('hero');
  const gl=canvas.getContext('webgl',{antialias:false,alpha:false});
  if(!gl){ hero.classList.add('no-webgl'); return; }
  const vs=`attribute vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }`;
  const fs=`precision highp float;
  uniform vec2 uRes; uniform float uTime; uniform float uIntensity;
  float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
  float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.03+vec2(17.3,9.1); a*=.5; } return v; }
  void main(){
    vec2 uv=(gl_FragCoord.xy*2.-uRes)/min(uRes.x,uRes.y);
    float t=uTime*0.08;
    vec2 q=vec2(fbm(uv*1.4+vec2(0.,t)), fbm(uv*1.4+vec2(5.2,1.3)-t));
    vec2 r=vec2(fbm(uv*1.4+3.*q+vec2(1.7,9.2)+.3*t), fbm(uv*1.4+3.*q+vec2(8.3,2.8)-.26*t));
    float f=fbm(uv*1.4+3.5*r);
    float ramp=smoothstep(0.28,0.72,f);
    float spec=pow(clamp(ramp,0.,1.),8.0);
    float dark=pow(1.-ramp,3.0);
    vec3 cream=vec3(0.995,0.965,0.885);
    vec3 cream2=vec3(0.985,0.905,0.700);
    vec3 honey=vec3(0.960,0.700,0.130);
    vec3 amber=vec3(0.905,0.540,0.045);
    vec3 olive=vec3(0.420,0.435,0.185);
    vec3 col=mix(cream,cream2,ramp);
    col=mix(col,honey,smoothstep(0.52,0.85,f + uIntensity*0.10));
    col=mix(col,amber,smoothstep(0.78,0.98,f + q.x*0.18));
    float vein=smoothstep(0.465,0.50,f)*(1.0-smoothstep(0.50,0.545,f));
    col=mix(col,olive,vein*0.38);
    col-=dark*0.05;
    col+=spec*vec3(0.30,0.22,0.06)*(0.7+uIntensity);
    gl_FragColor=vec4(col,1.);
  }`;
  function sh(type,src){ const s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s); return s; }
  const prog=gl.createProgram(); gl.attachShader(prog,sh(gl.VERTEX_SHADER,vs)); gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,fs)); gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){ hero.classList.add('no-webgl'); return; }
  gl.useProgram(prog);
  const buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(prog,'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const uRes=gl.getUniformLocation(prog,'uRes'), uTime=gl.getUniformLocation(prog,'uTime'), uInt=gl.getUniformLocation(prog,'uIntensity');
  let intensity=0, target=0;
  function resize(){
    const dpr=Math.min(window.devicePixelRatio||1,1.25);
    const scale=(window.innerWidth<760?0.5:0.65)*dpr;
    const w=hero.clientWidth, h=hero.clientHeight;
    canvas.width=Math.max(2,Math.floor(w*scale)); canvas.height=Math.max(2,Math.floor(h*scale));
    gl.viewport(0,0,canvas.width,canvas.height);
  }
  resize(); window.addEventListener('resize',resize);
  hero.addEventListener('pointermove',()=>target=1); hero.addEventListener('pointerleave',()=>target=0);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(time){ intensity+=(target-intensity)*0.04; gl.uniform2f(uRes,canvas.width,canvas.height); gl.uniform1f(uTime,time*0.001); gl.uniform1f(uInt,intensity); gl.drawArrays(gl.TRIANGLES,0,3); }
  if(reduced){ draw(1200); }
  else {
    let heroVisible=true, lastDraw=0;
    if('IntersectionObserver' in window){
      new IntersectionObserver(es=>{ heroVisible=es[0].isIntersecting; },{threshold:0.02}).observe(hero);
    }
    (function loop(ts){
      requestAnimationFrame(loop);
      if(!heroVisible || document.hidden) return;
      ts=ts||0;
      if(ts-lastDraw<33) return;
      lastDraw=ts;
      draw(ts);
    })(0);
  }
})();




