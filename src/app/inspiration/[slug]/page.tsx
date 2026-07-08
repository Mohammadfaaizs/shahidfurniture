import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { SiteShell } from "@/components/site/SiteShell";
import { stories } from "@/data/catalog";

export function generateStaticParams() { return stories.map((story) => ({ slug: story.slug })); }

const details: Record<string, { intro: string; sections: { title: string; copy: string }[] }> = {
  "warm-modernism": { intro: "The newest rooms are less interested in perfect minimalism and more interested in warmth, softness and evidence of real life.", sections: [{ title: "Soften the geometry", copy: "Keep the clarity of modern furniture, but choose rounded corners, broader arms and more generous upholstery. Curves make open spaces feel easier to inhabit." }, { title: "Let materials do the talking", copy: "Oak grain, slubbed linen, bouclé and softly veined stone add variation without requiring more objects. Texture becomes the decoration." }, { title: "Use colour as atmosphere", copy: "Forest, clay, tobacco and chalk work best when they are treated as a room-wide mood rather than isolated accents." }] },
  "sofa-scale-guide": { intro: "The right sofa is not simply the one that fits. It should define circulation, preserve sight lines and match how you actually use the room.", sections: [{ title: "Measure the path around it", copy: "Before width, think about movement. Map doors, windows and the natural route through the room, then preserve generous passage around the sofa." }, { title: "Choose depth for behaviour", copy: "A deeper seat supports lounging. A more upright seat works better for conversation and compact rooms. Comfort is a use case, not one universal dimension." }, { title: "Balance visual weight", copy: "Low broad sofas need lighter tables or open-leg chairs nearby. The eye reads mass before it reads measurements." }] },
  "layered-light": { intro: "A room rarely feels finished with one ceiling light. Atmosphere comes from a small system of light sources working at different heights.", sections: [{ title: "Ambient first", copy: "Create the overall brightness with soft, indirect light. Dimmers are useful because the same room needs a different mood at noon and at night." }, { title: "Add task light", copy: "Place focused light where reading, working or dining happens. The source should help the activity without dominating the room." }, { title: "Finish with a glow", copy: "A sculptural table lamp or low floor lamp creates visual rhythm and makes darker corners feel intentional." }] },
  "natural-materials": { intro: "Natural materials make restrained interiors feel human because every surface contains small variations that mass-perfect finishes cannot reproduce.", sections: [{ title: "Follow the grain", copy: "Use timber as a continuous material story across one or two strong pieces rather than scattering many unrelated wood tones." }, { title: "Contrast tactile surfaces", copy: "Pair smooth stone or glass with woven upholstery, warm wood or soft ceramics. Contrast makes each surface more legible." }, { title: "Allow materials to age", copy: "A considered room gets better as surfaces develop patina. Choose materials that can carry use instead of needing to remain visually untouched." }] },
};

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) notFound();
  const detail = details[slug];
  return <SiteShell>
    <article>
      <header className="mx-auto max-w-[1100px] px-5 pb-12 pt-16 text-center sm:px-8 lg:pb-16 lg:pt-24"><Reveal><p className="eyebrow text-black/45">{story.category}</p><h1 className="mt-6 text-[clamp(3.5rem,8vw,7.6rem)] font-light leading-[.88] tracking-[-.055em]">{story.title}</h1><p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-black/58">{detail.intro}</p></Reveal></header>
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12"><div className="aspect-[16/9] min-h-[460px] overflow-hidden"><img src={story.image} alt={story.title} className="image-cover" /></div></div>
      <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 lg:py-28">{detail.sections.map((section, index) => <Reveal key={section.title} className="grid gap-5 border-t border-black/15 py-10 sm:grid-cols-[100px_1fr] sm:py-14"><span className="text-xs text-black/35">0{index + 1}</span><div><h2 className="text-4xl font-light tracking-[-.04em] sm:text-5xl">{section.title}</h2><p className="mt-5 text-base leading-8 text-black/60 sm:text-lg">{section.copy}</p></div></Reveal>)}<div className="mt-10 flex flex-col gap-4 border-t border-black/15 pt-8 sm:flex-row sm:items-center sm:justify-between"><Link href="/inspiration" className="inline-flex items-center gap-2 text-sm underline underline-offset-8"><ArrowLeft size={16} /> Back to journal</Link><Link href="/design-service" className="button-dark">Discuss your room <ArrowRight size={17} /></Link></div></div>
    </article>
  </SiteShell>;
}
