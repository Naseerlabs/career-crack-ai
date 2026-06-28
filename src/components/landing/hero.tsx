"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Star, ShieldCheck } from "lucide-react";
import { WaitlistForm } from "./waitlist-form";
import { HeroMockup } from "@/components/mockups/hero-mockup";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* solid decorative blocks (no gradients) */}
      <div className="pointer-events-none absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-teal/10" />
      <div className="pointer-events-none absolute -left-20 top-40 -z-10 size-56 rounded-full bg-orange/10" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-border" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        {/* left: copy + form */}
        <div className="relative z-10 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-charcoal shadow-sm"
          >
            <span className="flex items-center gap-0.5 text-orange">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-orange" />
              ))}
            </span>
            <span className="h-3 w-px bg-border" />
            <span>Early Access</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-teal/15 px-1.5 py-0.5 text-[10px] font-bold text-teal-dark">
              <ShieldCheck className="size-3" /> Trusted
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.4rem]"
          >
            Your AI Career Coach for{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10 text-orange">Resumes</span>
            </span>{" "}
            &{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10 text-teal-dark">Interviews</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-charcoal/70 sm:text-lg lg:mx-0"
          >
            Paste your old resume, generate a recruiter-ready ATS-friendly
            resume, then practice real interview questions with AI voice
            feedback.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mx-auto mt-7 max-w-xl lg:mx-0"
          >
            <WaitlistForm source="hero" variant="hero" />
          </motion.div>

          {/* quick stat row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mx-auto mt-7 flex max-w-xl items-center justify-center gap-6 text-center lg:mx-0 lg:justify-start"
          >
            <Stat value="ATS" label="Optimized resumes" />
            <span className="h-8 w-px bg-border" />
            <Stat value="AI" label="Voice feedback" />
            <span className="h-8 w-px bg-border" />
            <Stat value="100" label="Free credits" />
          </motion.div>
        </div>

        {/* right: floating dashboard mockup */}
        <div className="relative z-0 mt-4 lg:mt-0">
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center lg:text-left">
      <div className="font-display text-xl font-extrabold text-charcoal">
        {value}
      </div>
      <div className="text-[11px] font-medium text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
