/* ----------------------------------------------------------
   FEATURE  -  quotation (cart): dates, totals, list
   ---------------------------------------------------------- */
/* dates */
const iso=d=>d.toISOString().slice(0,10),addD=(s,n)=>{const d=new Date(s+"T00:00");d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>Math.round((new Date(b+"T00:00")-new Date(a+"T00:00"))/864e5);
function initQuotation() {
  $("#start").value=iso(new Date());
  $("#start").min=iso(new Date());
  const syncEnd=()=>{$("#end").value=addD($("#start").value,Math.max(1,+$("#days").value||1)-1)};
  syncEnd();
  $("#start").oninput=()=>{syncEnd();renderQ()};
  $("#days").oninput=()=>{syncEnd();renderQ()};
  $("#end").oninput=()=>{const n=diff($("#start").value,$("#end").value)+1;if(n>=1)$("#days").value=n;renderQ()};
  ["cm","dm"].forEach(i=>$("#"+i).onchange=renderQ);
  $("#send").onclick = sendQuotation;
}
/* Works out every number of the quotation in one place (used by the page and the PDF) */
function calcQuote() {
  const ids = Object.keys(cart), days = Math.max(1, +$("#days").value || 1);
  const daily = ids.reduce((s, i) => s + P[i].price * cart[i], 0);
  const fees = +$("#cm").value + +$("#dm").value;
  const sub = daily * days, vat = Math.round((sub + fees) * VAT_RATE);
  return { ids, days, daily, fees, sub, vat, total: sub + fees + vat };
}
function renderQ(){
  const {ids,days,daily,fees,sub,vat,total}=calcQuote();
  $("#badge").textContent=ids.reduce((s,i)=>s+cart[i],0);
  $("#qItems").innerHTML=ids.length?ids.map(i=>{const p=P[i];return`<div class="row"><div class="mini"><img src="${p.img}" data-cat="${p.cat}" alt="" loading="lazy"></div><div><b class="pn">${p.name}</b><br><small style="color:var(--muted)">${p.cat} · ${R(p.price)} / day</small><br><span class="qty"><button data-m="${i}" aria-label="Fewer">−</button><span>${cart[i]}</span><button data-p="${i}" aria-label="More">+</button></span> <button class="rm" data-r="${i}">Remove</button></div><strong>${R(p.price*cart[i]*days)}</strong></div>`}).join(""):'<p class="empty">Your quotation is empty.<br><a href="#catalogue">Browse the rental catalogue</a> to add gear.</p>';
  $("#sum").innerHTML=`<div><span>Gear per day</span><span>${R(daily)}</span></div><div><span>× ${days} day${days>1?"s":""}</span><span>${R(sub)}</span></div><div><span>Delivery / collection</span><span>${R(fees)}</span></div>${VAT_RATE?`<div><span>VAT (${VAT_RATE*100}%)</span><span>${R(vat)}</span></div>`:""}<div class="t"><span>Total</span><span>${R(total)}</span></div>`;
  save();
}
