import {
  ArrowRight,
  Compass,
  Home,
  Layers3,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { FrontendForm } from "@/components/forms/FrontendForm";
import { SiteShell } from "@/components/site/SiteShell";

const steps = [
  {
    icon: MessageSquare,
    title: "Talk",
    copy: "Share the room, the problem and the way you want the space to work.",
  },
  {
    icon: Compass,
    title: "Define",
    copy: "We establish a direction for layout, colour, material and overall atmosphere.",
  },
  {
    icon: Layers3,
    title: "Visualise",
    copy: "A resolved furniture plan brings scale, combinations and finish options together.",
  },
  {
    icon: Home,
    title: "Complete",
    copy: "The final selection is refined around practical details, delivery and installation.",
  },
];

export default function DesignServicePage() {
  return (
    <SiteShell>
      {/* HERO */}

      <section className="grid min-h-[82svh] bg-[#242723] text-white lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex items-end px-5 py-14 sm:px-10 lg:px-16 lg:py-20 xl:px-24">
          <Reveal>
            <p className="eyebrow text-white/55">
              Complimentary design service
            </p>

            <h1 className="mt-6 text-[clamp(3.7rem,7vw,7.8rem)] font-light leading-[0.86] tracking-[-0.055em]">
              A clearer way to shape your space.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
              From one difficult corner to a complete home direction, our
              concept service is designed to turn scattered ideas into a
              coherent room.
            </p>

            <a href="#book" className="button-light mt-9">
              Book a consultation
              <ArrowRight size={17} />
            </a>
          </Reveal>
        </div>

        <div className="min-h-[58svh] overflow-hidden">
          <img
            src="/images/work-lounge.jpg"
            alt="Interior design consultation space"
            className="image-cover"
          />
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <Reveal>
          <p className="eyebrow text-black/45">
            How it works
          </p>

          <h2 className="section-title mt-5 max-w-4xl">
            Personal direction, without the design theatre.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(
            ({ icon: Icon, title, copy }, index) => (
              <Reveal
                key={title}
                delay={index * 0.06}
                className="border-t border-black/15 pt-6"
              >
                <div className="flex items-center justify-between">
                  <Icon size={24} strokeWidth={1.3} />

                  <span className="text-xs text-black/35">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-10 text-3xl font-light">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-6 text-black/55">
                  {copy}
                </p>
              </Reveal>
            )
          )}
        </div>
      </section>

      {/* WHAT TO BRING */}

      <section className="grid bg-[#d7c9b5] lg:grid-cols-2">
        <div className="min-h-[650px] overflow-hidden">
          <img
            src="/images/office.jpg"
            alt="Material-led room planning"
            className="image-cover"
          />
        </div>

        <div className="flex items-center px-5 py-16 sm:px-10 lg:px-16 xl:px-24">
          <Reveal>
            <p className="eyebrow text-black/45">
              What to bring
            </p>

            <h2 className="mt-6 text-5xl font-light leading-[0.95] tracking-[-0.04em] sm:text-7xl">
              A floor plan helps. An open mind helps more.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-7 text-black/62 sm:text-lg">
              Measurements, reference images and photos of your current room
              are useful. You can also arrive with only the feeling you want
              to create; the process is built to define the rest.
            </p>

            <Link
              href="/rooms"
              className="mt-8 inline-flex items-center gap-2 text-sm underline underline-offset-8"
            >
              Browse room ideas

              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* PREMIUM CONSULTATION FORM */}

      <section
        id="book"
        className="relative overflow-hidden bg-[#1d1f1c] text-white"
      >
        {/* Background decoration */}

        <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#91806a]/10 blur-[130px]" />

        <div className="pointer-events-none absolute -right-52 bottom-0 h-[600px] w-[600px] rounded-full bg-white/[0.04] blur-[150px]" />

        <div className="relative mx-auto grid max-w-[1600px] lg:grid-cols-[0.78fr_1.22fr]">
          {/* LEFT EDITORIAL PANEL */}

          <div className="relative flex flex-col justify-between overflow-hidden px-5 py-20 sm:px-8 lg:min-h-[1050px] lg:px-12 lg:py-24 xl:px-20">
            <Reveal>
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 backdrop-blur-xl">
                <Sparkles
                  size={14}
                  strokeWidth={1.5}
                  className="text-[#cab89f]"
                />

                <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-white/65">
                  Private design consultation
                </span>
              </div>

              <p className="mt-14 text-[10px] font-medium uppercase tracking-[0.27em] text-white/40">
                Book a session
              </p>

              <h2 className="mt-6 max-w-2xl text-[clamp(3.5rem,6vw,6.8rem)] font-light leading-[0.88] tracking-[-0.055em]">
                Let&apos;s shape a room that feels like you.
              </h2>

              <p className="mt-8 max-w-lg text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
                Tell us about your space, your ideas and where the room feels
                unresolved. Our design team will use these details to prepare
                the conversation around you.
              </p>
            </Reveal>

            {/* IMAGE CARD */}

            <Reveal
              delay={0.1}
              className="relative mt-16 overflow-hidden lg:mt-20"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
                <img
                  src="/images/living-chocolate.jpg"
                  alt="Luxury interior consultation"
                  className="h-full w-full object-cover transition duration-[1400ms] hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-8">
                  <div>
                    <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-white/55">
                      Atelier Nord
                    </p>

                    <p className="mt-2 max-w-[280px] text-xl font-light leading-snug tracking-[-0.025em] text-white">
                      Thoughtful interiors begin with a better conversation.
                    </p>
                  </div>

                  <div className="hidden h-14 w-14 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur-xl sm:grid">
                    <ArrowRight
                      size={18}
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* TRUST DETAILS */}

            <Reveal
              delay={0.15}
              className="mt-12 border-t border-white/10 pt-8"
            >
              <div className="grid gap-7 sm:grid-cols-2">
                <div className="flex items-start gap-4">
                  <ShieldCheck
                    size={20}
                    strokeWidth={1.4}
                    className="mt-0.5 shrink-0 text-[#cab89f]"
                  />

                  <div>
                    <p className="text-sm font-medium">
                      Private and considered
                    </p>

                    <p className="mt-2 text-xs leading-5 text-white/45">
                      Your project details are used only to prepare and respond
                      to your consultation request.
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/35">
                    Typical response
                  </p>

                  <p className="mt-3 text-3xl font-light tracking-[-0.04em]">
                    1–2 days
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT FORM PANEL */}

          <div className="flex items-center bg-[#eeeae1] px-5 py-14 text-black sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
            <Reveal
              delay={0.08}
              className="w-full"
            >
              <div className="mb-10 flex flex-col gap-5 border-b border-black/10 pb-9 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-black/40">
                    Consultation request
                  </p>

                  <h3 className="mt-4 text-4xl font-light tracking-[-0.04em] sm:text-5xl">
                    Start your project.
                  </h3>
                </div>

                <p className="max-w-[240px] text-xs leading-5 text-black/45">
                  A few thoughtful details help us make the first conversation
                  more useful.
                </p>
              </div>

              <FrontendForm
                kind="design"
                submitLabel="Request consultation"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}