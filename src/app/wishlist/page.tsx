import { SavedProducts } from "@/components/account/SavedProducts";
import { SiteShell } from "@/components/site/SiteShell";
export default function WishlistPage() { return <SiteShell><section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"><p className="eyebrow text-black/45">Wishlist</p><h1 className="display-title mt-6">Pieces worth returning to.</h1><div className="mt-12"><SavedProducts /></div></section></SiteShell>; }
