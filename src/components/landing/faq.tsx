"use client";

import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./reveal";

const FAQS = [
  {
    q: "How does Career Crack AI work?",
    a: "Career Crack AI works in two stages. First, you paste your old resume (or enter your details) and the AI generates a professional, ATS-friendly resume optimized for your target role. Second, you enter your target job role and the AI creates five tailored interview questions. You answer them out loud with your voice, and the AI analyzes your response to give you instant feedback on confidence, communication, fluency, technical accuracy, and specific areas to improve.",
  },
  {
    q: "Is joining the waitlist free?",
    a: "Yes — joining the waitlist is completely free, and there's no credit card required. As a thank-you for joining early, you'll receive 100 FREE Credits when we launch, which is enough to rebuild your resume and run several full mock interviews.",
  },
  {
    q: "When will the product launch?",
    a: "We're currently in private development and rolling out early access to waitlist members in waves. By joining the waitlist today, you'll be among the first to receive an invitation. We'll email you the moment your spot opens up.",
  },
  {
    q: "Will my resume be secure?",
    a: "Absolutely. Your resume and voice recordings are treated as sensitive personal data. We use encryption in transit and at rest, never sell your data, and only process your content to generate your resume and interview feedback. You can request deletion of your data at any time.",
  },
  {
    q: "Which job roles are supported?",
    a: "Career Crack AI supports a wide range of roles including Data Analyst, Software Engineer, UI Designer, and Product Manager at launch — with more roles being added regularly. If you don't see your role, join the waitlist and tell us what you need; we prioritize the most requested roles.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-white" />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-offwhite px-3 py-1 text-xs font-bold uppercase tracking-wide text-teal-dark">
            <HelpCircle className="size-3.5" /> FAQ
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            Questions, answered
          </h2>
          <p className="mt-3 text-base text-charcoal/70">
            Everything you need to know before joining the waitlist.
          </p>
        </Reveal>

        <Reveal className="mt-10" delay={0.1}>
          <Accordion
            type="single"
            collapsible
            className="rounded-2xl border border-border bg-offwhite px-2 sm:px-4"
          >
            {FAQS.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`item-${i}`}
                className="px-2 sm:px-3"
              >
                <AccordionTrigger className="text-left font-display text-base font-bold text-charcoal hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-charcoal/70">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <Reveal className="mt-8 text-center" delay={0.1}>
          <p className="text-sm text-charcoal/60">
            Still have questions?{" "}
            <a
              href="#waitlist"
              className="font-semibold text-orange underline-offset-2 hover:underline"
            >
              Join the waitlist
            </a>{" "}
            and we&apos;ll get back to you.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
