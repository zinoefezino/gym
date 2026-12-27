import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import TrialForm from "@/components/TrialForm";
import { SITE, WHATSAPP_URL } from "@/lib/site";

export default function ContactPage() {
  return (
    <main className="bg-charcoal text-offwhite">
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h1 className="max-w-xl text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
              Visit Gym Fitness in Effurun, Warri
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-offwhite/65">
              Your first session is free. Tell us what you are working toward
              and we will show you the floor, introduce you to a coach, and
              help you choose a good first step.
            </p>
            <div className="mt-12 space-y-6 border-t border-offwhite/15 pt-8 text-sm text-offwhite/75">
              <div>
                <p className="font-semibold text-offwhite">Find us</p>
                <p className="mt-2">{SITE.address}</p>
              </div>
              <div>
                <p className="font-semibold text-offwhite">Call or WhatsApp</p>
                <p className="mt-2">
                  <a href={SITE.phoneHref} className="transition-colors hover:text-offwhite">
                    {SITE.phoneDisplay}
                  </a>{" "}
                  ·{" "}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-offwhite"
                  >
                    Chat on WhatsApp
                  </a>
                </p>
              </div>
              <div>
                <p className="font-semibold text-offwhite">Open every day</p>
                <p className="mt-2">
                  {SITE.hoursWeekday} · {SITE.hoursWeekend}
                </p>
                <p className="mt-2">
                  Free secure parking · Generator and inverter backup
                </p>
              </div>
            </div>
          </div>

          <TrialForm />
        </div>
      </section>
      <div className="border-t border-offwhite/15 px-6 py-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-sm text-offwhite/55">
          <span>Prefer to explore first?</span>
          <Link
            href="/classes"
            className="inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-red"
          >
            See the classes
            <HugeiconsIcon icon={ArrowRight02Icon} size={18} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </main>
  );
}
