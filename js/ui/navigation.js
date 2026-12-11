/* ----------------------------------------------------------
   UI  -  menu, scroll-spy and full-page catalogue
   ---------------------------------------------------------- */
/* Highlights the menu link of the section in view */
function initScrollSpy() {
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.p===e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
  document.querySelectorAll(".page").forEach(p=>spy.observe(p));
}
/* Mobile dropdown menu */
function initMobileMenu() {
  const h=document.querySelector("header"),b=$("#burger");
  const set=o=>{h.classList.toggle("open",o);b.setAttribute("aria-expanded",String(o))};
  b.onclick=e=>{e.stopPropagation();set(!h.classList.contains("open"))};
  document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>set(false)));
  document.addEventListener("click",e=>{if(!h.contains(e.target))set(false)});
  addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
  addEventListener("scroll",()=>set(false),{passive:true});
}
/* The header link "Rental catalogue" opens the separate All gear page (#gear, body.gearpage).
   Every other link returns to the normal one-page scroll. */
function syncPageMode() {
  const id = location.hash.slice(1), isGear = id === "gear";
  const wasGear = document.body.classList.contains("gearpage");
  document.body.classList.toggle("gearpage", isGear);
  if (isGear) {
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.dataset.p === "gear"));
    scrollTo({ top: 0, behavior: "instant" });
    reveal("#gear");
  } else if (wasGear) {
    const el = document.getElementById(id);
    requestAnimationFrame(() => el ? el.scrollIntoView({ behavior: "instant" }) : scrollTo({ top: 0, behavior: "instant" }));
  }
}
function initPageMode() {
  addEventListener("hashchange", syncPageMode);
  syncPageMode();
}
