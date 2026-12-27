import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { classes } from "@/lib/site";
import Reveal from "@/components/Reveal";



export default function ClassesPage() {
  return (
    <main className="bg-charcoal text-offwhite">
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:px-10 lg:py-28">
        <div>
          <h1 className="max-w-2xl text-5xl leading-[1.05] tracking-tight sm:text-7xl">
            Class timetable, mornings and after work
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-offwhite/65">
            Five class types and 20 sessions a week at Gym Fitness, Effurun,
            Warri, before work, after work, and on weekends. Your first
            session is free.
          </p>
          <Link
            href="/contact"
            className="btn-punch mt-9 inline-flex h-12 items-center rounded-xl border-2 border-red bg-red px-7 text-sm font-semibold transition-colors hover:border-red-dim hover:bg-red-dim"
          >
            Book your free first session
          </Link>
        </div>
        <Reveal variant="image">
          <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/hero5.jpg"
            alt="Athletes training together on the gym floor"
            fill
            priority
            className="object-cover"
          />
            <div className="absolute inset-0 bg-linear-to-t from-charcoal/60 to-transparent" />
          </div>
        </Reveal>
      </section>

      <section className="bg-offwhite px-6 py-20 text-charcoal lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl text-4xl leading-[1.08] tracking-tight sm:text-5xl">
              Five class types, 20 sessions every week
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-charcoal/60">
              Small groups, serious coaching, and room to train at your own
              pace. Classes are included in quarterly and annual plans.
            </p>
          </div>
          <div className="mt-14 grid gap-px bg-charcoal/15 md:grid-cols-2 lg:grid-cols-3">
            {classes.map((item, index) => (
              <Reveal key={item.name} delay={index * 80}>
                <article className="card-lift group h-full bg-offwhite">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 sm:p-9">
                  <h3 className="font-display text-[1.7rem] font-extrabold leading-[1.05] tracking-tight">{item.name}</h3>
                  <p className="mt-3 text-sm font-semibold text-red">
                    {item.time}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-charcoal/65">
                    {item.detail}
                  </p>
                  <Link
                    href="/contact"
                    className="btn-punch mt-7 inline-flex h-11 items-center gap-2 rounded-xl border-2 border-charcoal bg-transparent px-5 text-sm font-bold text-charcoal transition-colors hover:border-red"
                  >
                      Reserve a spot
                      <HugeiconsIcon icon={ArrowRight02Icon} size={17} strokeWidth={2} className="shrink-0 text-red" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal delay={classes.length * 80}>
              <article className="card-lift flex h-full flex-col justify-center bg-red p-7 text-offwhite sm:p-9">
              <h3 className="font-display text-[1.7rem] font-extrabold leading-[1.05] tracking-tight">Not sure where to start?</h3>
              <p className="mt-3 leading-relaxed text-offwhite/85">
                Your first session is free. Tell us your goal and a coach will
                put you in the right class.
              </p>
              <Link
                href="/contact"
                className="btn-punch mt-7 inline-flex h-11 w-fit items-center gap-2 rounded-xl border-2 border-offwhite bg-offwhite px-5 text-sm font-bold text-charcoal transition-colors hover:border-offwhite/85 hover:bg-offwhite/85"
              >
                  Book your free first session
                  <HugeiconsIcon icon={ArrowRight02Icon} size={17} strokeWidth={2} className="shrink-0 text-red" />
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
