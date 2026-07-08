import Link from "next/link";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export function Footer() {
  const columns = [
    { title: "Explore", items: [["Furniture", "/furniture"], ["Rooms", "/rooms"], ["Inspiration", "/inspiration"], ["Design service", "/design-service"]] },
    { title: "Service", items: [["Contact", "/contact"], ["Store locator", "/stores"], ["Delivery", "/customer-service"], ["Product care", "/customer-service"]] },
    { title: "Shahid furniture", items: [["Our story", "/about"], ["Craftsmanship", "/about"], ["Materials", "/inspiration/natural-materials"], ["Journal", "/inspiration"]] },
  ];
  return (
    <footer className="bg-[#1f201f] text-white">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-14 border-b border-white/15 pb-16 lg:grid-cols-[1.4fr_1fr]">
          <div><p className="eyebrow text-white/55">Private view</p><h2 className="mt-5 max-w-2xl text-4xl font-light leading-[1.05] sm:text-6xl">Design notes, new pieces and spaces worth seeing.</h2></div>
          <NewsletterForm />
        </div>
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div><Link href="/" className="text-xl font-semibold tracking-[.18em]">SHAHID FURNITURE </Link><p className="mt-5 max-w-xs text-sm leading-6 text-white/55">Contemporary furniture and interior direction for considered modern living.</p></div>
          {columns.map((column) => <div key={column.title}><p className="mb-5 text-[11px] uppercase tracking-[.2em] text-white/45">{column.title}</p><div className="space-y-3">{column.items.map(([label, href]) => <Link key={label} href={href} className="block text-sm text-white/75 transition hover:text-white">{label}</Link>)}</div></div>)}
        </div>
        <div className="flex flex-col gap-4 border-t border-white/15 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Shahid Furniture. All rights reserved.</p><p> Design and Development by MOHAMMAD FAAIZ</p></div>
      </div>
    </footer>
  );
}
