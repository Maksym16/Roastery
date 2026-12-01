/**
 * Static site content that does NOT come from the CMS.
 *
 * ⚠️  Everything marked `PLACEHOLDER` is invented copy/data so the design can be
 *     reviewed. Replace it with real details before launch. Product data (beans,
 *     prices, roast levels, origins, images) is untouched and still comes from the
 *     CMS API.
 */

export const site = {
  name: "The Roastery",
  tagline: "Specialty coffee, roasted in small batches.",
  // PLACEHOLDER — real contact details
  email: "hello@theroastery.example",
  phone: "+1 (555) 014-2290",
  address: {
    line1: "128 Mill Street", // PLACEHOLDER
    line2: "Portland, OR 97209", // PLACEHOLDER
    mapsUrl: "https://maps.google.com/?q=128+Mill+Street+Portland+OR", // PLACEHOLDER
  },
  social: {
    instagram: "https://instagram.com/", // PLACEHOLDER
    handle: "@theroastery", // PLACEHOLDER
  },
};

export const nav = [
  { href: "/menu", label: "Menu" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit" },
  { href: "/contact", label: "Contact" },
];

// PLACEHOLDER — opening hours
export const hours = [
  { days: "Monday – Friday", time: "7:00 – 18:00" },
  { days: "Saturday", time: "8:00 – 18:00" },
  { days: "Sunday", time: "8:00 – 16:00" },
];

// PLACEHOLDER — stats for the story section
export const stats = [
  { value: 12, suffix: "", label: "Years roasting" },
  { value: 9, suffix: "", label: "Origins this season" },
  { value: 480, suffix: "k+", label: "Cups poured" },
];

export const marqueeItems = [
  "Freshly roasted",
  "Single origin",
  "Ethically sourced",
  "Roasted weekly",
  "Small batch",
  "Direct trade",
];

export const process = [
  {
    step: "01",
    title: "Source",
    body: "We buy green coffee directly from growers and co-ops we visit, paying well above Fair Trade minimums.", // PLACEHOLDER
  },
  {
    step: "02",
    title: "Roast",
    body: "Every origin gets its own profile, dialled in on our 15kg drum roaster, in batches small enough to taste each one.", // PLACEHOLDER
  },
  {
    step: "03",
    title: "Rest & ship",
    body: "Beans rest for 48 hours to de-gas, then ship within a week of roasting, so they reach you at their peak.", // PLACEHOLDER
  },
];

/* ---------------------------------------------------------------- */
/* Café menu — PLACEHOLDER: there is no menu in the CMS yet.         */
/* Replace items/prices, or move to the CMS later.                   */
/* ---------------------------------------------------------------- */
export type MenuItem = { name: string; description: string; price: number; tag?: string };
export type MenuCategory = { id: string; label: string; items: MenuItem[] };

export const menu: MenuCategory[] = [
  {
    id: "espresso",
    label: "Espresso",
    items: [
      { name: "Espresso", description: "Double shot of our house espresso, Espresso Nero.", price: 3.5 },
      { name: "Cortado", description: "Equal parts espresso and silky steamed milk.", price: 4.25 },
      { name: "Flat White", description: "Ristretto double, velvety micro-foam.", price: 4.75, tag: "Favourite" },
      { name: "Cappuccino", description: "Espresso, steamed milk, a generous cap of foam.", price: 4.75 },
      { name: "Latte", description: "Espresso with steamed milk. Oat, almond or whole.", price: 5.0 },
      { name: "Mocha", description: "Espresso, single-origin cocoa, steamed milk.", price: 5.5 },
    ],
  },
  {
    id: "filter",
    label: "Filter",
    items: [
      { name: "Batch Brew", description: "Rotating single origin, brewed fresh every hour.", price: 3.75 },
      { name: "V60 Pour Over", description: "Hand-brewed to order. Ask what's on the guest grinder.", price: 6.0, tag: "Slow bar" },
      { name: "AeroPress", description: "Clean, sweet and full-bodied.", price: 5.5 },
      { name: "Chemex for Two", description: "800ml to share, served with a tasting card.", price: 11.0 },
    ],
  },
  {
    id: "cold",
    label: "Cold",
    items: [
      { name: "Cold Brew", description: "Steeped 18 hours. Chocolate, low acidity.", price: 5.0 },
      { name: "Iced Latte", description: "Double espresso over ice and cold milk.", price: 5.25 },
      { name: "Espresso Tonic", description: "Tonic, citrus peel, a shot of Huila Sunrise.", price: 6.0, tag: "New" },
      { name: "Nitro Cold Brew", description: "Creamy, cascading, served straight from the tap.", price: 6.25 },
    ],
  },
  {
    id: "food",
    label: "Food",
    items: [
      { name: "Butter Croissant", description: "Baked each morning by our neighbours at Rise Bakery.", price: 4.0 },
      { name: "Cardamom Bun", description: "Swedish-style knot, pearl sugar.", price: 4.5, tag: "Favourite" },
      { name: "Avocado Toast", description: "Sourdough, chilli, lime, toasted seeds.", price: 11.0 },
      { name: "Granola Bowl", description: "House granola, yoghurt, seasonal fruit.", price: 9.5 },
    ],
  },
];

// PLACEHOLDER — testimonials
export const testimonials = [
  {
    quote: "The Yirgacheffe tastes like jasmine and peaches. I've re-ordered it four times now.",
    name: "Hannah K.",
    meta: "Subscriber since 2022",
  },
  {
    quote: "Best flat white in the city, and the team knows my order before I reach the counter.",
    name: "Marcus D.",
    meta: "Café regular",
  },
  {
    quote: "Beans arrive a few days after roasting and you can taste it. A completely different cup.",
    name: "Priya S.",
    meta: "Home espresso nerd",
  },
];
