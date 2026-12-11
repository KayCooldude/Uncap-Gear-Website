/* ----------------------------------------------------------
   CORE  -  shared state (cart, selected category, search text)
   ---------------------------------------------------------- */
let cart={},cat="All",q="";
try{cart=JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(cart))}catch(e){}};
