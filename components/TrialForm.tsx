"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/site";
import Reveal from "@/components/Reveal";

const inputClass =
  "mt-2 h-12 w-full border-b border-charcoal/25 bg-transparent px-0 outline-none transition-colors focus:border-red";

// The form hands off to WhatsApp with the visitor's details filled in,
// instead of sending into the void.
export default function TrialForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("Free first session");
  const [day, setDay] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const lines = [
      "Hi, I saw the gym sample website and I want one for my gym.",
      "",
      `Name: ${name}`,
      `WhatsApp number: ${phone}`,
      `I'm interested in: ${interest}`,
    ];
    if (day) lines.push(`Preferred day: ${day}`);
    if (message) lines.push(`Message: ${message}`);
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <Reveal variant="scale">
      <form
        onSubmit={handleSubmit}
        className="bg-offwhite p-7 text-charcoal sm:p-10"
      >
      <h2 className="text-4xl leading-[1.08]">Book your free first session</h2>
      <p className="mt-3 max-w-lg leading-relaxed text-charcoal/60">
        Fill this in and it opens WhatsApp with your details ready to send. A
        coach replies with a time that suits you.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Name
          <input
            className={inputClass}
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
          />
        </label>
        <label className="text-sm font-semibold">
          WhatsApp number
          <input
            className={inputClass}
            type="tel"
            name="phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0803 000 0000"
          />
        </label>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          What are you looking for?
          <select
            className={inputClass}
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
          >
            <option>Free first session</option>
            <option>Classes</option>
            <option>Membership plans</option>
            <option>Personal training</option>
            <option>Day pass</option>
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Preferred day
          <input
            className={inputClass}
            type="text"
            name="day"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            placeholder="e.g. Saturday morning"
          />
        </label>
      </div>
      <label className="mt-6 block text-sm font-semibold">
        Message
        <textarea
          className="mt-2 min-h-28 w-full resize-y border-b border-charcoal/25 bg-transparent px-0 py-3 outline-none transition-colors focus:border-red"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Your goal, any questions, anything we should know"
        />
      </label>
      <button
        type="submit"
        className="btn-punch mt-8 h-12 rounded-xl border-2 border-red bg-red px-7 text-sm font-semibold text-offwhite transition-colors hover:border-red-dim hover:bg-red-dim"
      >
        Send via WhatsApp
      </button>
      </form>
    </Reveal>
  );
}
