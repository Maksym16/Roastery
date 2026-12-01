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

// Short two-line motto shown in the hero and next to every section title.
export const motto = ["Roast small", "Respect quality"];

/**
 * Free stock media. Video: Mixkit Free License (mixkit.co/license). Photos: Unsplash
 * License (unsplash.com/license). Both allow commercial use without attribution.
 * Swap for your own footage/photos whenever you have them.
 */
export const media = {
  heroVideo: "https://assets.mixkit.co/videos/88001/88001-720.mp4", // "Coffee roaster in operation"
  heroPoster: "https://assets.mixkit.co/videos/88001/88001-thumb-720-0.jpg",
  instagram: [
    { src: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe", alt: "Coffee bag next to a grinder and beans" },
    { src: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e", alt: "Coffee bag on a grey table" },
    { src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31", alt: "Pour-over brewing at home" },
    { src: "https://images.unsplash.com/photo-1525480122447-64809d765ec4", alt: "Cupping glasses lined up for tasting" },
    { src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf", alt: "Espresso and beans on a wooden board" },
    { src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e", alt: "Freshly roasted coffee beans" },
    { src: "https://images.unsplash.com/photo-1580933073521-dc49ac0d4e6a", alt: "Close-up of dark roasted beans" },
  ],
  about: {
    wide: { src: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb", alt: "Roaster loading beans into the drum" },
    roaster: { src: "https://images.unsplash.com/photo-1607681034512-1c9c5fbda608", alt: "Roaster inspecting freshly roasted beans" },
    greenBeans: { src: "https://images.unsplash.com/photo-1703646619157-eb553d16d402", alt: "Unroasted green coffee beans" },
  },
  visit: [
    { src: "https://images.unsplash.com/photo-1607681034540-2c46cc71896d", alt: "Stirring beans in the cooling tray", label: "Roaster" },
    { src: "https://images.unsplash.com/photo-1465176728568-7da7e336b1e9", alt: "Stacked sacks of green coffee", label: "Green coffee" },
    { src: "https://images.unsplash.com/photo-1780660231448-7f0aa4d236e9", alt: "Labelled kraft coffee bags ready to ship", label: "Packing room" },
  ],
};

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit" },
  { href: "/contact", label: "Contact" },
];

/** Footer link columns */
export const footerNav = [
  [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Catalog" },
    { href: "/about", label: "About us" },
  ],
  [
    { href: "/visit", label: "Visit" },
    { href: "/contact", label: "Contacts" },
    { href: "/cart", label: "Cart" },
  ],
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
