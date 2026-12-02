/**
 * All editable site content lives here.
 * Change copy, prices, images and links without touching components.
 */

export type Img = {
  /** base path without width suffix, e.g. "/images/menu-latte" → menu-latte-800.webp / -1600.webp */
  src: string;
  alt: string;
  w: number;
  h: number;
};

const img = (name: string, alt: string, w = 1600, h = 1067): Img => ({
  src: `/images/${name}`,
  alt,
  w,
  h,
});

export const brand = {
  name: "BrewGenX",
  tagline: "Specialty Coffee House",
  description:
    "A small-batch roastery and coffee house, pouring single-origin espresso, slow filters and honest pastries since 2016.",
  address: ["24 Roastery Lane", "Old Mill Quarter", "Your City 10001"],
  phone: "+1 (555) 012-3456",
  email: "hello@brewgenx.coffee",
  hours: [
    { days: "Mon – Fri", time: "7:00 – 19:00" },
    { days: "Saturday", time: "8:00 – 20:00" },
    { days: "Sunday", time: "8:30 – 17:00" },
  ],
  mapsUrl: "https://maps.google.com/?q=24+Roastery+Lane",
  socials: [
    { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
    { label: "TikTok", href: "https://tiktok.com/", icon: "tiktok" },
    { label: "Pinterest", href: "https://pinterest.com/", icon: "pinterest" },
  ] as const,
};

export const navLinks = [
  { label: "Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Brewing", href: "#brewing" },
  { label: "The Cafe", href: "#experience" },
  { label: "Visit", href: "#visit" },
];

export const hero = {
  eyebrow: "Specialty Coffee · Est. 2016",
  headingLines: ["Good days", "begin with", "great coffee."],
  sub: "Slow down. Take a sip. Experience coffee differently.",
  ctas: [
    { label: "Explore Our Coffee", href: "#menu", variant: "primary" as const },
    { label: "Discover Our Story", href: "#story", variant: "ghost" as const },
  ],
};

export const storyStages = [
  {
    no: "01",
    title: "Carefully Sourced Beans",
    body: "We buy direct from small farms in Ethiopia, Colombia and Guatemala — paying above fair-trade so the best lots come to us first.",
    stat: { value: "12", label: "Partner farms" },
    image: img("story-sourced", "Coffee beans spilling from a burlap sack", 1600, 1066),
  },
  {
    no: "02",
    title: "Expertly Roasted",
    body: "Roasted in 15kg batches every Tuesday and Friday. Light enough to taste the origin, deep enough to taste the caramel.",
    stat: { value: "15kg", label: "Small batches" },
    image: img("story-roasted", "A bed of freshly roasted coffee beans", 1600, 1068),
  },
  {
    no: "03",
    title: "Perfectly Brewed",
    body: "Ground to order, dosed to the tenth of a gram and pulled by baristas who taste every shot before it reaches you.",
    stat: { value: "18.5g", label: "Every dose" },
    image: img("story-brewed", "A steaming cup of black coffee resting on roasted beans", 1600, 1050),
  },
];

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  notes: string[];
  price: string;
  size: string;
  /** background accent used when this card is active */
  tone: string;
  image: Img;
};

export const menuItems: MenuItem[] = [
  {
    id: "espresso",
    name: "Espresso",
    description: "A dense, syrupy double shot with dark chocolate and stone-fruit sweetness.",
    notes: ["Dark chocolate", "Plum", "Brown sugar"],
    price: "$3.50",
    size: "36 ml",
    tone: "#2b1810",
    image: img("menu-espresso", "Espresso pouring into a white cup", 1600, 2400),
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Equal parts espresso, steamed milk and velvet foam. Balanced, warm, classic.",
    notes: ["Hazelnut", "Milk chocolate", "Silky foam"],
    price: "$4.60",
    size: "180 ml",
    tone: "#3a2418",
    image: img("menu-cappuccino", "Cappuccino with latte art on a pale blue saucer", 1600, 2400),
  },
  {
    id: "latte",
    name: "Cafe Latte",
    description: "Our house espresso folded into silky micro-foamed milk, finished with a rosetta.",
    notes: ["Caramel", "Vanilla", "Creamy"],
    price: "$4.90",
    size: "240 ml",
    tone: "#4a2e1e",
    image: img("menu-latte", "Latte with rosetta latte art on a wooden table", 1600, 2400),
  },
  {
    id: "americano",
    name: "Americano",
    description: "A long, clean cup: double espresso opened up with hot water. Bright and honest.",
    notes: ["Cocoa", "Citrus peel", "Clean finish"],
    price: "$3.90",
    size: "300 ml",
    tone: "#22140e",
    image: img("menu-americano", "Black Americano in a white cup and saucer", 1600, 1068),
  },
  {
    id: "mocha",
    name: "Mocha",
    description: "Espresso, 70% single-origin chocolate and steamed milk. Dessert in a cup.",
    notes: ["Dark cocoa", "Toffee", "Velvet"],
    price: "$5.40",
    size: "240 ml",
    tone: "#35201a",
    image: img("menu-mocha", "Two mochas with latte art among green leaves", 1600, 2400),
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    description: "Steeped for 18 hours, served over clear ice with a splash of milk if you like.",
    notes: ["Molasses", "Cherry", "Smooth"],
    price: "$4.80",
    size: "350 ml",
    tone: "#1d1310",
    image: img("menu-coldbrew", "Iced cold brew with milk and a straw", 1600, 2244),
  },
];

