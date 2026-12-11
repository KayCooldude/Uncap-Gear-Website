/* ----------------------------------------------------------
   DATA  -  products
   ---------------------------------------------------------- */
/* Turns a name into a file name: "Sony FX3 body" -> "sony-fx3-body" */
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/* Prices and names come from the brochure.
   Columns: category, name, price per day (R), most hired (1 = yes, 0 = no), item code */
const PRODUCT_ROWS = [
  /* Cameras */
  ["Cameras", "Sony Alpha A7S III Mirrorless Camera", 2000, 1, "CAM"],

  /* Lenses */
  ["Lenses", "Rokinon 85mm T1.5 Cine DSX Lens", 400, 1, "LENS85"],
  ["Lenses", "Rokinon 24mm T1.5 Cine DSX Lens", 400, 0, "LENS24"],
  ["Lenses", "Tamron 28-75mm f/2.8 Di III VXD G2", 400, 1, "LENS"],

  /* Lighting */
  ["Lighting", "Godox 30W LED P260C", 360, 0, "LEDP260"],
  ["Lighting", "Godox-Litemons-LE300Bi-3a", 950, 1, "LED300W"],
  ["Lighting", "Godox FL150S Flexible LED Light (60×60cm) with softbox", 600, 0, "LIGHTMAT"],

  /* Photography & Flash */
  ["Photography & Flash", "Godox V1Mid S Round Head TTL Camera Flash for Sony", 200, 1, "FLASH"],
  ["Photography & Flash", "Godox XProII-S 2.4GHz TTL Wireless Flash Trigger (for Sony)", 130, 0, "TRIGGER"],
  ["Photography & Flash", "Godox S3 Speedlight Flash Bracket (Bowens Mount)", 150, 0, "FLASHBRKT"],
  ["Photography & Flash", "Godox QR-P90T Parabolic Softbox 90cm Quick Release", 120, 0, "SOFTBOX90"],
  ["Photography & Flash", "Grid for QR-P90T", 50, 0, "HONEYCOMB"],
  ["Photography & Flash", "Collapsible Silicon Diffuser Dome for Round Head Flash", 100, 0, "DIFFUSER"],

  /* Sound & Audio */
  ["Sound & Audio", "Wireless Microphone System: Headset & Lavalier", 150, 0, "WIRELESS PA MIC"],
  ["Sound & Audio", "RODE Wireless GO II Dual Channel Wireless Microphone", 400, 1, "RADEMIC"],
  ["Sound & Audio", "Handheld Wireless Microphone Stand (compatible with wireless mic)", 80, 0, ""],
  ["Sound & Audio", "Walkie Talkie 2 Way Radio", 100, 0, "2WAY"],

  /* Monitors & Video */
  ["Monitors & Video", "Godox GM55 5.5\" 4K Touchscreen On-Camera Monitor", 375, 0, "MONITOR"],
  ["Monitors & Video", "Viltrox DC-A1 7inch Monitor", 650, 0, "MONITOR7inch"],
  ["Monitors & Video", "Hisense 43A6K 43-inch (108 cm) 4K UHD Direct LED Smart TV", 400, 0, "TV"],
  ["Monitors & Video", "Director's Cage for 4\"-7\" LCD Camera Monitors", 300, 0, "DirCage"],

  /* Camera Support & Stabilisation */
  ["Camera Support & Stabilisation", "DJI Ronin RS4", 1250, 1, "GIMBAL"],
  ["Camera Support & Stabilisation", "Adjustable Sling Handle Grip for DJI RS Series", 100, 0, "RNNHNDL"],
  ["Camera Support & Stabilisation", "Side Handle", 120, 0, "SIDEHANDLE"],

  /* Stands, Grip & Rigging */
  ["Stands, Grip & Rigging", "Speaker Stands (Pair)", 70, 0, "SPEAKERSTANDS"],
  ["Stands, Grip & Rigging", "Boom Arm Stand", 180, 0, "BOOMSTAND"],
  ["Stands, Grip & Rigging", "Boom Pole", 150, 0, "BOOMPOLE"],
  ["Stands, Grip & Rigging", "Boom Pole Holder", 160, 0, "BMHLDR"],
  ["Stands, Grip & Rigging", "C-Stand", 65, 1, "C-STAND"],
  ["Stands, Grip & Rigging", "Light Stand", 40, 0, "LTSND"],
  ["Stands, Grip & Rigging", "Tripod", 350, 0, "TRIPOD"],

  /* Power & Batteries */
  ["Power & Batteries", "Mini V-Mount Battery at 99Wh and 6700mAh", 150, 1, "MiniV-Lock"],

  /* Storage & Media */
  ["Storage & Media", "Delkin Devices Black 160GB CFexpress Type A Cards", 200, 0, "cfexpress"],

  /* Drones */
  ["Drones", "DJI Mavic Air Drone", 700, 1, "DRONE"],

  /* Cables & Extensions */
  ["Cables & Extensions", "Mains Extension Cord (15Amp)", 20, 0, "EXTENSION"]
];

/* Optional extras per product (edit after the map, or add to the object below):
   img   = photo, e.g. "assets/images/sony-fx3.jpg"
   views = extra pictures, e.g. ["assets/images/a.jpg","assets/images/b.jpg"]
   gif   = 360-degree GIF, e.g. "assets/gifs/sony-fx3.gif"
   yt    = YouTube tutorial link   desc = description   how = ["step 1","step 2"] */
const P = PRODUCT_ROWS.map((a, i) => ({
  id: i, cat: a[0], name: a[1], price: a[2], top: a[3],
  img: "", views: [], gif: "", yt: "", desc: "", how: null, code: a[4] || ""
}));

/* Default picture files, found automatically from the product name (see PRODUCT-IMAGE-NAMES.txt):
   photo  assets/images/products/<slug>.jpg      extra views  <slug>-2.jpg, <slug>-3.jpg, <slug>-4.jpg
   360 GIF  assets/gifs/<slug>.gif
   Set img / views / gif above to use different files. */
P.forEach(p => {
  p.slug = slug(p.name);
  p.img = p.img || PRODUCT_IMG_DIR + p.slug + "." + IMG_EXT;
  p.gif = p.gif || GIF_DIR + p.slug + ".gif";
});
