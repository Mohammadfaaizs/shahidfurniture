"use client";

import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { useEffect, useState } from "react";

import type { Product } from "@/data/catalog";
import { formatPrice } from "@/data/catalog";

import {
  readIds,
  toggleId,
  WISHLIST_KEY,
} from "@/lib/storage";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(
      readIds(WISHLIST_KEY).includes(product.slug)
    );
  }, [product.slug]);

  return (
    <article className="group relative">
      {/* Product image */}

      <div className="relative overflow-hidden bg-[#e9e6de]">
        <Link
          href={`/product/${product.slug}`}
          className="relative block aspect-[4/5] overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}

          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-[1100ms] ease-[cubic-bezier(.2,.75,.25,1)] group-hover:scale-[1.055]"
          />

          {/* Luxury image overlay */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0 opacity-0 transition duration-500 group-hover:opacity-100" />

          {/* Hover product action */}

          <div className="absolute inset-x-4 bottom-4 flex translate-y-5 items-center justify-between gap-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/80">
              Discover the piece
            </span>

            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-black shadow-xl">
              <ArrowUpRight
                size={17}
                strokeWidth={1.6}
              />
            </span>
          </div>
        </Link>

        {/* Number and product badge */}

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="bg-[#f8f7f3]/92 px-3 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-black backdrop-blur">
            {String(index + 1).padStart(2, "0")}
          </span>

          {product.badge && (
            <span className="bg-black px-3 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-white">
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist */}

        <button
          type="button"
          aria-label={
            saved
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          onClick={() =>
            setSaved(
              toggleId(
                WISHLIST_KEY,
                product.slug
              ).includes(product.slug)
            )
          }
          className={`absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border backdrop-blur-md transition duration-300 hover:scale-105 ${
            saved
              ? "border-black bg-black text-white"
              : "border-white/70 bg-[#f8f7f3]/88 text-black hover:border-black hover:bg-black hover:text-white"
          }`}
        >
          <Heart
            size={17}
            fill={saved ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Product information */}

      <Link
        href={`/product/${product.slug}`}
        className="block pt-5"
      >
        <div className="mb-3 flex items-center gap-3">
          <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-black/40">
            {product.collection} collection
          </span>

          <span className="h-px flex-1 bg-black/[0.08]" />
        </div>

        <div className="flex items-start justify-between gap-5">
          <h3 className="max-w-[70%] text-[17px] font-medium tracking-[-0.02em] transition duration-300 group-hover:opacity-55 sm:text-lg">
            {product.name}
          </h3>

          <span className="shrink-0 text-sm font-medium tracking-[-0.02em]">
            {formatPrice(product.price)}
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-4 text-xs text-black/45">
          <p>
            {product.material} · {product.colour}
          </p>

          <span className="hidden text-[10px] uppercase tracking-[0.18em] transition duration-300 group-hover:text-black sm:inline">
            View piece
          </span>
        </div>
      </Link>
    </article>
  );
}