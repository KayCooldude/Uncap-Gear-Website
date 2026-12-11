IMAGES GUIDE
Drop your pictures in these folders with the file names listed in PRODUCT-IMAGE-NAMES.txt (project root). Nothing else to edit: the site finds them by name.
If a picture is missing, an illustration is shown, so the site never breaks.

WHERE EACH PICTURE GOES AND THE BEST SIZE
logo.png                    Header logo. Transparent PNG (or SVG), DARK colour because the header is lime. Height about 80-100px. Included: your logo, already converted.
logo-tan.png                Same logo in its original tan, for dark backgrounds (not used yet).
logo-original.png           Your original upload, untouched.
favicon.png                 Browser tab icon, square, 128x128. Included.
hero.png                    Picture in the lime square at the top of the home page. Square, 400x400, transparent PNG works best. Optional.
categories/<name>.jpg       "Hire by Category" tiles. Square, 600x600.
products/<name>.jpg         Main product photo. Square, 1200x1200, subject centred (cards crop it to 4:3).
products/<name>-2.jpg ...   Extra views (-2, -3, -4) shown as thumbnails in the product pop-up.
../gifs/<name>.gif          360-degree GIF, shown under the "360" tab in the pop-up. Square, about 600x600, under 3 MB.
Use JPG or WebP for photos, PNG for anything with a transparent background. Keep each photo under about 300 KB so the site stays fast.

CHANGING HOW PICTURES FIT
css/01-variables.css
  --img-fit: cover;     fills every frame and crops the edges (good for lifestyle photos)
  --img-fit: contain;   shows the whole product with grey around it (good for product-on-white photos)
  --logo-height: 32px;  header logo size
Other picture styling (rounded corners, hover zoom): css/04-components.css (cards) and css/05-sections.css (tiles, pop-up, quotation thumbnails).

USING A DIFFERENT EXTENSION OR FOLDER
js/config.js: IMG_EXT (jpg, png or webp), PRODUCT_IMG_DIR, CATEGORY_IMG_DIR, GIF_DIR.
To point one product at any file, set img, views or gif on it in js/data/products.js.
