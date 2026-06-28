"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { WindowChrome, FeedbackReportScreen } from "./screens";
import { ResumePreviewScreen } from "./screens";
import { Mic, Sparkles, Star, Check } from "lucide-react";

/**
 * The hero centerpiece: a main app window (resume preview) gently floating,
 * surrounded by smaller floating UI cards (voice recording, question card,
 * feedback chip) to communicate the multi-feature product at a glance.
 */
export function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* glow / shadow base (solid, no gradient) */}
      <div className="absolute inset-x-6 bottom-0 top-10 -z-10 rounded-[2rem] bg-teal/10 blur-2xl" />

      {/* main floating window */}
      <motion.div
        className="animate-float-soft"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <WindowChrome
          title="careercrack.ai/app"
          activeTab="Resume Builder"
          tabs={["Resume Builder", "Mock Interview", "Feedback"]}
        >
          <ResumePreviewScreen />
        </WindowChrome>
      </motion.div>

      {/* floating voice recording card (top-left) */}
      <motion.div
        className="absolute -left-4 top-16 w-44 sm:-left-10 sm:w-52"
        initial={{ opacity: 0, x: -20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="animate-float-slow rounded-2xl border border-border bg-white p-3.5 shadow-[0_14px_40px_-16px_rgba(48,56,65,0.4)]">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            <Mic className="size-3 text-orange" /> Voice answer
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex size-9 items-center justify-center rounded-full bg-orange text-white">
              <span className="absolute inset-0 rounded-full bg-orange/30 animate-pulse-ring" />
              <Mic className="relative size-4" />
            </span>
            <div className="flex h-8 items-center gap-[2px]">
              {[40, 70, 50, 90, 60, 80, 45, 65, 55, 75, 35, 60].map((h, i) => (
                <span
                  key={i}
                  className="w-[2px] origin-center rounded-full bg-teal"
                  style={{
                    height: `${h}%`,
                    animation: `wave-bar ${0.7 + (i % 4) * 0.15}s ease-in-out ${
                      (i % 5) * 0.1
                    }s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
          <div className="mt-2 font-mono text-[10px] font-semibold text-charcoal">
            00:42 · recording
          </div>
        </div>
      </motion.div>

      {/* floating interview question card (right) */}
      <motion.div
        className="absolute -right-3 top-40 w-48 sm:-right-12 sm:w-56"
        initial={{ opacity: 0, x: 20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="animate-float-soft rounded-2xl border border-border bg-white p-3.5 shadow-[0_14px_40px_-16px_rgba(48,56,65,0.4)]">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              Question 3
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-orange px-1.5 py-0.5 text-[9px] font-bold text-white">
              <Sparkles className="size-2.5" /> AI
            </span>
          </div>
          <p className="text-[12px] leading-snug text-charcoal">
            Explain the difference between INNER JOIN and LEFT JOIN.
          </p>
          <div className="mt-2 flex gap-1">
            <span className="rounded bg-teal/15 px-1.5 py-0.5 text-[9px] font-bold text-teal-dark">
              SQL
            </span>
            <span className="rounded bg-charcoal/10 px-1.5 py-0.5 text-[9px] font-bold text-charcoal">
              Easy
            </span>
          </div>
        </div>
      </motion.div>

      {/* floating feedback chip (bottom-left) */}
      <motion.div
        className="absolute -left-3 bottom-10 sm:-left-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="animate-float-slow flex items-center gap-2 rounded-2xl border border-border bg-white px-3.5 py-2.5 shadow-[0_14px_40px_-16px_rgba(48,56,65,0.4)]">
          <span className="flex size-8 items-center justify-center rounded-full bg-teal/15 text-teal-dark">
            <Star className="size-4" />
          </span>
          <div>
            <div className="text-[10px] font-medium text-muted-foreground">
              Career Ready Score
            </div>
            <div className="font-display text-sm font-extrabold text-charcoal">
              84 / 100
            </div>
          </div>
        </div>
      </motion.div>

      {/* floating "ATS 94" chip (bottom-right) */}
      <motion.div
        className="absolute -right-2 bottom-6 sm:-right-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="animate-float-soft flex items-center gap-2 rounded-2xl border border-border bg-white px-3.5 py-2.5 shadow-[0_14px_40px_-16px_rgba(48,56,65,0.4)]">
          <span className="flex size-8 items-center justify-center rounded-full bg-orange/15 text-orange">
            <Check className="size-4" />
          </span>
          <div>
            <div className="text-[10px] font-medium text-muted-foreground">
              ATS Score
            </div>
            <div className="font-display text-sm font-extrabold text-charcoal">
              94 / 100
            </div>
          </div>
        </div>
      </motion.div>

      {/* hidden import usage guard so FeedbackReportScreen stays referenced if reused */}
      <span className="hidden">
        <FeedbackReportScreen />
      </span>
    </div>
  );
}
