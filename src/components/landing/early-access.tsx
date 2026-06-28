"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  Gift,
  Tag,
  Bell,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Reveal } from "./reveal";
import { WaitlistForm } from "./waitlist-form";

const PERKS = [
  {
    icon: Rocket,
    title: "Early access",
    desc: "Get in before the public launch.",
  },
  {
    icon: Gift,
    title: "100 FREE Credits",
    desc: "Enough to rebuild your resume & run mock interviews.",
  },
  {
    icon: Tag,
    title: "Exclusive launch pricing",
    desc: "Locked-in early-bird pricing for life.",
  },
  {
    icon: Bell,
    title: "Product updates",
    desc: "Be the first to know about new features.",
  },
];

export function EarlyAccess() {
  return (
    <section id="waitlist" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-charcoal px-6 py-12 shadow-xl sm:px-12 sm:py-14 lg:px-16 lg:py-16">
            {/* solid decorative blocks (no gradients) */}
            <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-teal/15" />
            <div className="pointer-events-none absolute -bottom-20 -left-10 size-72 rounded-full bg-orange/10" />
            <div className="pointer-events-none absolute right-10 top-10 hidden size-3 rounded-full bg-orange lg:block" />
            <div className="pointer-events-none absolute left-12 bottom-12 hidden size-2 rounded-full bg-teal lg:block" />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              {/* left: copy + perks */}
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange">
                  <Sparkles className="size-3.5" /> Early access
                </span>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  Be one of the first to try Career Crack AI
                </h2>
                <p className="mt-3 max-w-md text-base text-white/70">
                  Join our waitlist today and lock in everything below —
                  completely free.
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PERKS.map((p, i) => {
                    const Icon = p.icon;
                    return (
                      <motion.li
                        key={p.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: 0.1 + i * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange text-white">
                          <Icon className="size-4.5" />
                        </span>
                        <div>
                          <div className="flex items-center gap-1.5 text-sm font-bold text-white">
                            <CheckCircle2 className="size-3.5 text-teal" />
                            {p.title}
                          </div>
                          <p className="mt-0.5 text-xs leading-snug text-white/60">
                            {p.desc}
                          </p>
                        </div>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              {/* right: form card */}
              <div className="relative">
                <div className="rounded-2xl border border-white/10 bg-white p-6 shadow-2xl sm:p-8">
                  <div className="mb-5 text-center">
                    <h3 className="font-display text-xl font-extrabold text-charcoal">
                      Reserve your spot
                    </h3>
                    <p className="mt-1 text-sm text-charcoal/60">
                      No credit card. No spam. Just early access.
                    </p>
                  </div>
                  <WaitlistForm
                    source="early-access"
                    variant="section"
                    buttonLabel="Reserve My Spot"
                    showCreditsLine={false}
                  />
                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <span className="flex -space-x-2">
                      {["#76ABAE", "#FF5722", "#303841", "#34D399"].map(
                        (c, i) => (
                          <span
                            key={i}
                            className="size-6 rounded-full border-2 border-white"
                            style={{ backgroundColor: c }}
                          />
                        )
                      )}
                    </span>
                    Join hundreds of job seekers on the waitlist
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
