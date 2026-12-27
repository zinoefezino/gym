import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { plans, pricingNotes, WHATSAPP_URL } from "@/lib/site";
import Reveal from "@/components/Reveal";



export default function PricingTeaser() {
  return (
    <section className="bg-offwhite px-6 py-24 text-charcoal lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <h2 className="mt-4 max-w-md text-3xl leading-[1.08] tracking-tight sm:text-5xl">
              Membership plans and prices in naira
            </h2>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6 lg:pb-1">
            <p className="max-w-md text-base leading-relaxed text-charcoal/65 lg:ml-auto lg:text-right">
              Your first session is free. After that, pick the plan that fits
              your week, no hidden charges, pay by transfer or POS.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-x-px gap-y-8 sm:grid-cols-2 sm:gap-y-px sm:bg-charcoal/15 xl:grid-cols-4">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 80}>
              <div
                className={`card-lift relative flex h-full flex-col border border-charcoal/20 p-7 sm:border-0 sm:p-9 ${
                plan.featured
                  ? "z-10 bg-red text-offwhite"
                  : "bg-offwhite text-charcoal"
              }`}
            >
              {plan.featured ? (
                <span className="absolute -top-3 left-1/2 z-10 inline-flex h-6 -translate-x-1/2 items-center whitespace-nowrap bg-charcoal px-3 text-xs font-semibold uppercase tracking-wide text-offwhite">
                  Most chosen
                </span>
              ) : null}
              <h3 className="font-display text-[1.7rem] font-extrabold leading-[1.05] tracking-tight">{plan.name}</h3>
              <p
                className={`mt-3 min-h-12 text-sm leading-relaxed ${
                  plan.featured ? "text-offwhite/80" : "text-charcoal/60"
                }`}
              >
                {plan.description}
              </p>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="break-words text-4xl font-bold">{plan.price}</span>
                <span
                  className={plan.featured ? "text-offwhite/80" : "text-gray"}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      size={18}
                      strokeWidth={2}
                      className={`mt-0.5 shrink-0 ${plan.featured ? "text-offwhite" : "text-red"}`}
                    />
                    <span
                      className={
                        plan.featured ? "text-offwhite/90" : "text-charcoal/70"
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
                className={`btn-punch mt-8 flex h-12 items-center justify-center gap-2 rounded-xl border-2 text-sm font-semibold transition-colors ${
                  plan.featured
                    ? "border-charcoal bg-charcoal text-offwhite hover:border-charcoal/80 hover:bg-charcoal/80"
                    : "border-charcoal bg-transparent text-charcoal hover:border-red"
                }`}
              >
                  {plan.action}
                  <HugeiconsIcon icon={WhatsappIcon} size={18} strokeWidth={1.75} className="shrink-0 text-red" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <ul className="mt-8 space-y-2 text-sm text-charcoal/60">
          {pricingNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
