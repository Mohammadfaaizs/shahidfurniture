"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Trash2 } from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { products } from "@/data/catalog";
import { readIds, WISHLIST_KEY, writeIds } from "@/lib/storage";

export function SavedProducts() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => setIds(readIds(WISHLIST_KEY)), []);
  const saved = products.filter((product) => ids.includes(product.slug));
  function clear() { writeIds(WISHLIST_KEY, []); setIds([]); }
  if (!saved.length) return <EmptyState title="Your wishlist is quiet." copy="Save pieces from the collection and they will appear here on this device." href="/furniture" label="Explore furniture" />;
  return <><div className="mb-10 flex items-center justify-between"><p className="text-sm text-black/50">{saved.length} saved {saved.length === 1 ? "piece" : "pieces"}</p><button onClick={clear} className="flex items-center gap-2 text-sm underline underline-offset-6"><Trash2 size={15} /> Clear wishlist</button></div><div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">{saved.map((product) => <ProductCard key={product.slug} product={product} />)}</div></>;
}

export function EmptyState({ title, copy, href, label }: { title: string; copy: string; href: string; label: string }) {
  return <div className="border border-black/10 bg-[#ebe7de] px-6 py-16 text-center sm:px-10 sm:py-24"><h2 className="text-4xl font-light tracking-[-.04em] sm:text-6xl">{title}</h2><p className="mx-auto mt-5 max-w-xl leading-7 text-black/58">{copy}</p><Link href={href} className="button-dark mt-8">{label} <ArrowRight size={17} /></Link></div>;
}
