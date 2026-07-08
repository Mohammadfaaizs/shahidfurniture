import { notFound } from "next/navigation";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { SiteShell } from "@/components/site/SiteShell";
import { categories, products } from "@/data/catalog";

export function generateStaticParams() { return categories.map((category) => ({ category: category.slug })); }

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const items = products.filter((product) => product.category === slug);
  return (
    <SiteShell>
      <section className="relative min-h-[58svh] overflow-hidden bg-black text-white">
        <img src={category.image} alt={category.name} className="absolute inset-0 h-full w-full object-cover opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
        <div className="relative mx-auto flex min-h-[58svh] max-w-[1600px] items-end px-5 py-12 sm:px-8 lg:px-12 lg:py-16"><div className="max-w-3xl"><p className="eyebrow text-white/65">Furniture / {category.name}</p><h1 className="mt-5 text-6xl font-light tracking-[-.05em] sm:text-8xl">{category.name}</h1><p className="mt-5 max-w-xl text-base leading-7 text-white/75">{category.copy}</p></div></div>
      </section>
      <section className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        {items.length > 0 ? <CatalogExplorer products={items} title={category.name} /> : <div className="grid gap-8 py-16 lg:grid-cols-2 lg:items-center"><div><p className="eyebrow text-black/45">Collection preview</p><h2 className="mt-5 text-5xl font-light tracking-[-.04em]">The {category.name.toLowerCase()} edit is taking shape.</h2><p className="mt-6 max-w-xl leading-7 text-black/60">This frontend is structured for a full catalogue API. Add product records from the future backend and this category page will populate using the same product-grid system.</p></div><img src={category.image} alt="" className="aspect-[4/3] w-full object-cover" /></div>}
      </section>
    </SiteShell>
  );
}
