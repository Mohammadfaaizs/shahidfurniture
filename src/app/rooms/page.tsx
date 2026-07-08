import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { SiteShell } from "@/components/site/SiteShell";
import { roomGuides } from "@/data/catalog";

export default function RoomsPage() {
  return <SiteShell>
    <section className="mx-auto max-w-[1600px] px-5 pb-14 pt-16 sm:px-8 lg:px-12 lg:pb-20 lg:pt-24"><Reveal><p className="eyebrow text-black/45">Rooms</p><h1 className="display-title mt-6 max-w-5xl">Spaces made to feel like your own.</h1><p className="mt-8 max-w-2xl text-base leading-7 text-black/58 sm:text-lg">Explore complete room directions, practical layout thinking and material stories for every part of the home.</p></Reveal></section>
    <section className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32"><div className="grid gap-5 lg:grid-cols-2">{roomGuides.map((room, index) => <Reveal key={room.slug} delay={(index % 2) * .08}><Link href={`/rooms/${room.slug}`} className="group relative block min-h-[620px] overflow-hidden bg-black"><img src={room.image} alt={room.name} className="image-cover opacity-90 transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10"><p className="eyebrow text-white/60">{room.eyebrow}</p><h2 className="mt-3 text-4xl font-light tracking-[-.04em] sm:text-6xl">{room.name}</h2><p className="mt-4 max-w-xl leading-7 text-white/70">{room.copy}</p><span className="mt-7 inline-flex items-center gap-2 text-sm underline underline-offset-8">Explore the room <ArrowRight size={16} /></span></div></Link></Reveal>)}</div></section>
  </SiteShell>;
}
