/* ----------------------------------------------------------
   UI  -  scroll animations
   ---------------------------------------------------------- */
/* scroll reveal for cards, panels and text (plays once per element) */
const SEL=".sec-h p,.filters,.search,.panel,.card,.ctile";
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add("in");io.unobserve(t);setTimeout(()=>{t.classList.remove("rv","in");t.style.transitionDelay=""},1600)}}),{threshold:.12});
function reveal(sc){document.querySelectorAll(sc).forEach(r=>r.querySelectorAll(SEL).forEach(el=>{if(el.closest(".hero,dialog")||el.classList.contains("rv"))return;el.classList.add("rv");el.style.transitionDelay=[...el.parentNode.children].indexOf(el)%4*90+180+"ms";io.observe(el)}))}
/* Words of each section title slide up; sections rise in each time they scroll into view */
function initSectionAnimations() {
  document.querySelectorAll(".sec-h h2").forEach(h=>{let k=0;h.innerHTML=h.textContent.trim().split(" ").map(w=>`<span class="w"><i style="--k:${k++}">${w}</i></span>`).join(" ")});
  const sio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("in",e.isIntersecting)),{rootMargin:"0px 0px -12% 0px"});
  document.querySelectorAll(".wrap,.cats").forEach(w=>{w.classList.add("sx");sio.observe(w)});
  const bar=document.createElement("div");
  bar.className="pbar";
  document.body.append(bar);
  addEventListener("scroll",()=>{bar.style.transform="scaleX("+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+")"},{passive:true});
}
