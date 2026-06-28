"use client";

import {
  FileText,
  Target,
  Mic,
  AudioLines,
  Zap,
  Gauge,
  Check,
} from "lucide-react";
import { Reveal, staggerContainer, staggerItem } from "./reveal";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: FileText,
    title: "AI Resume Builder",
    desc: "Create recruiter-ready resumes in seconds from your old resume or fresh details.",
    accent: "orange",
  },
  {
    icon: Target,
    title: "ATS Optimization",
    desc: "Increase your chances of getting shortlisted with keyword & formatting scoring.",
    accent: "teal",
  },
  {
    icon: Mic,
    title: "AI Mock Interview",
    desc: "Practice personalized interview questions tailored to your target role.",
    accent: "charcoal",
  },
  {
    icon: AudioLines,
    title: "Voice Analysis",
    desc: "Improve confidence and communication with real-time voice feedback.",
    accent: "orange",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    desc: "Know exactly how to improve the moment you finish answering.",
    accent: "teal",
  },
  {
    icon: Gauge,
    title: "Career Ready Score",
    desc: "Track your interview performance with a single, actionable score.",
    accent: "charcoal",
  },
] as const;

const accentMap: Record<string, { bg: string; text: string }> = {
  charcoal: { bg: "bg-charcoal", text: "text-white" },
  orange: { bg: "bg-orange", text: "text-white" },
  teal: { bg: "bg-teal", text: "text-white" },
};

export function WhySection() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      {/* subtle divider background block */}
      <div className="absolute inset-0 -z-10 bg-white" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-offwhite px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange">
            <Check className="size-3.5" /> Why Career Crack AI?
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            Everything you need to land the interview
          </h2>
          <p className="mt-3 text-base text-charcoal/70">
            One AI workspace that rebuilds your resume and trains you for the
            conversation that follows.
          </p>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((f) => {
            const a = accentMap[f.accent];
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-offwhite p-6 shadow-sm transition-shadow hover:shadow-[0_18px_40px_-18px_rgba(48,56,65,0.35)]"
              >
                {/* top accent bar */}
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
                    a.bg
                  )}
                />
                <div
                  className={cn(
                    "inline-flex size-12 items-center justify-center rounded-xl shadow-sm",
                    a.bg,
                    a.text
                  )}
                >
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-4 flex items-center gap-1.5 font-display text-lg font-bold text-charcoal">
                  <Check className="size-4 text-teal" />
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
