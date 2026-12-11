/* ----------------------------------------------------------
   MAIN  -  starts everything (runs last)
   ---------------------------------------------------------- */
initCatalogue();
initQuotation();
initProductModal();
initContact();
initClickEvents();
renderAnnouncement();
renderHome();
renderCat();
renderQ();
initCategorySlider();
initSectionAnimations();
reveal("body");
initScrollSpy();
initMobileMenu();
initPageMode();

/* hero picture is in the HTML, so check it once (it may have failed before the scripts loaded) */
document.querySelectorAll(".tile img").forEach(i => { if (i.complete && i.naturalWidth === 0) imgFail(i) });
