import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { classes } from "@/lib/site";
import Reveal from "@/components/Reveal";

const previewClasses = classes.slice(0, 3);

export default function ClassPreviews() {
  return (
    <section className="bg-charcoal px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-md text-3xl leading-[1.08] tracking-[0.015em] text-offwhite sm:text-4xl">
            Classes in Effurun, Warri, mornings and after work
          </h2>
          <Link
            href="/classes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-offwhite/80 transition-colors hover:text-offwhite"
          >
            See all 20 weekly sessions
            <HugeiconsIcon icon={ArrowRight02Icon} size={18} strokeWidth={2} />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {previewClasses.map((item, index) => (
            <Reveal key={item.name} variant="image" delay={index * 90}>
              <Link
                href="/classes"
                className="card-lift group relative flex aspect-3/4 flex-col justify-end overflow-hidden"
              >
              <Image
                src={item.image}
                alt={item.name}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/40 to-transparent" />
              <div className="relative z-10 p-6">
                <h3 className="font-display text-2xl uppercase leading-[1.05] tracking-[0.02em] text-offwhite">{item.name}</h3>
                <p className="mt-1 text-sm font-semibold text-red">{item.time}</p>
                  <p className="mt-2 text-sm text-offwhite/70">{item.detail}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
