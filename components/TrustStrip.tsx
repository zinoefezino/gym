import { HugeiconsIcon } from "@hugeicons/react";
import {
  Clock01Icon,
  Dumbbell01Icon,
  GiftIcon,
  Location01Icon,
} from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";

// Clean, simple strip right after the hero. The four facts are tied
// to the site: the class count matches the weekly timetable (20
// sessions a week), and the hours, free first session and location
// match the rest of the site. Sample labelled below.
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
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-charcoal/10">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <div className="min-w-0 lg:px-8 lg:first:pl-0">
                <HugeiconsIcon
                  icon={stat.icon}
                  size={22}
                  strokeWidth={1.75}
                  className="text-red"
                />
                <div className="mt-3 break-words font-display text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm leading-relaxed text-charcoal/60">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-xs text-charcoal/45">
          Sample details for this preview. Your gym&apos;s real classes,
          hours and offers go here.
        </p>
      </div>
    </section>
  );
}
