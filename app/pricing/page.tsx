import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { plans, pricingNotes, WHATSAPP_URL } from "@/lib/site";
import Reveal from "@/components/Reveal";



export default function PricingPage() {
  return (
    <main className="bg-offwhite text-charcoal">
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:px-10 lg:py-28">
        <h1 className="max-w-3xl text-5xl leading-[1.05] tracking-tight sm:text-7xl">
          Membership plans and prices
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-charcoal/65 lg:justify-self-end">
          Gym Fitness, Effurun, Warri. Your first session is free, then pick
          a day pass or a membership that fits your week. All prices in naira.
        </p>
      </section>

      <section className="bg-charcoal px-6 py-20 text-offwhite lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mt-4 grid gap-x-px gap-y-8 sm:grid-cols-2 sm:gap-y-px sm:bg-offwhite/20 xl:grid-cols-4">
            {plans.map((plan, index) => (
              <Reveal key={plan.name} delay={index * 80}>
                <article
                  className={`card-lift relative flex h-full flex-col border border-offwhite/25 p-8 sm:border-0 sm:p-10 ${
                  plan.featured ? "z-10 bg-red" : "bg-charcoal"
                }`}
              >
                {plan.featured ? (
                  <span className="absolute -top-3 left-1/2 z-10 inline-flex h-6 -translate-x-1/2 items-center whitespace-nowrap bg-offwhite px-3 text-xs font-semibold uppercase tracking-wide text-charcoal">
                    Most chosen
                  </span>
                ) : null}
                <h2 className="text-[1.7rem] leading-[1.05]">{plan.name}</h2>
                <p
                  className={`mt-4 min-h-14 leading-relaxed ${plan.featured ? "text-offwhite/80" : "text-offwhite/60"}`}
                >
                  {plan.description}
                </p>
                <div className="mt-8 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="break-words text-4xl font-bold">{plan.price}</span>
                  <span
                    className={plan.featured ? "text-offwhite/80" : "text-gray"}
                  >
                    {plan.period}
                  </span>
                </div>
                <ul className="mt-10 flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        size={18}
                        strokeWidth={2}
                        className="mt-0.5 shrink-0 text-red"
                      />
                      <span
                        className={
                          plan.featured
                            ? "text-offwhite/90"
                            : "text-offwhite/70"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-punch mt-10 flex h-12 items-center justify-center gap-2 rounded-xl border-2 text-sm font-semibold transition-colors ${
                    plan.featured
                      ? "border-charcoal bg-charcoal text-offwhite hover:border-charcoal/80 hover:bg-charcoal/80"
                      : "border-offwhite bg-offwhite text-charcoal hover:border-offwhite/85 hover:bg-offwhite/85"
                  }`}
                >
                    {plan.action}
                    <HugeiconsIcon icon={WhatsappIcon} size={18} strokeWidth={1.75} className="shrink-0 text-red" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
          <ul className="mt-8 space-y-2 text-sm leading-relaxed text-offwhite/55">
            {pricingNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
