"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatPrice, products } from "@/data/catalog";
import { CART_KEY, readIds, writeIds } from "@/lib/storage";
import { EmptyState } from "@/components/account/SavedProducts";

export function CartContents() {
  const [ids, setIds] = useState<string[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [checkout, setCheckout] = useState(false);
  useEffect(() => { const next = readIds(CART_KEY); setIds(next); setQuantities(Object.fromEntries(next.map((id) => [id, 1]))); }, []);
  const items = products.filter((product) => ids.includes(product.slug));
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * (quantities[item.slug] || 1), 0), [items, quantities]);
  function remove(id: string) { const next = ids.filter((item) => item !== id); writeIds(CART_KEY, next); setIds(next); }
  function quantity(id: string, delta: number) { setQuantities((current) => ({ ...current, [id]: Math.max(1, (current[id] || 1) + delta) })); }

  if (checkout) return <div className="border border-black/10 bg-[#e7e2d8] p-8 sm:p-14"><ShoppingBag size={32} strokeWidth={1.3} /><h2 className="mt-7 text-5xl font-light tracking-[-.04em]">Checkout is ready for the backend.</h2><p className="mt-6 max-w-2xl leading-7 text-black/60">The cart, quantity controls and order total work in the frontend. Payment and real order creation are intentionally not faked; we will connect them to secure backend endpoints and a payment provider in the next project phase.</p><button onClick={() => setCheckout(false)} className="mt-8 text-sm underline underline-offset-8">Return to bag</button></div>;
  if (!items.length) return <EmptyState title="Your bag is empty." copy="Browse the collection and add pieces to build your room." href="/furniture" label="Shop furniture" />;

  return <div className="grid gap-10 lg:grid-cols-[1.2fr_.55fr] lg:gap-16"><div>{items.map((item) => <article key={item.slug} className="grid grid-cols-[110px_1fr] gap-5 border-b border-black/10 py-6 sm:grid-cols-[170px_1fr_auto] sm:gap-7"><Link href={`/product/${item.slug}`} className="aspect-[4/5] overflow-hidden bg-[#e8e5dd]"><img src={item.image} alt={item.name} className="image-cover" /></Link><div><p className="eyebrow text-black/40">{item.collection}</p><Link href={`/product/${item.slug}`} className="mt-2 block text-xl font-light sm:text-2xl">{item.name}</Link><p className="mt-2 text-xs text-black/50">{item.material} · {item.colour}</p><div className="mt-5 inline-flex items-center border border-black/15"><button aria-label="Decrease quantity" onClick={() => quantity(item.slug, -1)} className="p-2.5"><Minus size={14} /></button><span className="min-w-9 text-center text-sm">{quantities[item.slug] || 1}</span><button aria-label="Increase quantity" onClick={() => quantity(item.slug, 1)} className="p-2.5"><Plus size={14} /></button></div></div><div className="col-start-2 flex items-end justify-between sm:col-auto sm:flex-col sm:items-end"><p className="text-sm sm:text-base">{formatPrice(item.price * (quantities[item.slug] || 1))}</p><button onClick={() => remove(item.slug)} className="flex items-center gap-1.5 text-xs text-black/50 hover:text-black"><Trash2 size={14} /> Remove</button></div></article>)}</div><aside className="h-fit bg-[#e9e5dc] p-7 sm:p-9 lg:sticky lg:top-28"><p className="eyebrow text-black/45">Order summary</p><div className="mt-7 space-y-4 text-sm"><div className="flex justify-between"><span className="text-black/55">Subtotal</span><span>{formatPrice(total)}</span></div><div className="flex justify-between"><span className="text-black/55">Delivery</span><span>Calculated later</span></div></div><div className="mt-7 flex justify-between border-t border-black/15 pt-6 text-xl"><span>Total</span><span>{formatPrice(total)}</span></div><button onClick={() => setCheckout(true)} className="button-dark mt-8 w-full justify-center">Continue to checkout <ArrowRight size={17} /></button><p className="mt-5 text-xs leading-5 text-black/45">Frontend demonstration. No payment is taken.</p></aside></div>;
}
