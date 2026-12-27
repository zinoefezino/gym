// components/Footer.tsx
import Image from "next/image";
import Link from "next/link";
import { SITE, WHATSAPP_URL } from "@/lib/site";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  InstagramIcon,
  NewTwitterIcon,
  TiktokIcon,
  WhatsappIcon,
  Call02Icon,
  Location01Icon,
} from "@hugeicons/core-free-icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/classes", label: "Classes" },
  { href: "/trainers", label: "Trainers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  { href: "#", icon: InstagramIcon, label: "Instagram" },
  { href: "#", icon: NewTwitterIcon, label: "X" },
  { href: "#", icon: TiktokIcon, label: "TikTok" },
];

// Plain footer for the links, contact details and copyright line,
// then one last strip at the very bottom: the business name set huge
// over a photo of the gym floor. The photo and its readable overlay
// cover that bottom strip only, never the whole footer.
export default function Footer() {
  return (
    <footer className="bg-charcoal text-offwhite">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-10 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="font-display text-2xl font-extrabold leading-none tracking-tight text-offwhite sm:text-[1.7rem]"
            >
              Gym Fitness<span className="text-red">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-offwhite/70">
              Gym Fitness in Effurun, Warri, real coaching, honest
              programming, and a floor that pushes you further every session.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-offwhite/30 bg-transparent text-offwhite/80 transition-colors hover:border-red hover:text-offwhite"
                >
                  <HugeiconsIcon
                    icon={social.icon}
                    size={18}
                    strokeWidth={1.75}
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-offwhite">Navigate</h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-offwhite/75 transition-colors hover:text-offwhite"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-offwhite">Hours</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-offwhite/75">
              <li>{SITE.hoursWeekday}</li>
              <li>{SITE.hoursWeekend}</li>
              <li>Free secure parking · Generator backup</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-offwhite">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-offwhite/75">
              <li className="flex items-start gap-2 leading-relaxed">
                <HugeiconsIcon
                  icon={Location01Icon}
                  size={18}
                  strokeWidth={1.75}
                  className="mt-0.5 shrink-0 text-red"
                />
                {SITE.address}
              </li>
              <li className="flex items-center gap-2">
                <HugeiconsIcon
                  icon={Call02Icon}
                  size={18}
                  strokeWidth={1.75}
                  className="shrink-0 text-red"
                />
                <a
                  href={SITE.phoneHref}
                  className="transition-colors hover:text-offwhite"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with us on WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-offwhite/30 bg-transparent transition-colors hover:border-red"
                >
                  <HugeiconsIcon
                    icon={WhatsappIcon}
                    size={19}
                    strokeWidth={1.75}
                    className="shrink-0 text-red"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-offwhite/20 pt-7 text-sm text-offwhite/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Gym Fitness, Effurun, Warri. All
            rights reserved.
          </p>
          <p>
            Website by{" "}
            <a
              href="https://www.zeewebstudio.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-offwhite/80 underline decoration-offwhite/40 underline-offset-4 transition-colors hover:text-offwhite"
            >
              Zee Web Studio
            </a>
          </p>
        </div>

      </div>

      {/* Bottom strip only: photo background under the huge name,
          below the copyright line. Sized with vw so the name spans
          the container at every width without overflowing it, 360px
          phones included. Extra bottom padding on mobile keeps the
          floating WhatsApp button off the name. */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/img2.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[center_28%]"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-charcoal/65"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-charcoal/85 via-charcoal/30 to-charcoal/85"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-10 lg:px-10 lg:pb-12 lg:pt-14">
          <div
            aria-hidden="true"
            className="select-none whitespace-nowrap text-center font-display text-[clamp(2.6rem,10.8vw,10rem)] font-extrabold leading-[0.95] tracking-tight text-offwhite"
          >
            Gym Fitness<span className="text-red">.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
