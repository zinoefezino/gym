"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { QuoteUpIcon, StarIcon } from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";

const testimonials = [
  {
    name: "Oghenekaro M.",
    role: "Effurun · Member since 2024",
    quote:
      "I have tried three other gyms around Warri and none of them had coaches who actually watched my form. Gym Fitness is different, down 9kg in five months.",
  },
  {
    name: "Blessing A.",
    role: "Uvwie · Member since 2023",
    quote:
      "The 5:30pm aerobics class fits my work schedule, and the generator means class never stops halfway. I have made more progress in four months than in two years alone.",
  },
  {
    name: "Chinedu O.",
    role: "Warri · Member since 2025",
    quote:
      "I started with the free session, then the monthly plan. The floor is never overcrowded, the coaches remember your name, and parking inside the compound is easy.",
  },
];

export default function Reviews() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  return (
    <section className="bg-offwhite">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="mt-3 text-3xl tracking-tight text-charcoal sm:text-4xl">
            What members in Warri are saying
          </h2>
        </div>

        <div className="mt-14">
          <Reveal variant="scale">
            <div className="bg-charcoal p-8 ring-1 ring-gray/20 sm:p-10 lg:p-14">
            <div className="flex items-start justify-between gap-6">
              <HugeiconsIcon
                icon={QuoteUpIcon}
                size={40}
                className="shrink-0 text-red"
              />
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <HugeiconsIcon
                    key={i}
                    icon={StarIcon}
                    size={18}
                    className="text-red"
                  />
                ))}
              </div>
            </div>

            <p className="mt-8 max-w-3xl text-xl font-medium leading-snug text-offwhite sm:text-2xl lg:text-[1.7rem]">
              &ldquo;{current.quote}&rdquo;
            </p>

            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-red text-sm font-semibold text-offwhite">
                  {current.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className="font-semibold text-offwhite">
                    {current.name}
                  </div>
                  <div className="text-sm text-gray">{current.role}</div>
                </div>
              </div>

              <div className="flex gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    onClick={() => setActive(i)}
                    aria-label={`Show testimonial from ${t.name}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === active
                        ? "w-9 bg-red"
                        : "w-2.5 bg-offwhite/15 hover:bg-offwhite/25"
                    }`}
                  />
                ))}
                </div>
              </div>
            </div>
          </Reveal>
          <p className="mt-6 text-sm text-charcoal/50">
            Sample reviews, replaced with your own members&apos; words when
            your site is built.
          </p>
        </div>
      </div>
    </section>
  );
}
