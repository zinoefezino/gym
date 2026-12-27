import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-end overflow-hidden">
      <Image
        src="/hero3.avif"
        alt="Training floor with weight racks and open training space"
        fill
        priority
        className="hero-image object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/70 to-charcoal/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl leading-[1.05] tracking-tight text-offwhite sm:text-6xl lg:text-7xl">
            Show up. Get stronger. Repeat.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-offwhite/70">
            Gym Fitness in Effurun, Warri, real coaching, 20 classes a week,
            and your first session free. Membership from ₦25,000 a month.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="btn-punch inline-flex h-12 items-center rounded-xl border-2 border-red bg-red px-7 text-sm font-semibold text-offwhite transition-colors hover:border-red-dim hover:bg-red-dim"
            >
              Book your free first session
            </Link>
            <Link
              href="/classes"
              className="btn-punch inline-flex h-12 items-center gap-2 rounded-xl border-2 border-offwhite bg-transparent px-7 text-sm font-semibold text-offwhite transition-colors hover:border-red"
            >
              See the classes
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} strokeWidth={2} className="shrink-0 text-red" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
