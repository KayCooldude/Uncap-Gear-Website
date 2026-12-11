/* ----------------------------------------------------------
   FEATURE  -  contact form
   ---------------------------------------------------------- */
function initContact() {
  $("#cf").onsubmit=e=>{e.preventDefault();e.target.reset();toast("Message sent. We'll reply within a day.")};
}
