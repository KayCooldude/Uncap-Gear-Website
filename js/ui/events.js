/* ----------------------------------------------------------
   UI  -  one click handler for every data-* button on the site
   ---------------------------------------------------------- */
function initClickEvents() {
  document.addEventListener("click",e=>{
    const t=e.target.closest("button");if(!t)return;const d=t.dataset;
    if(d.a!==undefined){cart[d.a]=(cart[d.a]||0)+1;renderQ();toast(P[d.a].name+" added to quotation")}
    if(d.c){cat=d.c;renderCat()}
    if(d.p!==undefined){cart[d.p]++;renderQ()}
    if(d.m!==undefined){if(--cart[d.m]<1)delete cart[d.m];renderQ()}
    if(d.r!==undefined){delete cart[d.r];renderQ()}
    if(d.v!==undefined){showP(+d.v,0);if(!dlg.open)dlg.showModal()}
    if(d.w!==undefined){const[a,b]=d.w.split(",");showP(+a,+b)}
    if(d.k){cat=d.k;q="";CAT_VIEWS.forEach(v=>$(v.search).value="");renderCat();document.getElementById("catalogue").scrollIntoView({behavior:"smooth"})}
  });
}
