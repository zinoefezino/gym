import {
  Clock01Icon,
  Dumbbell01Icon,
  GiftIcon,
  Location01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Reveal from "@/components/Reveal";

// Four key facts as cards right after the hero. Stacked one per row
// on mobile so each fact is easy to read, four across on desktop.
const stats = [
  {
    icon: Dumbbell01Icon,
    value: "20 classes a week",
    label: "Morning and evening sessions",
  },
  {
    icon: Clock01Icon,
    value: "5am to 11pm",
    label: "Monday to Friday",
  },
  {
    icon: GiftIcon,
    value: "Free first session",
    label: "For every new member",
  },
  {
    icon: Location01Icon,
    value: "Effurun, Warri",
    label: "On Refinery Road",
  },
];

export default function TrustStrip() {
  return (
    <section className="border-b border-charcoal/10 bg-offwhite text-charcoal">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <div className="flex h-full items-center gap-4 rounded-3xl bg-charcoal p-6 text-offwhite lg:flex-col lg:items-start lg:p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red text-offwhite">
                  <HugeiconsIcon icon={stat.icon} size={24} strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <div className="break-words font-display text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm leading-relaxed text-offwhite/60">
                    {stat.label}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-charcoal/45">
          Classes, hours and offers are kept up to date by the front desk,
          so what you see here is what to expect.
        </p>
      </div>
    </section>
  );
}
