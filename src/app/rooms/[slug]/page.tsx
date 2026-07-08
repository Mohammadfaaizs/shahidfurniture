import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Reveal } from "@/components/common/Reveal";
import { SiteShell } from "@/components/site/SiteShell";
import { products, roomGuides } from "@/data/catalog";

export function generateStaticParams() { return roomGuides.map((room) => ({ slug: room.slug })); }

const roomProducts: Record<string, string[]> = {
  "living-room": ["fjord-modular-sofa", "contour-lounge-chair", "halo-globe-lamp", "ridge-media-console"],
  "dining-room": ["silta-dining-table", "arc-chair", "halo-globe-lamp", "gallery-object-set"],
  bedroom: ["serein-upholstered-bed", "halo-globe-lamp", "ligne-side-table", "gallery-object-set"],
  "home-office": ["atelier-desk", "contour-lounge-chair", "ridge-media-console", "halo-globe-lamp"],
  "outdoor-space": ["terrace-outdoor-lounge", "arc-chair", "ligne-side-table", "gallery-object-set"],
};

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = roomGuides.find((item) => item.slug === slug);
  if (!room) notFound();
  const selected = products.filter((product) => (roomProducts[slug] || []).includes(product.slug));
  return <SiteShell>
    <section className="relative min-h-[78svh] overflow-hidden bg-black text-white"><img src={room.image} alt={room.name} className="absolute inset-0 image-cover opacity-80" /><div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" /><div className="relative mx-auto flex min-h-[78svh] max-w-[1600px] items-end px-5 py-14 sm:px-8 lg:px-12 lg:py-20"><Reveal className="max-w-4xl"><p className="eyebrow text-white/60">{room.eyebrow}</p><h1 className="mt-5 text-[clamp(3.5rem,8vw,8rem)] font-light leading-[.88] tracking-[-.055em]">{room.title}</h1><p className="mt-7 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">{room.copy}</p></Reveal></div></section>
    <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32"><div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr]"><Reveal><p className="eyebrow text-black/45">The room logic</p><h2 className="mt-5 text-5xl font-light leading-[.96] tracking-[-.045em] sm:text-7xl">Start with how the space should feel.</h2></Reveal><Reveal delay={.1} className="grid gap-8 sm:grid-cols-3 lg:pt-20">{["Anchor", "Layer", "Edit"].map((title, index) => <div key={title} className="border-t border-black/15 pt-5"><span className="text-xs text-black/35">0{index + 1}</span><h3 className="mt-5 text-2xl font-light">{title}</h3><p className="mt-3 text-sm leading-6 text-black/55">{index === 0 ? "Choose the principal piece that sets scale and circulation." : index === 1 ? "Build atmosphere through light, texture and supporting shapes." : "Remove visual noise so materials and silhouettes can breathe."}</p></div>)}</Reveal></div></section>
    <section className="grid min-h-[76svh] bg-[#d4c5ad] lg:grid-cols-2"><div className="overflow-hidden"><img src={slug === "living-room" ? "/images/living-chocolate.jpg" : slug === "bedroom" ? "/images/product-lamp.jpg" : "/images/hero-lounge.jpg"} alt="Material and furniture detail" className="image-cover" /></div><div className="flex items-center px-5 py-16 sm:px-10 lg:px-16 xl:px-24"><Reveal><p className="eyebrow text-black/45">Material direction</p><h2 className="mt-6 text-5xl font-light leading-[.95] tracking-[-.04em] sm:text-7xl">Quiet contrast. Real texture.</h2><p className="mt-7 max-w-xl text-base leading-7 text-black/62 sm:text-lg">Pair one warm natural surface with a calmer upholstered tone, then introduce a darker detail for depth. The result should feel collected, not coordinated.</p><Link href="/design-service" className="button-dark mt-9">Plan this room with us <ArrowRight size={17} /></Link></Reveal></div></section>
    <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32"><Reveal><p className="eyebrow text-black/45">Shop the room</p><h2 className="section-title mt-5">Pieces that hold the idea together.</h2></Reveal><div className="mt-14 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">{selected.map((product) => <ProductCard key={product.slug} product={product} />)}</div></section>
  </SiteShell>;
}
