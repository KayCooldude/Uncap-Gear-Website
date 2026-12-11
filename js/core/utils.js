/* ----------------------------------------------------------
   CORE  -  small helpers
   ---------------------------------------------------------- */
const $ = s => document.querySelector(s);
const R = n => "R" + n.toLocaleString("en-ZA");
// money format
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("s");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("s"),1800)}

/* Pictures: if an image file is missing, the category illustration is shown instead */
const imgOK = {}; // url -> true / false once checked by probe()
function imgFail(el) { el.outerHTML = ico(el.dataset.cat) }
document.addEventListener("error", e => { const el = e.target; if (el.tagName === "IMG" && el.dataset.cat) imgFail(el) }, true);
function probe(urls) {
  return Promise.all(urls.map(u => u in imgOK ? imgOK[u] : new Promise(r => {
    const i = new Image(); i.onload = () => r(imgOK[u] = true); i.onerror = () => r(imgOK[u] = false); i.src = u;
  })));
}
