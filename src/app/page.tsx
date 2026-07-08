import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Reveal } from "@/components/common/Reveal";
import { ProductCard } from "@/components/catalog/ProductCard";
import { SiteShell } from "@/components/site/SiteShell";
import { categories, products, roomGuides, stories } from "@/data/catalog";

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />

      <section className="overflow-hidden border-b border-black/10 bg-[#d9d4c8] py-4">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-[11px] font-medium uppercase tracking-[.22em]">
          {[...Array(2)].flatMap((_, index) => ["Designed for real life", "Material-led", "Personal consultation", "Contemporary craft", "Made to be lived with"].map((text) => <span className="flex items-center gap-10" key={`${index}-${text}`}>{text}<span>✦</span></span>))}
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <Reveal className="grid gap-8 lg:grid-cols-[.78fr_1.22fr] lg:items-end">
          <div><p className="eyebrow text-black/45">The collection</p><h2 className="section-title mt-5">What are you looking for?</h2></div>
          <p className="max-w-xl justify-self-end text-base leading-7 text-black/58 sm:text-lg">A curated collection of furniture and objects with calm proportions, tactile materials and enough character to make a room feel distinctly yours.</p>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 lg:mt-16 lg:gap-5">
          {categories.slice(0, 8).map((category, index) => (
            <Reveal key={category.slug} delay={(index % 4) * .06}>
              <Link href={`/furniture/${category.slug}`} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-[#e5e2da]"><img src={category.image} alt={category.name} className="image-cover transition duration-700 ease-out group-hover:scale-105" /></div>
                <div className="flex items-center justify-between py-3"><h3 className="text-sm sm:text-base">{category.name}</h3><span className="transition group-hover:translate-x-1">↗</span></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grid min-h-[82svh] bg-[#435348] text-white lg:grid-cols-2">
        <div className="relative min-h-[54svh] overflow-hidden lg:min-h-full"><img src="/images/living-blue.jpg" alt="Contemporary living room" className="image-cover kenburns" /><div className="absolute inset-0 bg-black/10" /></div>
        <div className="flex items-center px-5 py-16 sm:px-10 lg:px-16 xl:px-24">
          <Reveal><p className="eyebrow text-white/55">The seasonal edit</p><h2 className="mt-6 text-5xl font-light leading-[.94] tracking-[-.04em] sm:text-7xl">A softer kind of modern.</h2><p className="mt-7 max-w-xl text-base leading-7 text-white/72 sm:text-lg">Warm timber, tactile upholstery and generous silhouettes make minimal spaces feel more personal. Discover the pieces shaping our idea of warm modernism.</p><Link href="/inspiration/warm-modernism" className="button-light mt-9">Explore the trend <ArrowRight size={17} /></Link></Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow text-black/45">Curated pieces</p><h2 className="section-title mt-5">New to the floor.</h2></div><Link href="/furniture" className="flex items-center gap-2 text-sm underline underline-offset-8">See all furniture <ArrowRight size={16} /></Link></Reveal>
        <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4 lg:mt-16">{products.slice(0, 8).map((product) => <ProductCard key={product.slug} product={product} />)}</div>
      </section>

      <section className="bg-[#e8e4db] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Reveal><p className="eyebrow text-black/45">Rooms</p><h2 className="section-title mt-5 max-w-4xl">Design the room, not just the object.</h2></Reveal>
          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            {roomGuides.slice(0, 3).map((room, index) => <Link key={room.slug} href={`/rooms/${room.slug}`} className={`group relative min-h-[520px] overflow-hidden ${index === 0 ? "lg:col-span-6" : "lg:col-span-3"}`}><img src={room.image} alt={room.name} className="image-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-7 text-white"><p className="eyebrow text-white/65">{room.eyebrow}</p><h3 className="mt-3 text-3xl font-light">{room.name}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-white/75">{room.copy}</p></div></Link>)}
          </div>
          <div className="mt-6 text-right"><Link href="/rooms" className="inline-flex items-center gap-2 text-sm underline underline-offset-8">Explore every room <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="grid bg-[#b7a68a] lg:grid-cols-[1.06fr_.94fr]">
        <div className="order-2 flex items-center px-5 py-16 sm:px-10 lg:order-1 lg:px-16 xl:px-24">
          <Reveal><p className="eyebrow text-black/50">Complimentary design service</p><h2 className="mt-6 text-5xl font-light leading-[.95] tracking-[-.04em] sm:text-7xl">Your room.<br />More resolved.</h2><p className="mt-7 max-w-xl text-base leading-7 text-black/65 sm:text-lg">Bring a floor plan, a mood board or simply a difficult corner. Our concept designers help you turn ideas into a coherent room direction.</p><div className="mt-9 flex flex-wrap gap-3"><Link href="/design-service" className="button-dark">How it works <ArrowRight size={17} /></Link><Link href="/contact" className="border border-black px-6 py-3 text-xs font-semibold uppercase tracking-[.08em]">Book a session</Link></div></Reveal>
        </div>
        <div className="order-1 min-h-[60svh] overflow-hidden lg:order-2"><img src="/images/work-lounge.jpg" alt="Interior design consultation room" className="image-cover" /></div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow text-black/45">Journal</p><h2 className="section-title mt-5">Ideas for considered living.</h2></div><Link href="/inspiration" className="flex items-center gap-2 text-sm underline underline-offset-8">View the journal <ArrowRight size={16} /></Link></Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">{stories.map((story) => <Link key={story.slug} href={`/inspiration/${story.slug}`} className="group"><div className="aspect-[4/3] overflow-hidden bg-[#e7e4dc]"><img src={story.image} alt={story.title} className="image-cover transition duration-700 group-hover:scale-105" /></div><p className="eyebrow mt-5 text-black/45">{story.category}</p><h3 className="mt-3 text-2xl font-light leading-tight">{story.title}</h3><p className="mt-3 text-sm leading-6 text-black/55">{story.excerpt}</p></Link>)}</div>
      </section>
    </SiteShell>
  );
}
