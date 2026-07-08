"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { CART_KEY, readIds, writeIds } from "@/lib/storage";

export function AddToBag({ slug }: { slug: string }) {
  const [added, setAdded] = useState(false);
  const add = () => {
    const ids = readIds(CART_KEY);
    if (!ids.includes(slug)) writeIds(CART_KEY, [...ids, slug]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };
  return <button onClick={add} className="button-dark w-full justify-center py-4">{added ? <><Check size={18} /> Added to bag</> : <><ShoppingBag size={18} /> Add to bag</>}</button>;
}
