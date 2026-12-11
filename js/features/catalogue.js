/* ----------------------------------------------------------
   FEATURE  -  rental catalogue: product card, category chips, search
   ---------------------------------------------------------- */
const card=p=>`<article class="card"><button class="thumb" data-v="${p.id}" aria-label="View ${p.name} details"><img src="${p.img}" data-cat="${p.cat}" alt="" loading="lazy"><i>View</i></button><div class="cb"><small>${p.cat}</small><h3><button class="nm" data-v="${p.id}">${p.name}</button></h3><div class="price">${R(p.price)} <span>/ day</span></div><button class="add" data-a="${p.id}">Add to quotation</button></div></article>`;

/* The catalogue is drawn twice and kept in sync: the section on the home page and the separate "All gear" page */
const CAT_VIEWS = [
  { filters: "#filters", grid: "#catGrid", search: "#search" },
  { filters: "#gearFilters", grid: "#gearGrid", search: "#gearSearch" }
];

function renderCat() {
  const list = P.filter(p => (cat === "All" || p.cat === cat) && p.name.toLowerCase().includes(q));
  CAT_VIEWS.forEach(v => {
    $(v.filters).innerHTML = ["All", ...CATS].map(c => `<button class="chip ${c === cat ? "on" : ""}" data-c="${c}" aria-pressed="${c === cat}">${c}</button>`).join("");
    $(v.grid).innerHTML = list.length ? list.map(card).join("") : '<p class="empty">No gear matches. Try another category or search.</p>';
    if (typeof reveal === "function") reveal(v.grid);
  });
}

function initCatalogue() {
  CAT_VIEWS.forEach(v => {
    $(v.search).oninput = e => {
      CAT_VIEWS.forEach(o => { const s = $(o.search); if (s !== e.target) s.value = e.target.value });
      q = e.target.value.toLowerCase();
      renderCat();
    };
  });
}
