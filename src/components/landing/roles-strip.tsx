"use client";

import { Briefcase } from "lucide-react";

const ROLES = [
  "Data Analyst",
  "Software Engineer",
  "UI Designer",
  "Product Manager",
  "Marketing Manager",
  "Financial Analyst",
  "DevOps Engineer",
  "UX Researcher",
  "Business Analyst",
  "Frontend Developer",
  "Backend Developer",
  "Project Manager",
];

export function RolesStrip() {
  // duplicate the list so the marquee loops seamlessly
  const loop = [...ROLES, ...ROLES];

  return (
    <section
      aria-label="Supported job roles"
      className="border-y border-border bg-white py-5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <Briefcase className="size-3.5 text-teal" />
          Built for every role you&apos;re chasing
        </div>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div
            className="flex w-max gap-3"
            style={{
              animation: "marquee-x 38s linear infinite",
            }}
          >
            {loop.map((role, i) => (
              <span
                key={`${role}-${i}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-offwhite px-4 py-2 text-sm font-semibold text-charcoal/80"
              >
                <span className="size-1.5 rounded-full bg-orange" />
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee-x {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
