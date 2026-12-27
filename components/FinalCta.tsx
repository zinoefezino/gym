// components/FinalCta.tsx
import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function FinalCta() {
  return (
    <section className="bg-red px-6 py-9 text-center shadow-[inset_0_18px_35px_-25px_var(--color-charcoal)] sm:px-16">
      <Reveal variant="scale">
        <div className="mx-auto flex max-w-7xl flex-col items-center">
        <h2 className="text-3xl leading-[1.08] tracking-tight text-offwhite sm:text-5xl">
          Stop planning. Start training.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-offwhite/85">
          Your first session is free at Gym Fitness, Effurun, Warri. Come see
          the floor and meet a coach, day passes are ₦3,000 after that.
        </p>
        <Link
          href="/contact"
          className="btn-punch mt-9 inline-flex h-12 items-center rounded-xl border-2 border-charcoal bg-offwhite px-8 text-sm font-semibold text-charcoal transition-colors hover:bg-offwhite/85"
        >
            Book your free first session
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