export const brewingSteps = [
  { no: "01", title: "The beans arrive", body: "Freshly roasted beans tumble in, five days rested and at their peak." },
  { no: "02", title: "Into the grinder", body: "Burrs set to a fine sand for an even, unhurried extraction." },
  { no: "03", title: "Dose the portafilter", body: "18.5 grams, levelled and tamped with thirty pounds of pressure." },
  { no: "04", title: "Extraction begins", body: "Nine bars, 93°C. The first drops arrive thick and tiger-striped." },
  { no: "05", title: "Into the cup", body: "Twenty-eight seconds later, a double shot crowned in golden crema." },
  { no: "06", title: "The milk pour", body: "Milk steamed to 60°C — sweet, glossy and ready to fold in." },
  { no: "07", title: "Latte art forms", body: "A final flourish. Then it's yours." },
];

export const brewingImages: Img[] = [
  img("brew-beans", "Roasted coffee beans", 1600, 1220),
  img("brew-portafilter", "Portafilters holding beans, ground coffee and a latte", 1600, 2400),
  img("brew-bar", "Brewing bar with pour-over kettles", 1600, 1068),
  img("brew-milk", "Barista pouring milk into a latte", 1600, 896),
  img("brew-art", "Latte art on a saucer", 1600, 1464),
];

export const experience = {
  heading: ["More than just", "a coffee break."],
  intro:
    "Long tables for long conversations, window seats for slow mornings, and a counter where you can watch your coffee come to life.",
  tiles: [
    { label: "The room", caption: "Warm wood, soft light, room to stay.", image: img("exp-interior", "Cozy cafe interior with wooden tables", 1600, 1068) },
    { label: "Window seats", caption: "The best seat in the house.", image: img("exp-seating", "Window seat with a cup of coffee and a notebook", 1600, 2400) },
    { label: "The bar", caption: "Watch your barista at work.", image: img("exp-barista", "Barista serving a guest at the counter", 1600, 1068) },
    { label: "Good company", caption: "Coffee tastes better shared.", image: img("exp-friends", "Friends raising their lattes together", 1600, 1068) },
    { label: "Baked at dawn", caption: "Butter croissants, out of the oven at 6am.", image: img("exp-pastries", "Freshly baked croissants dusted with sugar", 1600, 1280) },
    { label: "After dark", caption: "Open late on Saturdays.", image: img("exp-sign", "Illuminated cafe sign in a warm dark interior", 1600, 1058) },
  ],
};

export const usps = [
  {
    icon: "bean" as const,
    title: "Premium Coffee Beans",
    body: "Top 5% specialty-grade lots, traced to the farm and roasted in-house each week.",
    stat: "86+ SCA",
  },
  {
    icon: "barista" as const,
    title: "Expert Baristas",
    body: "Every barista trains for 120 hours before pulling a shot for a guest. Some are still showing off.",
    stat: "120 hrs",
  },
  {
    icon: "fresh" as const,
    title: "Freshly Prepared Every Day",
    body: "Pastries from our oven at dawn, syrups made in-house, milk from a farm forty minutes away.",
    stat: "6:00 am",
  },
  {
    icon: "space" as const,
    title: "A Space Worth Staying In",
    body: "Fast Wi-Fi, quiet corners, plenty of plugs and no one hurrying you out the door.",
    stat: "64 seats",
  },
];

export const testimonials = [
  {
    quote:
      "The kind of place that ruins every other coffee for you. Their Ethiopian filter tastes like blueberries — I didn't believe it until I tried it.",
    name: "Maya R.",
    role: "Regular since 2019",
    rating: 5,
  },
  {
    quote:
      "I come for the cortado and stay three hours. The window seats, the music, the croissants… it's my second office and my favourite one.",
    name: "Daniel K.",
    role: "Freelance designer",
    rating: 5,
  },
  {
    quote:
      "Baristas who actually care. They walked me through three single origins before I picked one for home. Zero snobbery, all warmth.",
    name: "Priya S.",
    role: "Home brewer",
    rating: 5,
  },
  {
    quote:
      "Best flat white in the city, and I've done the research. The latte art is a bonus — the taste is the reason.",
    name: "Tom H.",
    role: "Self-appointed critic",
    rating: 5,
  },
  {
    quote:
      "We had our first date here. We have our Sunday mornings here. Some cafes serve coffee; this one keeps memories.",
    name: "Lena & Marco",
    role: "Sunday regulars",
    rating: 5,
  },
];

export const finalCta = {
  heading: ["Your next", "favourite cup", "is waiting."],
  sub: "Come for the coffee. Stay for the experience.",
  ctas: [
    { label: "Visit Our Cafe", href: "#visit", variant: "primary" as const },
    { label: "Explore Our Menu", href: "#menu", variant: "ghost" as const },
  ],
};

export const footerMenuLinks = menuItems.map((m) => ({ label: m.name, href: "#menu" }));

export const marqueeWords = [
  "Single origin",
  "Roasted weekly",
  "Hand-poured",
  "Baked at dawn",
  "Slow mornings",
  "Small batch",
];
