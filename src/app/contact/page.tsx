import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { FrontendForm } from "@/components/forms/FrontendForm";
import { SiteShell } from "@/components/site/SiteShell";

export default function ContactPage() {
  return <SiteShell><section className="mx-auto max-w-[1600px] px-5 pb-14 pt-16 sm:px-8 lg:px-12 lg:pb-20 lg:pt-24"><Reveal><p className="eyebrow text-black/45">Contact</p><h1 className="display-title mt-6 max-w-5xl">Questions about a piece, a room or your order?</h1></Reveal></section><section className="mx-auto grid max-w-[1600px] gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[.65fr_1.35fr] lg:px-12 lg:pb-32"><Reveal><div className="space-y-8 border-t border-black/15 pt-7"><ContactLine icon={<Phone size={20} />} title="Call" copy="+91 00000 00000\nMon–Sat · 10:00–18:00" /><ContactLine icon={<Mail size={20} />} title="Email" copy="hello@ateliernord.example\nReplies within one business day" /><ContactLine icon={<MapPin size={20} />} title="Showrooms" copy="Explore concept stores in major cities\nthrough the store locator" /></div></Reveal><Reveal delay={.1} className="bg-[#ebe7de] p-6 sm:p-10"><FrontendForm /></Reveal></section></SiteShell>;
}

function ContactLine({ icon, title, copy }: { icon: React.ReactNode; title: string; copy: string }) { return <div className="flex gap-4">{icon}<div><h2 className="text-lg font-medium">{title}</h2><p className="mt-2 whitespace-pre-line text-sm leading-6 text-black/55">{copy}</p></div></div>; }
