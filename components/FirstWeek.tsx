import Reveal from "@/components/Reveal";

const steps = [
  {
    title: "Day one is free",
    text: "Come in, meet a coach, and train a full session on us. No payment and no pressure to join on the spot.",
  },
  {
    title: "We set your starting point",
    text: "A coach checks your experience, your goal, and any old injury, then picks the right classes for your first week.",
  },
  {
    title: "Train with a plan",
    text: "Morning or evening, you follow the timetable with coaches watching your form at every session.",
  },
  {
    title: "Decide with proof",
    text: "After your first week you will know if Gym Fitness fits. Pick a plan only when you are sure.",
  },
];

export default function FirstWeek() {
  return (
    <section className="border-t border-gray/15 bg-charcoal px-6 py-16 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl leading-[1.08] tracking-[0.015em] text-offwhite sm:text-4xl">
          Your first week at Gym Fitness
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-offwhite/65">
          New to the gym or returning after a break. Here is exactly how your
          first week goes.
        </p>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 80}>
              <div>
              <p className="text-sm font-bold text-red">
                Step {index + 1}
              </p>
              <h3 className="mt-2 font-bold text-offwhite">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-offwhite/65">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
