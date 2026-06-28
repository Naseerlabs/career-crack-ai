"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ClipboardPaste,
  Sparkles,
  Briefcase,
  ListChecks,
  Mic,
  Rocket,
  ArrowRight,
  Check,
} from "lucide-react";
import { Reveal, staggerContainer, staggerItem } from "./reveal";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    n: 1,
    icon: ClipboardPaste,
    title: "Paste your old resume",
    desc: "Upload or paste your outdated resume, or enter your details from scratch.",
    accent: "charcoal",
  },
  {
    n: 2,
    icon: Sparkles,
    title: "AI generates a pro resume",
    desc: "Get a recruiter-ready, ATS-friendly resume in seconds — optimized for the role you want.",
    accent: "orange",
  },
  {
    n: 3,
    icon: Briefcase,
    title: "Enter your target role",
    desc: "Pick from Data Analyst, Software Engineer, UI Designer, Product Manager and more.",
    accent: "teal",
    tags: ["Data Analyst", "Software Engineer", "UI Designer", "Product Manager"],
  },
  {
    n: 4,
    icon: ListChecks,
    title: "AI creates 5 questions",
    desc: "Career Crack AI generates five tailored interview questions for your target role.",
    accent: "charcoal",
  },
  {
    n: 5,
    icon: Mic,
    title: "Answer with your voice",
    desc: "Respond out loud just like a real interview. Your voice is captured in real time.",
    accent: "orange",
  },
  {
    n: 6,
    icon: Rocket,
    title: "Get instant AI feedback",
    desc: "Receive scores on Confidence, Communication, Fluency, Technical Accuracy & improvements.",
    accent: "teal",
    list: [
      "Confidence",
      "Communication",
      "Fluency",
      "Technical Accuracy",
      "Areas for Improvement",
    ],
  },
] as const;

const accentMap: Record<string, { bg: string; text: string; ring: string }> = {
  charcoal: { bg: "bg-charcoal", text: "text-white", ring: "ring-charcoal/20" },
  orange: { bg: "bg-orange", text: "text-white", ring: "ring-orange/20" },
  teal: { bg: "bg-teal", text: "text-white", ring: "ring-teal/20" },
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-teal-dark">
            <Sparkles className="size-3.5" /> How it works
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            From old resume to interview-ready in 6 steps
          </h2>
          <p className="mt-3 text-base text-charcoal/70">
            A clear path from your current resume to cracking the interview —
            powered entirely by AI.
          </p>
        </Reveal>

        {/* desktop horizontal timeline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 hidden lg:block"
        >
          {/* connecting line */}
          <div className="relative">
            <div className="absolute left-0 right-0 top-7 h-0.5 bg-border" />
            <div className="relative grid grid-cols-6 gap-4">
              {STEPS.map((s) => {
                const a = accentMap[s.accent];
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.n}
                    variants={staggerItem}
                    className="flex flex-col items-center text-center"
                  >
                    <div
                      className={cn(
                        "relative z-10 flex size-14 items-center justify-center rounded-2xl shadow-sm ring-4 ring-background",
                        a.bg,
                        a.text
                      )}
                    >
                      <Icon className="size-6" />
                      <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-white text-[11px] font-extrabold text-charcoal ring-1 ring-border">
                        {s.n}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-sm font-bold text-charcoal">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-charcoal/65">
                      {s.desc}
                    </p>
                    {"tags" in s && s.tags && (
                      <div className="mt-2 flex flex-wrap justify-center gap-1">
                        {s.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded bg-teal/10 px-1.5 py-0.5 text-[9px] font-semibold text-teal-dark"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                    {"list" in s && s.list && (
                      <ul className="mt-2 space-y-0.5">
                        {s.list.map((l) => (
                          <li
                            key={l}
                            className="flex items-center justify-center gap-1 text-[10px] text-charcoal/70"
                          >
                            <Check className="size-2.5 text-teal" />
                            {l}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* mobile / tablet vertical timeline */}
        <div className="mt-12 space-y-4 lg:hidden">
          {STEPS.map((s, i) => {
            const a = accentMap[s.accent];
            const Icon = s.icon;
            return (
              <Reveal key={s.n} delay={i * 0.05}>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "flex size-12 shrink-0 items-center justify-center rounded-xl shadow-sm",
                        a.bg,
                        a.text
                      )}
                    >
                      <Icon className="size-5" />
                    </div>
                    {i < STEPS.length - 1 && (
                      <div className="mt-1 h-full w-0.5 flex-1 bg-border" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-xs font-bold text-orange">
                        Step {s.n}
                      </span>
                    </div>
                    <h3 className="mt-0.5 font-display text-base font-bold text-charcoal">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/65">
                      {s.desc}
                    </p>
                    {"tags" in s && s.tags && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {s.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded bg-teal/10 px-2 py-0.5 text-[11px] font-semibold text-teal-dark"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                    {"list" in s && s.list && (
                      <ul className="mt-2 grid grid-cols-1 gap-1">
                        {s.list.map((l) => (
                          <li
                            key={l}
                            className="flex items-center gap-1.5 text-xs text-charcoal/70"
                          >
                            <Check className="size-3 text-teal" />
                            {l}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 flex justify-center" delay={0.1}>
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2 rounded-xl bg-charcoal px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            Start with your resume
            <ArrowRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
