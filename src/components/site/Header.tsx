"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Heart, MapPin, Menu, Search, ShoppingBag, X } from "lucide-react";
import { categories, navColumns, products } from "@/data/catalog";
import { CART_KEY, readIds, WISHLIST_KEY } from "@/lib/storage";

const itemHref = (label: string) => {
  const category = categories.find((item) => item.name.toLowerCase() === label.toLowerCase());
  if (category) return `/furniture/${category.slug}`;
  if (label.toLowerCase().includes("room")) return `/rooms/${label.toLowerCase().replaceAll(" ", "-")}`;
  return "/furniture";
};

export function Header() {
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const update = () => {
      setWishlistCount(readIds(WISHLIST_KEY).length);
      setCartCount(readIds(CART_KEY).length);
    };
    update();
    window.addEventListener("storage", update);
    window.addEventListener("atelier-storage-change", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("atelier-storage-change", update);
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter((product) => `${product.name} ${product.category} ${product.material}`.toLowerCase().includes(q)).slice(0, 5);
  }, [query]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f8f7f3]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex min-w-0 items-center gap-7">
            <button className="lg:hidden" onClick={() => setMobile(true)} aria-label="Open menu"><Menu size={22} /></button>
            <Link href="/" className="shrink-0 text-[19px] font-semibold tracking-[0.18em]">SHAHID FURNITURE</Link>
            <nav className="hidden items-center gap-6 lg:flex">
              <button onClick={() => setMega((value) => !value)} className="nav-link flex items-center gap-1.5">Furniture <ChevronDown size={13} /></button>
              <Link className="nav-link" href="/rooms">Rooms</Link>
              <Link className="nav-link" href="/inspiration">Inspiration</Link>
              <Link className="nav-link" href="/design-service">Design service</Link>
              <Link className="nav-link" href="/about">Our story</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4 sm:gap-5">
            <button onClick={() => setSearchOpen(true)} aria-label="Search"><Search size={19} strokeWidth={1.6} /></button>
            <Link href="/stores" aria-label="Stores" className="hidden sm:block"><MapPin size={19} strokeWidth={1.6} /></Link>
            <Link href="/wishlist" aria-label="Wishlist" className="relative"><Heart size={19} strokeWidth={1.6} />{wishlistCount > 0 && <span className="count-badge">{wishlistCount}</span>}</Link>
            <Link href="/cart" aria-label="Shopping bag" className="relative"><ShoppingBag size={19} strokeWidth={1.6} />{cartCount > 0 && <span className="count-badge">{cartCount}</span>}</Link>
          </div>
        </div>
        {mega && (
          <div className="absolute inset-x-0 top-full border-b border-black/10 bg-[#f8f7f3] shadow-[0_30px_70px_rgba(0,0,0,.08)]">
            <div className="mx-auto grid max-w-[1600px] grid-cols-4 gap-10 px-12 py-10">
              {navColumns.map((column) => (
                <div key={column.title}>
                  <p className="mb-5 text-[11px] uppercase tracking-[0.2em] text-black/45">{column.title}</p>
                  <div className="space-y-3">
                    {column.links.map((link) => <Link onClick={() => setMega(false)} className="block text-sm hover:opacity-50" key={link} href={itemHref(link)}>{link}</Link>)}
                  </div>
                </div>
              ))}
              <Link onClick={() => setMega(false)} href="/rooms/living-room" className="group relative min-h-64 overflow-hidden bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/hero-lounge.jpg" alt="Warm contemporary interior" className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white"><p className="text-[10px] uppercase tracking-[.22em]">The edit</p><p className="mt-2 text-2xl">Warm modernism</p></div>
              </Link>
            </div>
          </div>
        )}
      </header>

      {mobile && (
        <div className="fixed inset-0 z-[80] bg-[#f8f7f3] p-6 lg:hidden">
          <div className="flex items-center justify-between"><span className="text-lg font-semibold tracking-[.18em]">SHAHID FURNITURE</span><button onClick={() => setMobile(false)}><X /></button></div>
          <nav className="mt-14 space-y-3">
            {["Furniture", "Rooms", "Inspiration", "Design service", "Our story", "Store locator"].map((item) => {
              const href = item === "Furniture" ? "/furniture" : item === "Our story" ? "/about" : item === "Store locator" ? "/stores" : `/${item.toLowerCase().replaceAll(" ", "-")}`;
              return <Link key={item} href={href} onClick={() => setMobile(false)} className="flex items-center justify-between border-b border-black/10 py-4 text-3xl font-light"><span>{item}</span><span className="text-lg">↗</span></Link>;
            })}
          </nav>
        </div>
      )}

      {searchOpen && (
        <div className="fixed inset-0 z-[90] bg-[#f8f7f3]/98 backdrop-blur-xl">
          <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-14">
            <div className="flex justify-end"><button onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={28} /></button></div>
            <p className="mt-10 text-[11px] uppercase tracking-[.22em] text-black/45">Search the collection</p>
            <div className="mt-4 flex items-center border-b border-black pb-3"><Search size={27} strokeWidth={1.3} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Sofa, chair, oak, lighting..." className="w-full bg-transparent px-4 text-3xl font-light outline-none sm:text-5xl" /></div>
            <div className="mt-10 space-y-2">
              {query && results.length === 0 && <p className="py-6 text-black/55">No pieces found. Try a material or category.</p>}
              {results.map((product) => <Link onClick={() => setSearchOpen(false)} key={product.slug} href={`/product/${product.slug}`} className="grid grid-cols-[82px_1fr_auto] items-center gap-4 border-b border-black/10 py-3"><div className="aspect-square overflow-hidden bg-[#ebe9e2]"><img src={product.image} alt="" className="h-full w-full object-cover" /></div><div><p className="font-medium">{product.name}</p><p className="mt-1 text-xs uppercase tracking-widest text-black/45">{product.collection} collection</p></div><span>↗</span></Link>)}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
