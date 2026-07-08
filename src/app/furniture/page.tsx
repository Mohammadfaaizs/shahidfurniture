import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Reveal } from "@/components/common/Reveal";
import { categories, products } from "@/data/catalog";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export default function FurniturePage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1600px] px-5 pb-12 pt-16 sm:px-8 lg:px-12 lg:pb-16 lg:pt-24">
        <Reveal>
          <p className="eyebrow text-black/45">Furniture</p>

          <h1 className="display-title mt-6">
            Designed around
            <br />
            the way you live.
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-7 text-black/58 sm:text-lg">
            Explore seating, tables, storage, beds, lighting and objects shaped
            by quiet details and contemporary proportions.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Premium category navigation */}

        <div className="mb-8 border-y border-black/[0.08] py-4 sm:py-5">
          <div className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category, index) => (
              <Link
                key={category.slug}
                href={`/furniture/${category.slug}`}
                className="group flex min-w-[210px] shrink-0 items-center justify-between gap-6 border border-black/[0.09] bg-[#f3f1eb] px-5 py-4 transition duration-300 hover:-translate-y-0.5 hover:border-black hover:bg-black hover:text-white sm:min-w-[230px]"
              >
                <span className="flex items-center gap-4">
                  <span className="text-[9px] font-medium tracking-[0.2em] opacity-40">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-sm font-medium tracking-[-0.01em]">
                    {category.name}
                  </span>
                </span>

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="opacity-45 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </div>

        <CatalogExplorer products={products} title="Pieces" />
      </section>
    </SiteShell>
  );
}