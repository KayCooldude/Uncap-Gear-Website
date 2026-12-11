/* ----------------------------------------------------------
   CONFIG  -  site settings you are likely to change
   ---------------------------------------------------------- */
const COMPANY_EMAIL = "rentals@uncapgear.co.za"; // address that receives quotations
const QUOTE_ENDPOINT = ""; // optional: server / form-service URL that emails the PDF automatically
const VAT_RATE = 0; // 0 = prices exactly as in the brochure, no VAT line. Use 0.15 to add 15% VAT to quotations
const STORAGE_KEY = "uq"; // browser storage key for the saved quotation
const YT_SEARCH_URL = "https://www.youtube.com/results?search_query="; // used when a product has no yt link

/* Image locations (see assets/images/README.txt). Missing files fall back to the category illustration. */
const IMG_EXT = "jpg"; // extension of your product and category photos: jpg, png or webp
const PRODUCT_IMG_DIR = "assets/images/products/";
const CATEGORY_IMG_DIR = "assets/images/categories/";
const GIF_DIR = "assets/gifs/"; // 360-degree GIFs
