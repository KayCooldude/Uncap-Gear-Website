UNCAP GEAR - project guide
Open index.html in a browser. No build step is needed.

FILE MAP (each layer has one job)
index.html                 Page structure: header, sections, footer, pop-up
css/01-variables.css       Colours, font and tokens. Change the whole look here.
css/02-base.css            Reset, typography, focus
css/03-layout.css          Announcement bar, header, menu, section wrappers, footer
css/04-components.css      Buttons, chips, cards, panels, forms, pop-up shell, toast
css/05-sections.css        Hero, most hired, category slider, catalogue page, quotation, contact, product pop-up
css/06-animations.css      Keyframes, scroll reveal, progress bar
css/07-responsive.css      Tablet and phone rules, reduced motion
js/config.js               Company email, email endpoint, VAT rate, image folders   <- edit first
js/data/categories.js      Category list
js/data/products.js        Products, prices, most hired flag, photo / GIF / YouTube fields
js/data/icons.js           Category illustrations
js/data/content.js         Default descriptions and how-to-use steps per category
js/core/                   Helpers (utils.js) and shared state (state.js)
js/features/               catalogue, home, quotation, quotation-send (PDF + email), product-modal, contact
js/ui/                     animations, navigation (menu, scroll-spy, separate All gear page), events (all clicks)
js/main.js                 Starts everything (runs last)
Scripts load in the order listed in index.html; keep that order if you add files.

COMMON CHANGES
Font:           Neue Haas Grotesk Display Medium. Put your licensed files in assets/fonts/ (see the README there). The font name is set once: --font in css/01-variables.css
Colours:        css/01-variables.css
Products:       js/data/products.js (category, name, price per day, most hired 1/0)
Pictures:       see assets/images/README.txt and PRODUCT-IMAGE-NAMES.txt. Save files with those exact names and the site picks them up (logo, hero, category tiles, product photos, extra views, 360 GIFs).
YouTube video:  set yt on a product. If empty, a YouTube search for the product opens.
Email address:  COMPANY_EMAIL in js/config.js
VAT rate:       VAT_RATE in js/config.js
Delivery fees:  the two <select> lists (id cm and dm) in index.html, value = fee in rand
Category text:  the <h2> in the categories section of index.html

QUOTATION EMAIL + PDF
"Send quotation" builds a PDF (jsPDF, needs internet), downloads it, and opens an email to COMPANY_EMAIL with the details; the customer attaches the PDF.
For fully automatic sending (PDF attached) set QUOTE_ENDPOINT in js/config.js to a server or form service that accepts a multipart POST and emails it to you. A browser alone cannot send email.

HOSTING AS ONE FILE
python3 build-single-file.py   ->  creates uncap-gear-single-file.html

BROCHURE UPDATE
The 35 products, prices (per day, ZAR) and item codes come from the Uncap Gear brochure: see PRODUCT-IMAGE-NAMES.txt for the full list and the picture file used by each item.
Pictures were taken from assets/Gear Pictures (kept untouched), tidied to square web-size JPGs and saved in assets/images/products/ and assets/images/categories/.
Items without pictures yet: Light Stand (it shows an illustration until you add the file). The Sony Alpha A7S III now has 4 views (front, back, top, side).
Hero GIF: assets/gifs/hero-gear.gif (camera, lens and light) fills the lime square at the top of the home page. Replace the file to change it; its size is --hero-tile in css/01-variables.css.
Pictures in assets/Gear Pictures for items that are not in the brochure (MacBook, SmallRig cage and handle, Variable ND, UV filter, EF-E adapter, sandbags, camera carts, Photoolex tube light, Dixon mics, TV trolley) are not used on the site.
VAT: VAT_RATE in js/config.js is 0, so quotation totals equal the brochure rates x days. Set 0.15 to add 15% VAT.
Delivery / collection fees (the R250 options on the quotation) are NOT in the brochure: change or remove them in index.html (selects cm and dm).
Contact details on the Contact section and the quotation email address come from the brochure (rentals@uncapgear.co.za, www.uncapgear.co.za, +27 82 123 4567).
Card hover (lime gradient fading down the picture tile) is in css/04-components.css under "Card hover".
