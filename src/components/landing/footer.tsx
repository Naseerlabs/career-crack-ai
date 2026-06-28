"use client";

import { Linkedin, Twitter, Instagram, Mail, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";

const LINKS = [
  { label: "About", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Contact", href: "#" },
];

const SOCIALS = [
  { label: "LinkedIn", icon: Linkedin, href: "#" },
  { label: "X", icon: Twitter, href: "#" },
  { label: "Instagram", icon: Instagram, href: "#" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white">
      {/* top CTA strip */}
      <div className="border-b border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h3 className="font-display text-xl font-extrabold text-charcoal">
              Ready to crack your next interview?
            </h3>
            <p className="mt-1 text-sm text-charcoal/60">
              Join the waitlist and get 100 FREE Credits at launch.
            </p>
          </div>
          <a
            href="#waitlist"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-orange px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-orange/90 hover:shadow-md"
          >
            Join the Waitlist
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>

      {/* main footer */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <Logo />
            <p className="max-w-xs text-center text-xs leading-relaxed text-charcoal/55 sm:text-left">
              Land More Interviews. Crack Them With AI. The AI career coach for
              resumes & mock interviews.
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium text-charcoal/65 transition-colors hover:text-charcoal"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {SOCIALS.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-offwhite text-charcoal/70 transition-all hover:-translate-y-0.5 hover:border-teal/40 hover:text-charcoal"
                >
                  <Icon className="size-4" />
                </a>
              );
            })}
            <a
              href="mailto:hello@careercrack.ai"
              aria-label="Email"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-offwhite text-charcoal/70 transition-all hover:-translate-y-0.5 hover:border-teal/40 hover:text-charcoal"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-charcoal/50">
            © {new Date().getFullYear()} Career Crack AI. All rights reserved.
          </p>
          <p className="text-xs text-charcoal/50">
            Built for job seekers, powered by AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
