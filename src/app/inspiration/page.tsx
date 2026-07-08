import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { SiteShell } from "@/components/site/SiteShell";
import { stories } from "@/data/catalog";

export default function InspirationPage() {
  const [feature, ...rest] = stories;
  return <SiteShell>
    <section className="mx-auto max-w-[1600px] px-5 pb-14 pt-16 sm:px-8 lg:px-12 lg:pb-20 lg:pt-24"><Reveal><p className="eyebrow text-black/45">Inspiration</p><h1 className="display-title mt-6 max-w-5xl">Ideas for a more considered home.</h1><p className="mt-8 max-w-2xl text-base leading-7 text-black/58 sm:text-lg">Trends, practical guides and material thinking for spaces that feel current without becoming temporary.</p></Reveal></section>
    <section className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12"><Reveal><Link href={`/inspiration/${feature.slug}`} className="group grid min-h-[680px] overflow-hidden bg-[#272d29] text-white lg:grid-cols-[1.15fr_.85fr]"><div className="min-h-[480px] overflow-hidden"><img src={feature.image} alt={feature.title} className="image-cover transition duration-700 group-hover:scale-105" /></div><div className="flex items-end p-8 sm:p-12 lg:p-16"><div><p className="eyebrow text-white/55">{feature.category}</p><h2 className="mt-5 text-5xl font-light leading-[.94] tracking-[-.045em] sm:text-7xl">{feature.title}</h2><p className="mt-6 max-w-lg leading-7 text-white/70">{feature.excerpt}</p><span className="mt-8 inline-flex items-center gap-2 text-sm underline underline-offset-8">Read the story <ArrowRight size={16} /></span></div></div></Link></Reveal></section>
    <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32"><div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{rest.map((story, index) => <Reveal key={story.slug} delay={(index % 3) * .06}><Link href={`/inspiration/${story.slug}`} className="group block"><div className="aspect-[4/3] overflow-hidden bg-[#e7e4dc]"><img src={story.image} alt={story.title} className="image-cover transition duration-700 group-hover:scale-105" /></div><p className="eyebrow mt-5 text-black/45">{story.category}</p><h2 className="mt-3 text-3xl font-light leading-tight tracking-[-.03em]">{story.title}</h2><p className="mt-3 leading-6 text-black/55">{story.excerpt}</p></Link></Reveal>)}</div></section>
  </SiteShell>;
}
