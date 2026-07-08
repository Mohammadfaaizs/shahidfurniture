import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
export default function NotFound() { return <SiteShell><section className="mx-auto flex min-h-[65svh] max-w-[1600px] items-center px-5 py-20 sm:px-8 lg:px-12"><div><p className="eyebrow text-black/45">404</p><h1 className="mt-6 text-6xl font-light tracking-[-.05em] sm:text-8xl">This room does not exist.</h1><p className="mt-6 max-w-xl leading-7 text-black/58">The page may have moved or the address may be incomplete.</p><Link href="/" className="button-dark mt-8">Return home <ArrowRight size={17} /></Link></div></section></SiteShell>; }
