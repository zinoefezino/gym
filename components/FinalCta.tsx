// components/FinalCta.tsx
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";

// Final call to action over a full-bleed photo of a coach on the
// gym floor. This photo appears nowhere else on the site, so the
// closing section never repeats the hero or a class or trainer shot.
// The layout is deliberately asymmetric: the heading holds the left
// side, the supporting copy and buttons sit low on the right, unlike
// the centred hero. Only the photo animates (clip reveal); the words
// and buttons stay still.
export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-offwhite">
      <Reveal variant="image">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image
            src="/img5.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[45%_center]"
          />
        </div>
      </Reveal>
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-charcoal/95 via-charcoal/65 to-charcoal/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-charcoal/70 via-transparent to-charcoal/25"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16 lg:px-10 lg:py-36">
        <h2 className="max-w-xl text-4xl leading-[1.05] tracking-tight sm:text-6xl">
          Stop planning. Start training.
        </h2>
        <div className="lg:pb-2">
          <p className="max-w-md text-lg leading-relaxed text-offwhite/85">
            Your first session is free at Gym Fitness, Effurun, Warri. Come
            see the floor and meet a coach, day passes are ₦3,000 after that.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="btn-punch inline-flex h-12 items-center gap-2 rounded-xl border-2 border-offwhite bg-offwhite px-7 text-sm font-semibold text-charcoal transition-colors hover:border-offwhite/85 hover:bg-offwhite/85"
            >
              Book your free first session
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={18}
                strokeWidth={2}
                className="shrink-0 text-red"
              />
            </Link>
            <Link
              href="/pricing"
              className="btn-punch inline-flex h-12 items-center gap-2 rounded-xl border-2 border-offwhite bg-transparent px-7 text-sm font-semibold text-offwhite transition-colors hover:border-red"
            >
              See membership plans
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={18}
                strokeWidth={2}
                className="shrink-0 text-red"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
