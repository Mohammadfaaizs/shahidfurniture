import { Reveal } from "@/components/common/Reveal";
import { SiteShell } from "@/components/site/SiteShell";
import { StoreFinder } from "@/components/stores/StoreFinder";

export default function StoresPage() {
  return <SiteShell><section className="bg-[#ded8cd]"><div className="mx-auto max-w-[1600px] px-5 pb-14 pt-16 sm:px-8 lg:px-12 lg:pb-20 lg:pt-24"><Reveal><p className="eyebrow text-black/45">Store locator</p><h1 className="display-title mt-6 max-w-5xl">See the materials. Sit down. Stay a while.</h1><p className="mt-8 max-w-2xl text-base leading-7 text-black/58 sm:text-lg">Find a concept showroom and explore furniture, finishes and room planning in person. Store details below are demo content for this frontend project.</p></Reveal></div></section><section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"><StoreFinder /></section></SiteShell>;
}
