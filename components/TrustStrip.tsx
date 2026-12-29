import {
  Clock01Icon,
  Dumbbell01Icon,
  GiftIcon,
  Location01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Reveal from "@/components/Reveal";

// Second section: four key facts as a staggered premium card row.
// Stacked one per row on mobile, alternating heights on desktop so
// it does not read like every other card grid on the site.
const stats = [
  {
    icon: Dumbbell01Icon,
    value: "20 classes a week",
    label: "Morning and evening sessions",
    card: "bg-red text-offwhite",
    iconWrap: "bg-offwhite text-red",
    labelTone: "text-offwhite/75",
    offset: "",
  },
  {
    icon: Clock01Icon,
    value: "5am to 11pm",
    label: "Monday to Friday",
    card: "bg-charcoal text-offwhite",
    iconWrap: "bg-offwhite/10 text-offwhite",
    labelTone: "text-offwhite/60",
    offset: "lg:mt-10",
  },
  {
    icon: GiftIcon,
    value: "Free first session",
    label: "For every new member",
    card: "border-2 border-charcoal bg-white text-charcoal",
    iconWrap: "bg-charcoal text-offwhite",
    labelTone: "text-charcoal/60",
    offset: "",
  },
  {
    icon: Location01Icon,
    value: "Effurun, Warri",
    label: "On Refinery Road",
    card: "bg-charcoal text-offwhite",
    iconWrap: "bg-red text-offwhite",
    labelTone: "text-offwhite/60",
    offset: "lg:mt-10",
  },
];

export default function TrustStrip() {
  return (
    <section className="border-b border-charcoal/10 bg-offwhite text-charcoal">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <div
                className={`card-lift relative flex h-full min-h-44 flex-col justify-between overflow-hidden rounded-[2rem] p-7 ${stat.card} ${stat.offset}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${stat.iconWrap}`}
                  >
                    <HugeiconsIcon
                      icon={stat.icon}
                      size={24}
                      strokeWidth={1.75}
                    />
                  </span>
                  <span className="font-display text-lg opacity-35">
                    0{index + 1}
                  </span>
                </div>
                <div className="mt-10 min-w-0">
                  <div className="break-words font-display text-3xl leading-[1.02]">
                    {stat.value}
                  </div>
                  <div
                    className={`mt-2 text-sm leading-relaxed ${stat.labelTone}`}
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center lg:mt-20 text-xs text-charcoal/45">
          Classes, hours and offers are kept up to date by the front desk,
          so what you see here is what to expect.
        </p>
      </div>
    </section>
  );
}
