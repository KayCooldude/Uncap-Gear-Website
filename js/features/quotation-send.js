/* ----------------------------------------------------------
   FEATURE  -  send quotation: builds the PDF and prepares the email
   ---------------------------------------------------------- */
function sendQuotation() {
  const ids=Object.keys(cart),err=$("#err"),ok=$("#ok");
  err.textContent="";
  ok.textContent="";
  const name=$("#cn").value.trim(),email=$("#ce").value.trim();
  if(!ids.length){err.textContent="Add at least one item before sending a quotation.";return}
  if(!name||!/^\S+@\S+\.\S+$/.test(email)){err.textContent="Please enter your name and a valid email address.";return}
  if(!(window.jspdf&&window.jspdf.jsPDF)){err.textContent="The PDF tool could not load. Check your internet connection and try again.";return}
  const c = calcQuote(), { days, daily, fees, sub, vat } = c;
  const info={name,email,phone:$("#cp").value.trim(),notes:$("#cx").value.trim(),start:$("#start").value,end:$("#end").value,cm:$("#cm").selectedOptions[0].text,dm:$("#dm").selectedOptions[0].text};
  const ref="UQ-"+Date.now().toString().slice(-6),m=n=>"R"+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g," ");
  const d=new window.jspdf.jsPDF({unit:"pt",format:"a4"}),W=595,M=40;
  d.setFillColor(200,248,84);
  d.rect(0,0,W,76,"F");
  d.setTextColor(10,10,10);
  d.setFont("helvetica","bold");
  d.setFontSize(24);
  d.text("UNCAP GEAR",M,46);
  d.setFontSize(12);
  d.text("RENTAL QUOTATION",W-M,38,{align:"right"});
  d.setFont("helvetica","normal");
  d.setFontSize(10);
  d.text(ref+"  |  "+new Date().toLocaleDateString("en-ZA"),W-M,54,{align:"right"});
  let y=108;
  d.setFontSize(11);
  const kv=(k,v)=>{d.setFont("helvetica","bold");d.text(k,M,y);d.setFont("helvetica","normal");d.text(String(v),M+110,y);y+=16};
  kv("Name",info.name);
  kv("Email",info.email);
  if(info.phone)kv("Phone",info.phone);
  kv("Collection date",info.start);
  kv("Drop-off date",info.end);
  kv("Rental days",days);
  kv("Collection",info.cm);
  kv("Return",info.dm);
  if(info.notes){const l=d.splitTextToSize(info.notes,W-2*M-110);d.setFont("helvetica","bold");d.text("Notes",M,y);d.setFont("helvetica","normal");d.text(l,M+110,y);y+=16*l.length}
  y+=16;
  const head=()=>{d.setFillColor(10,10,10);d.rect(M,y-13,W-2*M,22,"F");d.setTextColor(200,248,84);d.setFont("helvetica","bold");d.setFontSize(10);d.text("Item",M+8,y+2);d.text("Qty",330,y+2,{align:"right"});d.text("Per day",420,y+2,{align:"right"});d.text("Total",W-M-8,y+2,{align:"right"});d.setTextColor(10,10,10);d.setFont("helvetica","normal");d.setFontSize(10.5);y+=26};
  head();
  ids.forEach(i=>{const p=P[i],q=cart[i];if(y>760){d.addPage();y=50;head()}d.text(d.splitTextToSize(p.name,260)[0],M+8,y);d.text(String(q),330,y,{align:"right"});d.text(m(p.price),420,y,{align:"right"});d.text(m(p.price*q*days),W-M-8,y,{align:"right"});d.setDrawColor(220);d.line(M,y+7,W-M,y+7);y+=22});
  if(y>640){d.addPage();y=60}
  y+=10;
  const tot=(k,v)=>{d.setFont("helvetica","normal");d.setFontSize(11);d.text(k,340,y);d.text(v,W-M-8,y,{align:"right"});y+=18};
  tot("Gear per day",m(daily));
  tot("x "+days+" day"+(days>1?"s":""),m(sub));
  tot("Delivery / collection",m(fees));
  if (VAT_RATE) tot("VAT ("+VAT_RATE*100+"%)",m(vat));
  y+=4;
  d.setFillColor(200,248,84);
  d.rect(330,y-16,W-M-330,26,"F");
  d.setFont("helvetica","bold");
  d.setFontSize(14);
  d.text("TOTAL",340,y+2);
  d.text(m(c.total),W-M-8,y+2,{align:"right"});
  d.setFont("helvetica","normal");
  d.setFontSize(9);
  d.setTextColor(95,95,95);
  d.text("Estimate only. Final pricing and availability are confirmed by Uncap Gear. "+(VAT_RATE?"VAT at "+VAT_RATE*100+"% is included in the total.":"Rates are per day (24 hours) in ZAR."),M,812);
  const file=new File([d.output("blob")],ref+".pdf",{type:"application/pdf"});
  d.save(ref+".pdf");
  const lines=ids.map(i=>"- "+cart[i]+" x "+P[i].name).join("\n");
  const body="Hello Uncap Gear,\n\nPlease find my quotation "+ref+" (PDF attached).\n\nName: "+name+"\nEmail: "+email+(info.phone?"\nPhone: "+info.phone:"")+"\nCollection: "+info.start+"\nDrop-off: "+info.end+" ("+days+" day"+(days>1?"s":"")+")\n\n"+lines+"\n\nTotal: "+m(c.total)+(info.notes?"\n\nNotes: "+info.notes:"")+"\n";
  const mail=()=>{location.href="mailto:"+COMPANY_EMAIL+"?subject="+encodeURIComponent("Quotation request "+ref+" - "+name)+"&body="+encodeURIComponent(body);ok.textContent="Your PDF was downloaded and an email to Uncap Gear was opened. Please attach the PDF "+ref+".pdf to it and send."};
  if(QUOTE_ENDPOINT){const fd=new FormData();fd.append("ref",ref);fd.append("name",name);fd.append("email",email);fd.append("phone",info.phone);fd.append("notes",info.notes);fd.append("total",m(c.total));fd.append("message",body);fd.append("quotation",file);
    fetch(QUOTE_ENDPOINT,{method:"POST",body:fd}).then(r=>{if(!r.ok)throw 0;ok.textContent="Quotation "+ref+" was sent to Uncap Gear. A PDF copy was downloaded to your device."}).catch(mail)}else mail();
}
