"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { readIds, toggleId, WISHLIST_KEY } from "@/lib/storage";

export function SaveProduct({ slug }: { slug: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => setSaved(readIds(WISHLIST_KEY).includes(slug)), [slug]);
  return <button onClick={() => setSaved(toggleId(WISHLIST_KEY, slug).includes(slug))} className="mt-3 flex w-full items-center justify-center gap-2 border border-black/15 py-4 text-xs font-semibold uppercase tracking-[.08em]"><Heart size={17} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved to wishlist" : "Save to wishlist"}</button>;
}
