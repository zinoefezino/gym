import { HugeiconsIcon } from "@hugeicons/react";
import Reveal from "@/components/Reveal";
import {
  Dumbbell01Icon,
  Clock01Icon,
  GiftIcon,
  Location01Icon,
} from "@hugeicons/core-free-icons";

// Believable, site tied facts instead of invented member counts. The
// class count matches the weekly timetable (20 sessions a week), and
// the hours, free first session and location match the rest of the
// site. This is a sample site, so the strip is labelled as such below.
const stats = [
  { icon: Dumbbell01Icon, value: "20", label: "Classes a week" },
  { icon: Clock01Icon, value: "5am to 11pm", label: "Open Monday to Friday" },
  { icon: GiftIcon, value: "Free", label: "First session for new members" },
  { icon: Location01Icon, value: "Effurun, Warri", label: "On Refinery Road" },
];

export default function TrustStrip() {
  return (
    <section className="border-y border-gray/15 bg-offwhite">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <HugeiconsIcon
                icon={stat.icon}
                size={28}
                strokeWidth={1.75}
                className="text-red"
              />
              <div className="mt-3 font-display text-3xl uppercase leading-[1.05] tracking-[0.02em] text-charcoal">
                {stat.value}
              </div>
                <div className="mt-1 text-sm text-gray">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-gray sm:text-left">
          Sample details for this preview. Your gym&apos;s real classes,
          hours and offers go here.
        </p>
      </div>
    </section>
  );
}
