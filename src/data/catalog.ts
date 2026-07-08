export type Product = {
  slug: string;
  name: string;
  category: string;
  collection: string;
  price: number;
  material: string;
  colour: string;
  image: string;
  images: string[];
  badge?: string;
  description: string;
  dimensions: string;
};

export const categories = [
  { slug: "sofas", name: "Sofas", image: "/images/living-blue.jpg", copy: "Architectural comfort, shaped for modern rooms." },
  { slug: "chairs", name: "Chairs", image: "/images/product-chair-amber.jpg", copy: "Sculptural seating with a quiet point of view." },
  { slug: "tables", name: "Tables", image: "/images/dining-light.jpg", copy: "Natural materials and disciplined proportions." },
  { slug: "storage", name: "Storage", image: "/images/product-storage.jpg", copy: "Refined order for objects worth keeping." },
  { slug: "beds", name: "Beds", image: "/images/bedroom.jpg", copy: "Soft geometry designed around deeper rest." },
  { slug: "lighting", name: "Lighting", image: "/images/product-lamp.jpg", copy: "Ambient light as an object in the room." },
  { slug: "outdoor", name: "Outdoor", image: "/images/outdoor.jpg", copy: "Indoor restraint, translated for open air." },
  { slug: "accessories", name: "Accessories", image: "/images/hero-lounge.jpg", copy: "The final layer: tactile, useful, expressive." },
];

export const products: Product[] = [
  {
    slug: "fjord-modular-sofa",
    name: "Fjord Modular Sofa",
    category: "sofas",
    collection: "Fjord",
    price: 329000,
    material: "Bouclé",
    colour: "Ivory",
    image: "/images/living-blue.jpg",
    images: ["/images/living-blue.jpg", "/images/hero-lounge.jpg", "/images/living-chocolate.jpg"],
    badge: "New",
    description: "A low, generous modular system built around deep comfort and crisp architectural lines. Configure the silhouette to suit open-plan or compact living.",
    dimensions: "W 286 × D 104 × H 72 cm",
  },
  {
    slug: "contour-lounge-chair",
    name: "Contour Lounge Chair",
    category: "chairs",
    collection: "Contour",
    price: 89500,
    material: "Upholstery",
    colour: "Amber",
    image: "/images/product-chair-amber.jpg",
    images: ["/images/product-chair-amber.jpg", "/images/living-chocolate.jpg", "/images/work-lounge.jpg"],
    badge: "Icon",
    description: "A cocooning lounge chair with a softly pitched seat, tapered profile and relaxed ergonomics designed for long, unhurried evenings.",
    dimensions: "W 82 × D 88 × H 91 cm",
  },
  {
    slug: "arc-chair",
    name: "Arc Sculptural Chair",
    category: "chairs",
    collection: "Arc",
    price: 72000,
    material: "Composite",
    colour: "Forest",
    image: "/images/product-chair-green.jpg",
    images: ["/images/product-chair-green.jpg", "/images/outdoor.jpg", "/images/dining-light.jpg"],
    badge: "Limited",
    description: "Continuous curves and ribbed texture give Arc its graphic character. A functional chair designed with the presence of a gallery object.",
    dimensions: "W 58 × D 57 × H 77 cm",
  },
  {
    slug: "halo-globe-lamp",
    name: "Halo Globe Lamp",
    category: "lighting",
    collection: "Halo",
    price: 31500,
    material: "Opal glass",
    colour: "Pearl",
    image: "/images/product-lamp.jpg",
    images: ["/images/product-lamp.jpg", "/images/hero-lounge.jpg", "/images/bedroom.jpg"],
    description: "A luminous opal sphere set on a compact base. Halo gives a soft, diffused glow to bedside tables, consoles and intimate reading corners.",
    dimensions: "Ø 34 × H 48 cm",
  },
  {
    slug: "ridge-media-console",
    name: "Ridge Media Console",
    category: "storage",
    collection: "Ridge",
    price: 146000,
    material: "Oak veneer",
    colour: "Natural",
    image: "/images/product-storage.jpg",
    images: ["/images/product-storage.jpg", "/images/work-lounge.jpg", "/images/office.jpg"],
    description: "A low storage piece with rounded ends, open display bays and cable management. The grain-led finish adds warmth to restrained interiors.",
    dimensions: "W 210 × D 46 × H 61 cm",
  },
  {
    slug: "silta-dining-table",
    name: "Silta Dining Table",
    category: "tables",
    collection: "Silta",
    price: 178000,
    material: "Solid oak",
    colour: "Natural",
    image: "/images/dining-light.jpg",
    images: ["/images/dining-light.jpg", "/images/hero-lounge.jpg", "/images/living-blue.jpg"],
    badge: "Bestseller",
    description: "A calm dining table with a generous top and softly resolved edges, designed to anchor everyday meals and long celebrations alike.",
    dimensions: "W 220 × D 98 × H 75 cm",
  },
  {
    slug: "serein-upholstered-bed",
    name: "Serein Upholstered Bed",
    category: "beds",
    collection: "Serein",
    price: 219000,
    material: "Linen blend",
    colour: "Sand",
    image: "/images/bedroom.jpg",
    images: ["/images/bedroom.jpg", "/images/product-lamp.jpg", "/images/living-blue.jpg"],
    description: "A tactile upholstered bed with a tall, gently tailored headboard and quiet proportions. Designed as a soft architectural backdrop for rest.",
    dimensions: "King · W 205 × D 222 × H 126 cm",
  },
  {
    slug: "terrace-outdoor-lounge",
    name: "Terrace Outdoor Lounge",
    category: "outdoor",
    collection: "Terrace",
    price: 264000,
    material: "Powder-coated aluminium",
    colour: "Graphite",
    image: "/images/outdoor.jpg",
    images: ["/images/outdoor.jpg", "/images/hero-lounge.jpg", "/images/dining-light.jpg"],
    description: "A clean-lined outdoor lounge system with weather-ready cushions and a lightweight architectural frame for balconies, terraces and courtyards.",
    dimensions: "3-seat · W 238 × D 90 × H 75 cm",
  },
  {
    slug: "atelier-desk",
    name: "Atelier Executive Desk",
    category: "tables",
    collection: "Atelier",
    price: 132000,
    material: "Walnut veneer",
    colour: "Walnut",
    image: "/images/office.jpg",
    images: ["/images/office.jpg", "/images/work-lounge.jpg", "/images/product-storage.jpg"],
    description: "A composed desk for focused work, with generous surface area, integrated cable routing and warm walnut character.",
    dimensions: "W 180 × D 80 × H 75 cm",
  },
  {
    slug: "ligne-side-table",
    name: "Ligne Side Table",
    category: "tables",
    collection: "Ligne",
    price: 44500,
    material: "Timber",
    colour: "Smoked oak",
    image: "/images/product-lamp.jpg",
    images: ["/images/product-lamp.jpg", "/images/hero-lounge.jpg", "/images/product-storage.jpg"],
    description: "A compact timber side table with a precise frame and lower shelf, scaled for lounge corners and bedside use.",
    dimensions: "W 58 × D 48 × H 52 cm",
  },
  {
    slug: "harbour-sectional",
    name: "Harbour Sectional",
    category: "sofas",
    collection: "Harbour",
    price: 389000,
    material: "Performance fabric",
    colour: "Graphite",
    image: "/images/living-chocolate.jpg",
    images: ["/images/living-chocolate.jpg", "/images/living-blue.jpg", "/images/hero-lounge.jpg"],
    description: "A deep sectional with broad arms and modular proportions. Harbour combines relaxed comfort with a strong, grounded silhouette.",
    dimensions: "W 310 × D 172 × H 76 cm",
  },
  {
    slug: "gallery-object-set",
    name: "Gallery Object Set",
    category: "accessories",
    collection: "Gallery",
    price: 18500,
    material: "Ceramic",
    colour: "Chalk",
    image: "/images/hero-lounge.jpg",
    images: ["/images/hero-lounge.jpg", "/images/product-lamp.jpg", "/images/dining-light.jpg"],
    description: "Three hand-finished ceramic forms designed to add quiet rhythm to consoles, coffee tables and shelving compositions.",
    dimensions: "Set of 3 · assorted sizes",
  },
];

