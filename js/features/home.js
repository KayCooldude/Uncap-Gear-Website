/* ----------------------------------------------------------
   FEATURE  -  home page: most hired, category slider, announcement bar
   ---------------------------------------------------------- */
function renderHome(){
  $("#catTiles").innerHTML=CATS.map(c=>`<button class="ctile" data-k="${c}"><span class="timg"><img src="${CATEGORY_IMG_DIR}${slug(c)}.${IMG_EXT}" data-cat="${c}" alt="" loading="lazy"></span><span class="pill">${c}</span></button>`).join("");
  $("#hiredGrid").innerHTML=P.filter(p=>p.top).map(card).join("");
  const w=CATS.join("  ·  ");
  $("#marq").innerHTML=(w+"  ·  ").repeat(4);
}
function renderAnnouncement() {
  $("#ann").textContent=("Rent by the day  ·  Collect in store or get it delivered  ·  Build your quotation in minutes  ·  ").repeat(8);
}
function initCategorySlider() {
  const tr=$("#catTiles"),pv=$("#cPrev"),nx=$("#cNext");
  const upd=()=>{pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft>tr.scrollWidth-tr.clientWidth-4};
  pv.onclick=()=>tr.scrollBy({left:-tr.clientWidth,behavior:"smooth"});
  nx.onclick=()=>tr.scrollBy({left:tr.clientWidth,behavior:"smooth"});
  tr.addEventListener("scroll",upd,{passive:true});
  addEventListener("resize",upd);
  upd();
  let dn=false,sx=0,sl=0,mv=false;
  tr.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;dn=true;sx=e.clientX;sl=tr.scrollLeft});
  addEventListener("pointerup",()=>dn=false);
  tr.addEventListener("pointermove",e=>{if(dn&&Math.abs(e.clientX-sx)>6){tr.style.scrollSnapType="none";tr.style.scrollBehavior="auto";mv=true;tr.scrollLeft=sl-(e.clientX-sx)}});
  tr.addEventListener("pointerup",()=>{tr.style.scrollSnapType="";tr.style.scrollBehavior=""});
  tr.addEventListener("click",e=>{if(mv){e.stopPropagation();e.preventDefault();mv=false}},true);
}
