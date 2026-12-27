"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/site";
import Reveal from "@/components/Reveal";

const inputClass =
  "mt-2 h-12 w-full border-b border-charcoal/25 bg-transparent px-0 outline-none transition-colors focus:border-red";

// Homepage shortcut to the free first session: three fields, then WhatsApp
// opens with the message ready to send. Same hand-off as the contact form,
// without the extra questions.
export default function FreeSession() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const message = [
      "Hi Gym Fitness, I'd like to book my free first session.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `My goal: ${goal}`,
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="bg-charcoal px-6 py-24 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <h2 className="max-w-md text-3xl leading-[1.08] tracking-tight text-offwhite sm:text-5xl">
            Your first session is free
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-offwhite/65">
            No payment, no commitment. Tell us your goal and a coach will put
            you in the right class, morning or evening, whichever suits your
            day.
          </p>
        </div>

        <Reveal variant="scale">
          <form
            onSubmit={handleSubmit}
            className="bg-offwhite p-7 text-charcoal sm:p-10"
          >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Name
              <input
                className={inputClass}
                type="text"
                name="name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
              />
            </label>
            <label className="text-sm font-semibold">
              Phone number
              <input
                className={inputClass}
                type="tel"
                name="phone"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0803 000 0000"
              />
            </label>
          </div>
          <label className="mt-6 block text-sm font-semibold">
            Your goal
            <input
              className={inputClass}
              type="text"
              name="goal"
              required
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. Lose weight, build strength, get fit again"
            />
          </label>
          <button
            type="submit"
            className="btn-punch mt-8 h-12 w-full rounded-xl border-2 border-red bg-red px-7 text-sm font-semibold text-offwhite transition-colors hover:border-red-dim hover:bg-red-dim sm:w-auto"
          >
            Book my free session
          </button>
          <p className="mt-4 text-sm text-charcoal/55">
            Opens WhatsApp with your details filled in, just press send.
          </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