export const roomGuides = [
  { slug: "living-room", name: "Living room", image: "/images/living-blue.jpg", eyebrow: "Room ideas", title: "A living room built around conversation", copy: "Balance generous seating with open sight lines, layered lighting and one strong material story." },
  { slug: "dining-room", name: "Dining room", image: "/images/dining-light.jpg", eyebrow: "Room ideas", title: "The new ritual of dining", copy: "Create a composed table setting that moves easily from weekday simplicity to long evening gatherings." },
  { slug: "bedroom", name: "Bedroom", image: "/images/bedroom.jpg", eyebrow: "Room ideas", title: "Designing for deeper rest", copy: "Use tactile neutrals, softer edges and pools of warm light to turn the bedroom into a restorative retreat." },
  { slug: "home-office", name: "Home office", image: "/images/office.jpg", eyebrow: "Room ideas", title: "Focus without the office feeling", copy: "Give work a dedicated rhythm with an intentional desk, proper task lighting and storage that keeps visual noise low." },
  { slug: "outdoor-space", name: "Outdoor space", image: "/images/outdoor.jpg", eyebrow: "Room ideas", title: "Take the interior language outside", copy: "Repeat indoor tones and proportions outdoors for a terrace that feels like a natural extension of the home." },
];

export const stories = [
  { slug: "warm-modernism", title: "Warm modernism", category: "Trend report", image: "/images/hero-lounge.jpg", excerpt: "Why clean lines are becoming softer, warmer and more personal." },
  { slug: "sofa-scale-guide", title: "How to choose the right sofa scale", category: "Buying guide", image: "/images/living-blue.jpg", excerpt: "A practical framework for proportion, circulation and seating depth." },
  { slug: "layered-light", title: "The art of layered light", category: "Design advice", image: "/images/product-lamp.jpg", excerpt: "Build atmosphere with ambient, task and sculptural lighting." },
  { slug: "natural-materials", title: "Natural materials, quietly composed", category: "Materials", image: "/images/product-storage.jpg", excerpt: "Oak, walnut and tactile textiles can make minimal rooms feel human." },
];

export const navColumns = [
  {
    title: "Furniture",
    links: ["Sofas", "Chairs", "Tables", "Storage", "Beds", "Outdoor", "Lighting", "Accessories"],
  },
  {
    title: "Collections",
    links: ["New arrivals", "Fjord collection", "Contour seating", "Silta tables", "Serein bedroom", "Material library"],
  },
  {
    title: "Rooms",
    links: ["Living room", "Dining room", "Bedroom", "Home office", "Outdoor space"],
  },
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
}
