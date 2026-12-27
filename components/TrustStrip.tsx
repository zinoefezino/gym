import Reveal from "@/components/Reveal";

// Bold charcoal band right after the hero, so the second section reads
// nothing like a plain stats strip. The four facts are tied to the
// site: the class count matches the weekly timetable (20 sessions a
// week), and the hours, free first session and location match the
// rest of the site. Sample labelled below.
const stats = [
  { value: "20", unit: "classes", label: "Every week, morning and evening" },
  { value: "5am", unit: "to 11pm", label: "Open Monday to Friday" },
  { value: "Free", unit: "first session", label: "For every new member" },
  { value: "Effurun", unit: "Warri", label: "On Refinery Road" },
];

export default function TrustStrip() {
  return (
    <section className="border-y-4 border-red bg-charcoal text-offwhite">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-0">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <div
                className={`h-full ${
                  index > 0
                    ? "lg:border-l lg:border-offwhite/15 lg:pl-8"
                    : ""
                } ${index % 2 === 1 ? "border-l border-offwhite/15 pl-6 lg:pl-8" : ""}`}
              >
                <div className="font-display text-5xl uppercase leading-none tracking-[0.02em] text-offwhite sm:text-6xl">
                  {stat.value}
                  <span className="ml-2 align-baseline text-xl text-red sm:text-2xl">
                    {stat.unit}
                  </span>
                </div>
                <div className="mt-3 max-w-[12rem] text-sm leading-relaxed text-offwhite/60">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-12 text-xs text-offwhite/40">
          Sample details for this preview. Your gym&apos;s real classes,
          hours and offers go here.
        </p>
      </div>
    </section>
  );
}
