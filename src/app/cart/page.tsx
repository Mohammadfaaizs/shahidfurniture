import { CartContents } from "@/components/account/CartContents";
import { SiteShell } from "@/components/site/SiteShell";
export default function CartPage() { return <SiteShell><section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"><p className="eyebrow text-black/45">Shopping bag</p><h1 className="display-title mt-6">Your room, in progress.</h1><div className="mt-12"><CartContents /></div></section></SiteShell>; }
