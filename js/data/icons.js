/* ----------------------------------------------------------
   DATA  -  category illustrations (SVG shapes)
   ---------------------------------------------------------- */
const ICONS = {
  "Camera": "<rect x=\"8\" y=\"30\" width=\"84\" height=\"52\" rx=\"8\"/><rect x=\"30\" y=\"18\" width=\"26\" height=\"14\" rx=\"3\"/><circle cx=\"50\" cy=\"56\" r=\"20\" fill=\"#c8f854\"/><circle cx=\"50\" cy=\"56\" r=\"12\"/>",
  "Lens": "<rect x=\"24\" y=\"28\" width=\"52\" height=\"44\" rx=\"6\"/><rect x=\"12\" y=\"36\" width=\"12\" height=\"28\" rx=\"2\"/><rect x=\"76\" y=\"36\" width=\"12\" height=\"28\" rx=\"2\"/><path d=\"M38 28v44M50 28v44M62 28v44\" stroke=\"#c8f854\" stroke-width=\"3\"/>",
  "Accessories": "<rect x=\"22\" y=\"24\" width=\"56\" height=\"52\" rx=\"5\"/><rect x=\"34\" y=\"36\" width=\"32\" height=\"28\" rx=\"2\" fill=\"#c8f854\"/><rect x=\"8\" y=\"44\" width=\"14\" height=\"12\" rx=\"2\"/><rect x=\"78\" y=\"44\" width=\"14\" height=\"12\" rx=\"2\"/>",
  "Monitors": "<rect x=\"10\" y=\"20\" width=\"80\" height=\"52\" rx=\"5\"/><rect x=\"17\" y=\"27\" width=\"66\" height=\"38\" rx=\"2\" fill=\"#c8f854\"/><path d=\"M44 36l16 10-16 10z\"/><rect x=\"38\" y=\"76\" width=\"24\" height=\"5\" rx=\"2\"/>",
  "Video Transmission": "<circle cx=\"50\" cy=\"24\" r=\"7\"/><path d=\"M50 30v52\" stroke=\"currentColor\" stroke-width=\"7\" fill=\"none\"/><g stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M34 34A22 22 0 0 1 34 14\"/><path d=\"M66 14A22 22 0 0 1 66 34\"/><path d=\"M26 42A34 34 0 0 1 26 6\"/><path d=\"M74 6A34 34 0 0 1 74 42\"/></g><rect x=\"34\" y=\"80\" width=\"32\" height=\"6\" rx=\"2\"/>",
  "Power & Batteries": "<rect x=\"14\" y=\"32\" width=\"64\" height=\"42\" rx=\"6\"/><rect x=\"78\" y=\"45\" width=\"9\" height=\"16\" rx=\"2\"/><path d=\"M52 38l-16 20h13l-5 14 18-22H49z\" fill=\"#c8f854\"/>",
  "Lighting": "<circle cx=\"48\" cy=\"40\" r=\"28\"/><circle cx=\"48\" cy=\"40\" r=\"15\" fill=\"#c8f854\"/><rect x=\"42\" y=\"68\" width=\"12\" height=\"16\" rx=\"2\"/><rect x=\"30\" y=\"82\" width=\"36\" height=\"5\" rx=\"2\"/>",
  "Lighting Accessories": "<path d=\"M18 26h64L70 66H30z\"/><path d=\"M34 38h32M32 50h36\" stroke=\"#c8f854\" stroke-width=\"3\"/><rect x=\"46\" y=\"66\" width=\"8\" height=\"18\"/><rect x=\"32\" y=\"82\" width=\"36\" height=\"5\" rx=\"2\"/>",
  "Sound/Audio": "<rect x=\"37\" y=\"12\" width=\"26\" height=\"46\" rx=\"13\"/><path d=\"M26 46a24 24 0 0 0 48 0\" stroke=\"currentColor\" stroke-width=\"5\" fill=\"none\"/><rect x=\"47\" y=\"70\" width=\"6\" height=\"14\"/><rect x=\"33\" y=\"82\" width=\"34\" height=\"5\" rx=\"2\"/><path d=\"M44 24h12M44 32h12M44 40h12\" stroke=\"#c8f854\" stroke-width=\"3\"/>",
  "Stands": "<circle cx=\"50\" cy=\"14\" r=\"8\"/><path d=\"M50 20v28M50 48L22 88M50 48L78 88M50 48V88\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" fill=\"none\"/>",
  "Camera Stabilisation": "<path d=\"M22 66a30 30 0 0 1 56 0\" stroke=\"currentColor\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"34\" y=\"30\" width=\"32\" height=\"24\" rx=\"5\"/><circle cx=\"50\" cy=\"42\" r=\"6\" fill=\"#c8f854\"/><rect x=\"43\" y=\"66\" width=\"14\" height=\"22\" rx=\"4\"/>",
  "Textiles": "<path d=\"M16 26c11-9 21 9 34 0s23 9 34 0v50c-11 9-21-9-34 0s-23 9-34 0z\"/><path d=\"M28 42c12 8 22-8 44 0M28 58c12 8 22-8 44 0\" stroke=\"#c8f854\" stroke-width=\"3\" fill=\"none\"/>"
};

/* the brochure categories reuse the drawings above, plus three new ones */
ICONS["Cameras"] = ICONS["Camera"];
ICONS["Lenses"] = ICONS["Lens"];
ICONS["Photography & Flash"] = ICONS["Lighting Accessories"];
ICONS["Sound & Audio"] = ICONS["Sound/Audio"];
ICONS["Monitors & Video"] = ICONS["Monitors"];
ICONS["Camera Support & Stabilisation"] = ICONS["Camera Stabilisation"];
ICONS["Stands, Grip & Rigging"] = ICONS["Stands"];
ICONS["Storage & Media"] = '<rect x="26" y="10" width="48" height="80" rx="6"/><path d="M36 10v16M46 10v16M56 10v16M66 10v16" stroke="#c8f854" stroke-width="3"/><rect x="34" y="44" width="32" height="28" rx="3" fill="#c8f854"/>';
ICONS["Drones"] = '<rect x="38" y="38" width="24" height="24" rx="8"/><path d="M42 42L24 24M58 42L76 24M42 58L24 76M58 58L76 76" stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="22" cy="22" r="11"/><circle cx="78" cy="22" r="11"/><circle cx="22" cy="78" r="11"/><circle cx="78" cy="78" r="11"/><circle cx="50" cy="50" r="5" fill="#c8f854"/>';
ICONS["Cables & Extensions"] = '<rect x="34" y="10" width="8" height="24"/><rect x="58" y="10" width="8" height="24"/><rect x="26" y="32" width="48" height="32" rx="9"/><path d="M50 64v26" stroke="currentColor" stroke-width="9" fill="none"/>';

const ico = c => `<svg viewBox="0 0 100 100" fill="currentColor">${ICONS[c] || ICONS.Camera}</svg>`;
