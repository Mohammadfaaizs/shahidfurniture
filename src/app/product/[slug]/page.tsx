import { notFound } from "next/navigation";
import { PackageCheck, Ruler, Sparkles } from "lucide-react";
import { AddToBag } from "@/components/catalog/AddToBag";
import { ProductCard } from "@/components/catalog/ProductCard";
import { SiteShell } from "@/components/site/SiteShell";
import { SaveProduct } from "@/components/product/SaveProduct";
import { formatPrice, products } from "@/data/catalog";

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const related = products.filter((item) => item.slug !== product.slug && (item.category === product.category || item.collection === product.collection)).slice(0, 4);
  return (
    <SiteShell>
      <div className="mx-auto max-w-[1600px] px-5 py-5 sm:px-8 lg:px-12"><p className="text-xs text-black/45">Furniture / {product.category} / {product.name}</p></div>
      <section className="mx-auto grid max-w-[1600px] gap-8 px-5 pb-16 sm:px-8 lg:grid-cols-[1.45fr_.55fr] lg:px-12 lg:pb-28">
        <div className="grid gap-3 sm:grid-cols-2">{product.images.map((image, index) => <div key={image} className={`overflow-hidden bg-[#e8e6df] ${index === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/5]"}`}><img src={image} alt={`${product.name} view ${index + 1}`} className="image-cover transition duration-700 hover:scale-[1.02]" /></div>)}</div>
        <aside className="lg:sticky lg:top-28 lg:h-fit lg:pl-6">
          {product.badge && <span className="eyebrow text-black/45">{product.badge}</span>}
          <h1 className="mt-3 text-4xl font-light leading-tight tracking-[-.04em] sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-xl">{formatPrice(product.price)}</p>
          <p className="mt-7 text-[15px] leading-7 text-black/62">{product.description}</p>
          <div className="mt-8 border-y border-black/10 py-6 text-sm"><div className="flex items-center justify-between"><span className="text-black/50">Finish</span><span>{product.material} · {product.colour}</span></div><div className="mt-4 flex items-center justify-between"><span className="text-black/50">Collection</span><span>{product.collection}</span></div></div>
          <div className="mt-7"><AddToBag slug={product.slug} /></div>
          <SaveProduct slug={product.slug} />
          <div className="mt-8 space-y-5 border-t border-black/10 pt-7 text-sm"><Info icon={<Ruler size={18} />} title="Dimensions" copy={product.dimensions} /><Info icon={<PackageCheck size={18} />} title="Delivery" copy="Estimated 4–8 weeks. White-glove options available." /><Info icon={<Sparkles size={18} />} title="Personalise" copy="Ask a concept designer about alternative finishes and room planning." /></div>
        </aside>
      </section>
      <section className="bg-[#e6e1d7] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="mx-auto max-w-[1600px]"><p className="eyebrow text-black/45">Design note</p><div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-end"><h2 className="section-title">Made to hold a room together.</h2><p className="max-w-xl justify-self-end text-base leading-7 text-black/60">The {product.name} is part of our material-led approach: clear proportions first, tactile surfaces second, then details that reveal themselves slowly through use.</p></div></div></section>
      {related.length > 0 && <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><p className="eyebrow text-black/45">You may also like</p><h2 className="mt-5 text-4xl font-light tracking-[-.04em] sm:text-6xl">Continue the room.</h2><div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{related.map((item) => <ProductCard key={item.slug} product={item} />)}</div></section>}
    </SiteShell>
  );
}

function Info({ icon, title, copy }: { icon: React.ReactNode; title: string; copy: string }) { return <div className="flex gap-3">{icon}<div><p className="font-medium">{title}</p><p className="mt-1 leading-5 text-black/50">{copy}</p></div></div>; }
