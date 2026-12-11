/* ----------------------------------------------------------
   FEATURE  -  product pop-up: picture views, description, how to use, YouTube link
   ---------------------------------------------------------- */
/* product detail: views, description, how to use */
let modalId = null;
function showP(id, vi) {
  modalId = id;
  const p = P[id];
  /* picture views: your own list (views) or <slug>.jpg plus <slug>-2 / -3 / -4 when those files exist */
  const cands = p.views.length ? p.views : [p.img, ...[2, 3, 4].map(n => PRODUCT_IMG_DIR + p.slug + "-" + n + "." + IMG_EXT)];
  const found = cands.filter(u => imgOK[u] !== false), gifOK = imgOK[p.gif] === true;
  const tabs = found.length ? [...found.map((u, i) => ["View " + (i + 1), u]), ["360°", "spin"]] : [["Front", ""], ["Side", "rotateY(-55deg)"], ["Top", "rotateX(55deg)"], ["Back", "scaleX(-1)"], ["360°", "spin"]];
  const cur = tabs[vi] || tabs[0], v = cur[1];
  const spin = gifOK ? `<img src="${p.gif}" alt="${p.name} 360° view">` : `<div class="spin3">${ico(p.cat)}</div>`;
  const stage = v === "spin" ? spin : (found.length ? `<img src="${v}" data-cat="${p.cat}" alt="${p.name}">` : `<div class="ill" style="transform:${v}">${ico(p.cat)}</div>`);
  const label = (t, i) => found.length && i < found.length ? `<img src="${t[1]}" alt="${t[0]}">` : t[0];
  const yt = p.yt || YT_SEARCH_URL + encodeURIComponent(p.name + " tutorial");
  $("#pd").innerHTML = `<button class="x" onclick="dlg.close()" aria-label="Close">×</button><div class="pdg"><div><div class="stage">${stage}</div><div class="thumbs">${tabs.map((t, i) => `<button class="${i === tabs.indexOf(cur) ? "on" : ""}" data-w="${id},${i}" aria-label="${t[0]}">${label(t, i)}</button>`).join("")}</div></div>
  <div class="pinfo"><small>${p.cat}${p.code ? " · Code " + p.code : ""}</small><h2>${p.name}</h2><div class="price">${R(p.price)} <span>/ day</span></div><p>${p.desc || DESC[p.cat]}</p>${found.length || gifOK ? "" : '<p class="hint">Illustrative views. Add photos to assets/images/products/ to show the real item.</p>'}<button class="btn" style="border:0;margin-top:8px" data-a="${p.id}">Add to quotation</button></div>
  <div class="how"><h3>How to use</h3><ol>${(p.how || HOW[p.cat]).map(x => `<li>${x}</li>`).join("")}</ol><a class="btn" target="_blank" rel="noopener" href="${yt}">Watch the video tutorial on YouTube</a></div></div>`;
  /* once we know which picture files really exist, redraw if the list changed */
  probe([...cands, p.gif]).then(() => {
    if (modalId !== id || !dlg.open) return;
    if (cands.filter(u => imgOK[u] !== false).length !== found.length || (imgOK[p.gif] === true) !== gifOK) showP(id, vi);
  });
}

function initProductModal() {
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
}
