import { HugeiconsIcon } from "@hugeicons/react";
import {
  Clock01Icon,
  Location01Icon,
  Car01Icon,
  FlashIcon,
} from "@hugeicons/core-free-icons";
import { SITE } from "@/lib/site";
import Reveal from "@/components/Reveal";

const items = [
  {
    icon: Location01Icon,
    title: "Find us",
    lines: [SITE.address],
  },
  {
    icon: Clock01Icon,
    title: "Opening hours",
    lines: [SITE.hoursWeekday, SITE.hoursWeekend],
  },
  {
    icon: Car01Icon,
    title: "Parking",
    lines: ["Free, secure parking inside the compound."],
  },
  {
    icon: FlashIcon,
    title: "Power backup",
    lines: ["Generator and inverter backup, so training never stops halfway through a session."],
  },
];

export default function VisitInfo() {
  return (
    <section className="border-t border-gray/15 bg-charcoal px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl leading-[1.08] tracking-[0.015em] text-offwhite sm:text-4xl">
          Visiting Gym Fitness in Effurun, Warri
        </h2>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <div>
              <HugeiconsIcon
                icon={item.icon}
                size={26}
                strokeWidth={1.75}
                className="text-red"
              />
              <h3 className="mt-4 font-bold text-offwhite">{item.title}</h3>
              {item.lines.map((line) => (
                <p key={line} className="mt-1 text-sm leading-relaxed text-offwhite/65">
                  {line}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
