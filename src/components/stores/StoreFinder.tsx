"use client";

import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";

const stores = [
  { city: "New Delhi", area: "Mehrauli design district", hours: "Mon–Sat · 10:30–19:30", image: "/images/work-lounge.jpg" },
  { city: "Mumbai", area: "Andheri West", hours: "Mon–Sun · 11:00–20:00", image: "/images/living-chocolate.jpg" },
  { city: "Bengaluru", area: "Indiranagar", hours: "Mon–Sun · 10:30–20:00", image: "/images/office.jpg" },
  { city: "Chennai", area: "Nungambakkam", hours: "Mon–Sat · 10:30–19:30", image: "/images/dining-light.jpg" },
  { city: "Hyderabad", area: "Jubilee Hills", hours: "Mon–Sun · 11:00–20:00", image: "/images/hero-lounge.jpg" },
];

export function StoreFinder() {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => stores.filter((store) => `${store.city} ${store.area}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <><div className="flex items-center border-b border-black py-3"><Search size={23} strokeWidth={1.4} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by city or area" className="w-full bg-transparent px-4 text-xl font-light outline-none sm:text-3xl" /></div><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{visible.map((store) => <article key={store.city} className="group border border-black/10 bg-white"><div className="aspect-[4/3] overflow-hidden"><img src={store.image} alt={`${store.city} showroom concept`} className="image-cover transition duration-700 group-hover:scale-105" /></div><div className="p-6"><p className="eyebrow text-black/40">Showroom</p><h2 className="mt-3 text-3xl font-light">{store.city}</h2><p className="mt-3 flex items-center gap-2 text-sm text-black/55"><MapPin size={15} /> {store.area}</p><p className="mt-2 text-sm text-black/55">{store.hours}</p><button className="mt-6 text-sm underline underline-offset-8">View store details</button></div></article>)}{visible.length === 0 && <p className="py-12 text-black/55">No showroom matches “{query}”. Try a larger city name.</p>}</div></>;
}
