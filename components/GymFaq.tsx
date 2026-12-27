import Reveal from "@/components/Reveal";

const faqs = [
  {
    question: "What happens when there is no light?",
    answer:
      "Training continues. We run generator and inverter backup, so classes and the gym floor stay on when NEPA goes.",
  },
  {
    question: "Can I freeze my membership?",
    answer:
      "Yes. Quarterly and annual members can freeze for up to one month a year for travel, work, or illness. Tell the front desk before you pause.",
  },
  {
    question: "How much is personal training?",
    answer:
      "Personal training is ₦10,000 per session, or ₦80,000 for 10 sessions. Your coach builds your programme and trains beside you at every session.",
  },
  {
    question: "What should I bring for my first session?",
    answer:
      "Trainers, comfortable clothes, a small towel, and a water bottle. Lockers are available, and gloves are provided for boxing classes.",
  },
  {
    question: "How do I pay?",
    answer:
      "Pay by bank transfer or POS at the front desk. There is a one time registration fee of ₦10,000 for new members, waived on the annual plan.",
  },
  {
    question: "I have never trained before. Is that a problem?",
    answer:
      "Not at all. Your first session is free, and a coach will start you at the right level and watch your form while you learn.",
  },
];

export default function GymFaq() {
  return (
    <section className="bg-offwhite px-6 py-16 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl leading-[1.08] tracking-[0.015em] text-charcoal sm:text-4xl">
          Questions people ask before joining
        </h2>
        <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-2">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={(index % 2) * 80}>
              <div className="border-t border-charcoal/10 pt-6">
              <h3 className="font-bold text-charcoal">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                  {faq.answer}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-sm text-charcoal/50">
          Sample questions and answers, replaced with your own when this
          website is customised for your gym.
        </p>
      </div>
    </section>
  );
}
