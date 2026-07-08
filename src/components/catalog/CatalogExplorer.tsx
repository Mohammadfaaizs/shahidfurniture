"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";

import type { Product } from "@/data/catalog";
import { ProductCard } from "./ProductCard";

export function CatalogExplorer({
  products,
  title,
}: {
  products: Product[];
  title: string;
}) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [material, setMaterial] = useState("All");
  const [colour, setColour] = useState("All");
  const [sort, setSort] = useState("Featured");

  const materials = [
    "All",
    ...Array.from(
      new Set(products.map((product) => product.material))
    ),
  ];

  const colours = [
    "All",
    ...Array.from(
      new Set(products.map((product) => product.colour))
    ),
  ];

  const filtered = useMemo(() => {
    let result = products.filter(
      (product) =>
        (material === "All" || product.material === material) &&
        (colour === "All" || product.colour === colour)
    );

    if (sort === "Price low") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "Price high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, material, colour, sort]);

  const activeFilters = [
    material !== "All" ? material : null,
    colour !== "All" ? colour : null,
  ].filter(Boolean);

  const resetFilters = () => {
    setMaterial("All");
    setColour("All");
  };

  return (
    <>
      {/* Premium catalogue control panel */}

      <div className="relative overflow-hidden border border-black/[0.08] bg-[#f1efe8] px-5 py-5 sm:px-7 lg:px-9 lg:py-7">
        <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-white/70 blur-3xl" />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-black/10 bg-white/70 shadow-[0_12px_35px_rgba(0,0,0,0.06)] backdrop-blur">
              <Sparkles size={17} strokeWidth={1.5} />
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-black/40">
                Curated collection
              </p>

              <p className="mt-1 text-sm text-black/70">
                {filtered.length} {title.toLowerCase()} selected for modern
                interiors
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="group flex min-h-12 items-center justify-between gap-8 border border-black/10 bg-white/70 px-5 text-sm transition duration-300 hover:border-black hover:bg-black hover:text-white sm:min-w-[190px]"
            >
              <span className="flex items-center gap-2.5">
                <SlidersHorizontal
                  size={16}
                  strokeWidth={1.6}
                />

                All filters

                {activeFilters.length > 0 && (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-black px-1 text-[10px] text-white transition group-hover:bg-white group-hover:text-black">
                    {activeFilters.length}
                  </span>
                )}
              </span>

              <ArrowRight
                size={15}
                className="transition duration-300 group-hover:translate-x-1"
              />
            </button>

            <label className="relative min-h-12 border border-black/10 bg-white/70 sm:min-w-[190px]">
              <span className="sr-only">
                Sort products
              </span>

              <select
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value)
                }
                className="h-12 w-full cursor-pointer appearance-none bg-transparent px-5 pr-11 text-sm outline-none"
              >
                <option>Featured</option>
                <option>Price low</option>
                <option>Price high</option>
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
              />
            </label>
          </div>
        </div>

        {/* Active filters */}

        {activeFilters.length > 0 && (
          <div className="relative mt-5 flex flex-wrap items-center gap-2 border-t border-black/[0.07] pt-5">
            <span className="mr-1 text-[10px] uppercase tracking-[0.2em] text-black/40">
              Active
            </span>

            {material !== "All" && (
              <button
                type="button"
                onClick={() => setMaterial("All")}
                className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-2 text-xs transition hover:border-black"
              >
                {material}

                <X size={12} />
              </button>
            )}

            {colour !== "All" && (
              <button
                type="button"
                onClick={() => setColour("All")}
                className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-2 text-xs transition hover:border-black"
              >
                {colour}

                <X size={12} />
              </button>
            )}

            <button
              type="button"
              onClick={resetFilters}
              className="ml-1 text-xs text-black/45 underline decoration-black/25 underline-offset-4 transition hover:text-black"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Products grid */}

      <div className="grid grid-cols-1 gap-x-4 gap-y-14 py-10 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6 xl:gap-y-16">
        {filtered.map((product, index) => (
          <ProductCard
            key={product.slug}
            product={product}
            index={index}
          />
        ))}
      </div>

      {/* Empty result */}

      {filtered.length === 0 && (
        <div className="border border-black/10 bg-[#f1efe8] px-6 py-24 text-center">
          <p className="text-[10px] uppercase tracking-[0.24em] text-black/40">
            No results
          </p>

          <p className="mt-5 text-3xl font-light tracking-[-0.03em] sm:text-5xl">
            No pieces match this combination.
          </p>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-black/55">
            Reset the filters and continue exploring our curated
            furniture collection.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="mt-8 inline-flex min-h-12 items-center gap-3 bg-black px-6 text-sm text-white transition hover:bg-black/80"
          >
            Reset filters

            <ArrowRight size={15} />
          </button>
        </div>
      )}

      {/* Luxury filter drawer */}

      {filtersOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
          onClick={() => setFiltersOpen(false)}
        >
          <aside
            onClick={(event) =>
              event.stopPropagation()
            }
            className="ml-auto flex h-full w-full max-w-[520px] flex-col overflow-y-auto bg-[#f8f7f3] shadow-[-30px_0_80px_rgba(0,0,0,0.18)]"
          >
            <div className="sticky top-0 z-10 border-b border-black/10 bg-[#f8f7f3]/95 px-7 py-6 backdrop-blur-xl sm:px-10 sm:py-8">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-black/40">
                    Refine your edit
                  </p>

                  <h2 className="mt-3 text-4xl font-light tracking-[-0.04em] sm:text-5xl">
                    Filters
                  </h2>
                </div>

                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() =>
                    setFiltersOpen(false)
                  }
                  className="grid h-11 w-11 place-items-center rounded-full border border-black/10 transition hover:bg-black hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 px-7 pb-8 sm:px-10">
              <FilterGroup
                label="Material"
                values={materials}
                value={material}
                setValue={setMaterial}
              />

              <FilterGroup
                label="Colour"
                values={colours}
                value={colour}
                setValue={setColour}
              />
            </div>

            <div className="sticky bottom-0 border-t border-black/10 bg-[#f8f7f3]/95 px-7 py-6 backdrop-blur-xl sm:px-10">
              <button
                type="button"
                onClick={() =>
                  setFiltersOpen(false)
                }
                className="group flex min-h-14 w-full items-center justify-between bg-black px-6 text-sm text-white transition hover:bg-[#282824]"
              >
                <span>
                  Show {filtered.length} pieces
                </span>

                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </button>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 w-full text-center text-xs text-black/50 underline decoration-black/25 underline-offset-4 transition hover:text-black"
              >
                Clear all filters
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

function FilterGroup({
  label,
  values,
  value,
  setValue,
}: {
  label: string;
  values: string[];
  value: string;
  setValue: (value: string) => void;
}) {
  return (
    <div className="border-b border-black/10 py-9">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-black/45">
          {label}
        </p>

        <span className="text-xs text-black/35">
          {value}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {values.map((item) => {
          const selected = value === item;

          return (
            <button
              key={item}
              type="button"
              onClick={() => setValue(item)}
              className={`min-h-12 border px-4 text-left text-sm transition duration-300 ${
                selected
                  ? "border-black bg-black text-white"
                  : "border-black/10 bg-white/40 hover:border-black hover:bg-white"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}