"use client";

import { useSyncExternalStore } from "react";
import { classes, weekDays, weeklySessionCount } from "@/lib/site";
import Reveal from "@/components/Reveal";

// Group every class session by day, earliest first. Built from the same
// `sessions` data behind each class card, so the grid always adds up to
// the weekly session count the site claims.
function timeValue(time: string) {
  const match = time.match(/^(\d+):(\d+)(am|pm)$/);
  if (!match) return 0;
  const hour = Number(match[1]) % 12;
  return (match[3] === "pm" ? hour + 12 : hour) * 60 + Number(match[2]);
}

const schedule = weekDays.map((day) => ({
  ...day,
  sessions: classes
    .flatMap((item) =>
      item.sessions
        .filter(([sessionDay]) => sessionDay === day.key)
        .map(([, time]) => ({ name: item.name, time })),
    )
    .sort((a, b) => timeValue(a.time) - timeValue(b.time)),
}));

export default function WeeklyTimetable() {
  // Highlight today on the client only (server snapshot is null), so the
  // prerendered HTML never claims the wrong day.
  // getDay(): 0 = Sunday … 6 = Saturday; weekDays starts on Monday.
  const today = useSyncExternalStore(
    () => () => {},
    () => weekDays[(new Date().getDay() + 6) % 7].key,
    () => null,
  );

  return (
    <section className="border-t border-offwhite/10 bg-charcoal px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-md text-3xl leading-[1.08] tracking-tight text-offwhite sm:text-4xl">
            Your week at Gym Fitness
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-offwhite/65">
            {weeklySessionCount} sessions a week, early mornings before work,
            evenings after it, and weekends too.
          </p>
        </div>

        <div className="mt-12 grid gap-px bg-offwhite/15 sm:grid-cols-2 lg:grid-cols-7">
          {schedule.map((day, index) => {
            const isToday = day.key === today;
            return (
              <Reveal key={day.key} delay={index * 60}>
                <div
                  className={`h-full min-w-0 break-words p-5 ${isToday ? "bg-red text-offwhite" : "bg-charcoal text-offwhite"}`}
                >
                <h3 className="flex items-center justify-between text-sm font-bold uppercase tracking-wide">
                  {day.label}
                  {isToday && (
                    <span className="bg-offwhite px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-charcoal">
                      Today
                    </span>
                  )}
                </h3>
                <ul className="mt-5 space-y-4">
                  {day.sessions.map((session) => (
                    <li key={`${session.time}-${session.name}`}>
                      <p
                        className={`text-sm font-bold ${isToday ? "text-offwhite" : "text-red"}`}
                      >
                        {session.time}
                      </p>
                      <p
                        className={`mt-0.5 text-sm leading-snug ${isToday ? "text-offwhite/85" : "text-offwhite/70"}`}
                      >
                        {session.name}
                      </p>
                    </li>
                  ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-offwhite/55">
          New here? Your first session is free, pick a class above and book
          it below.
        </p>
      </div>
    </section>
  );
}
