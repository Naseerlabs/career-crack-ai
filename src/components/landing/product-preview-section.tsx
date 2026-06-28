"use client";

import { MonitorPlay, MousePointerClick } from "lucide-react";
import { Reveal } from "./reveal";
import { ProductPreview } from "@/components/mockups/product-preview";

export function ProductPreviewSection() {
  return (
    <section id="product" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-teal-dark">
            <MonitorPlay className="size-3.5" /> Product preview
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            A real AI workspace, not just a chatbot
          </h2>
          <p className="mt-3 text-base text-charcoal/70">
            Resume Builder, Resume Preview, Interview Questions, Voice Recording
            and AI Feedback — all in one place. Hover to pause, click a tab to
            explore.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-offwhite px-3 py-1 text-xs font-medium text-muted-foreground">
            <MousePointerClick className="size-3.5 text-orange" />
            Auto-cycling · click to switch
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={0.1}>
          <ProductPreview />
        </Reveal>
      </div>
    </section>
  );
}
