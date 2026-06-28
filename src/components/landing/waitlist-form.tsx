"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Loader2, CheckCircle2, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useWaitlist } from "@/hooks/use-waitlist";
import { cn } from "@/lib/utils";
import { lead } from "@/lib/fpixel";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface WaitlistFormProps {
  source: string;
  variant?: "hero" | "section";
  className?: string;
  buttonLabel?: string;
  /** show the "100 free credits" line under CTA */
  showCreditsLine?: boolean;
}

export function WaitlistForm({
  source,
  variant = "hero",
  className,
  buttonLabel = "Join the Waitlist",
  showCreditsLine = true,
}: WaitlistFormProps) {
  const [email, setEmail] = React.useState("");
  const [localError, setLocalError] = React.useState("");
  const { status, message, submit } = useWaitlist();
  const inputRef = React.useRef<HTMLInputElement>(null);

  const loading = status === "loading";
  const success = status === "success";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setLocalError("Please enter your email address.");
      return;
    }
    if (!EMAIL_RE.test(trimmed)) {
      setLocalError("Please enter a valid email address.");
      return;
    }
    setLocalError("");
    const ok = await submit(trimmed, source);
    if (ok) {
      lead();
    }
  };

  const isSection = variant === "section";

  return (
    <div className={cn("w-full", className)}>
      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "flex flex-col items-center justify-center rounded-2xl border border-teal/30 bg-teal/10 p-6 text-center",
              isSection ? "sm:p-8" : "p-5"
            )}
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
                delay: 0.1,
              }}
              className="mb-3 inline-flex size-12 items-center justify-center rounded-full bg-teal text-white"
            >
              <CheckCircle2 className="size-7" />
            </motion.span>
            <h3
              className={cn(
                "font-display font-extrabold text-charcoal",
                isSection ? "text-2xl" : "text-lg"
              )}
            >
              You&apos;re on the waitlist!
            </h3>
            <p className="mt-1.5 max-w-sm text-sm text-charcoal/70">
              Thanks for joining Career Crack AI. We&apos;ll notify you the
              moment early access is available.
            </p>
            {showCreditsLine && (
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-3 py-1 text-xs font-semibold text-orange">
                <Gift className="size-3.5" />
                100 FREE Credits reserved for you at launch
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setEmail("");
                // reset hook handled by remount via key on parent if needed
              }}
              className="mt-3 text-xs font-medium text-muted-foreground underline-offset-2 hover:text-charcoal hover:underline"
            >
              Submit another email
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
            noValidate
          >
            <div
              className={cn(
                "flex flex-col gap-2.5 sm:flex-row",
                isSection && "sm:gap-3"
              )}
            >
              <div className="flex-1">
                <Input
                  ref={inputRef}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (localError) setLocalError("");
                  }}
                  disabled={loading}
                  aria-label="Email address"
                  aria-invalid={!!localError || status === "error"}
                  className={cn(
                    "h-12 rounded-xl border-border bg-white text-[15px] text-charcoal placeholder:text-muted-foreground",
                    (localError || status === "error") &&
                      "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                  )}
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                size="lg"
                className={cn(
                  "h-12 rounded-xl bg-orange px-6 text-[15px] font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-orange/90 hover:shadow-md active:translate-y-0",
                  isSection && "sm:px-8"
                )}
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Joining…
                  </>
                ) : (
                  <>
                    {buttonLabel}
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </div>

            <div className="mt-2 min-h-[20px]">
              {(localError || status === "error") && (
                <p className="text-xs font-medium text-destructive">
                  {localError || message}
                </p>
              )}
            </div>

            {showCreditsLine && (
              <p className="mt-1 text-xs text-muted-foreground">
                <span className="mr-1">🎁</span>
                Join now and receive{" "}
                <span className="font-semibold text-charcoal">
                  100 FREE Credits
                </span>{" "}
                when we launch.
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
