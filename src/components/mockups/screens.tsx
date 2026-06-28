"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  FileText,
  Mic,
  MessageSquareText,
  BarChart3,
  Sparkles,
  Check,
  Star,
  PencilLine,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Shared app-window chrome                                           */
/* ------------------------------------------------------------------ */

export function WindowChrome({
  title,
  activeTab,
  tabs = ["Resume Builder", "Mock Interview", "Feedback"],
  children,
  className,
}: {
  title?: string;
  activeTab?: string;
  tabs?: string[];
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-white shadow-[0_18px_50px_-20px_rgba(48,56,65,0.35)]",
        className
      )}
    >
      {/* top bar */}
      <div className="flex items-center gap-2 border-b border-border bg-offwhite px-4 py-3">
        <span className="size-3 rounded-full bg-[#FF5F57]" />
        <span className="size-3 rounded-full bg-[#FEBC2E]" />
        <span className="size-3 rounded-full bg-[#28C840]" />
        {title && (
          <span className="ml-3 truncate font-mono text-xs text-muted-foreground">
            {title}
          </span>
        )}
      </div>
      {/* tab bar */}
      {activeTab && (
        <div className="flex items-center gap-1 border-b border-border bg-white px-3">
          {tabs.map((t) => (
            <div
              key={t}
              className={cn(
                "relative px-3 py-2.5 text-xs font-medium transition-colors",
                t === activeTab
                  ? "text-charcoal"
                  : "text-muted-foreground hover:text-charcoal/70"
              )}
            >
              {t}
              {t === activeTab && (
                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-orange" />
              )}
            </div>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Screen 1 — Resume Builder (AI processing simulation)              */
/* ------------------------------------------------------------------ */

export function ResumeBuilderScreen() {
  const [progress, setProgress] = React.useState(0);
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    setProgress(0);
    setDone(false);
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id);
          setDone(true);
          return 100;
        }
        return Math.min(100, p + Math.random() * 14 + 6);
      });
    }, 220);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid grid-cols-2 gap-0">
      {/* left: input */}
      <div className="space-y-3 border-r border-border p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <PencilLine className="size-3.5 text-teal" /> Your input
        </div>
        <div>
          <label className="text-[11px] font-medium text-muted-foreground">
            Full name
          </label>
          <div className="mt-1 rounded-md border border-border bg-offwhite px-3 py-2 text-sm text-charcoal">
            Aarav Sharma
          </div>
        </div>
        <div>
          <label className="text-[11px] font-medium text-muted-foreground">
            Target role
          </label>
          <div className="mt-1 rounded-md border border-border bg-offwhite px-3 py-2 text-sm text-charcoal">
            Data Analyst
          </div>
        </div>
        <div>
          <label className="text-[11px] font-medium text-muted-foreground">
            Paste old resume
          </label>
          <div className="mt-1 space-y-1.5 rounded-md border border-border bg-offwhite p-3">
            {[100, 92, 96, 70].map((w, i) => (
              <div
                key={i}
                className="h-2 rounded-full bg-[#DADADA]"
                style={{ width: `${w}%` }}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-charcoal px-3 py-2.5 text-sm font-semibold text-white">
          <Sparkles className="size-4 text-orange" />
          Generate with AI
        </div>
      </div>

      {/* right: live preview / processing */}
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <FileText className="size-3.5 text-teal" /> Live preview
          </div>
          <span className="rounded-full bg-teal/15 px-2 py-0.5 text-[10px] font-bold uppercase text-teal-dark">
            ATS-friendly
          </span>
        </div>

        {!done ? (
          <div className="space-y-2.5">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-charcoal">
              <Sparkles className="size-3.5 animate-pulse text-orange" />
              AI is rewriting your resume…
            </div>
            <div className="h-2.5 w-3/4 rounded-full shimmer-bar" />
            <div className="h-2.5 w-full rounded-full shimmer-bar" />
            <div className="h-2.5 w-5/6 rounded-full shimmer-bar" />
            <div className="h-2.5 w-2/3 rounded-full shimmer-bar" />
            <div className="h-2.5 w-4/5 rounded-full shimmer-bar" />
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-[11px] font-medium text-muted-foreground">
                <span>Optimizing</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-orange transition-[width] duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2 animate-in fade-in duration-500">
            <div className="text-sm font-bold text-charcoal">Aarav Sharma</div>
            <div className="text-[11px] text-muted-foreground">
              Data Analyst · Mumbai, IN · aarav@email.com
            </div>
            <div className="my-2 h-px bg-border" />
            <div className="text-[11px] font-bold uppercase tracking-wide text-teal-dark">
              Experience
            </div>
            <div className="space-y-1.5">
              {[
                "Built SQL dashboards that cut reporting time 40%",
                "Analyzed 2M+ rows to surface revenue trends",
                "Automated weekly KPI pipeline in Python",
              ].map((b) => (
                <div key={b} className="flex items-start gap-1.5 text-[11px] text-charcoal/80">
                  <Check className="mt-0.5 size-3 shrink-0 text-teal" />
                  {b}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1 pt-1">
              {["SQL", "Python", "Tableau", "Power BI", "Statistics"].map((s) => (
                <span
                  key={s}
                  className="rounded-md bg-offwhite px-1.5 py-0.5 text-[10px] font-medium text-charcoal"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Screen 2 — Resume Preview (ATS score)                              */
/* ------------------------------------------------------------------ */

export function ResumePreviewScreen() {
  return (
    <div className="grid grid-cols-[1fr_150px] gap-0">
      <div className="space-y-2.5 p-5">
        <div>
          <div className="text-base font-extrabold text-charcoal">
            Priya Nair
          </div>
          <div className="text-[11px] text-muted-foreground">
            Software Engineer · Bangalore, IN
          </div>
          <div className="text-[11px] text-muted-foreground">
            priya.nair@email.com · +91 98•• ••• 12
          </div>
        </div>
        <div className="my-1.5 h-px bg-border" />
        <div className="text-[10px] font-bold uppercase tracking-wider text-teal-dark">
          Summary
        </div>
        <p className="text-[11px] leading-relaxed text-charcoal/80">
          Backend engineer with 4+ years building scalable APIs and distributed
          systems in Go and Node.js.
        </p>
        <div className="text-[10px] font-bold uppercase tracking-wider text-teal-dark">
          Experience
        </div>
        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-[11px] font-semibold text-charcoal">
              <span>Senior Engineer · FinCloud</span>
              <span className="text-muted-foreground">2022—Now</span>
            </div>
            <div className="mt-1 space-y-1">
              {[
                "Led migration to microservices, halving latency",
                "Designed rate-limiter handling 50k rps",
              ].map((b) => (
                <div key={b} className="flex gap-1.5 text-[10px] text-charcoal/75">
                  <span className="text-orange">•</span>
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-1 pt-1">
          {["Go", "Node.js", "PostgreSQL", "AWS", "Kubernetes"].map((s) => (
            <span
              key={s}
              className="rounded bg-offwhite px-1.5 py-0.5 text-[9px] font-medium text-charcoal"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* ATS score panel */}
      <div className="border-l border-border bg-offwhite p-4">
        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          ATS Score
        </div>
        <div className="relative mx-auto my-3 size-20">
          <svg viewBox="0 0 80 80" className="size-20 -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke="#E2E2E2"
              strokeWidth="8"
            />
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke="#FF5722"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 32}`}
              strokeDashoffset={`${2 * Math.PI * 32 * (1 - 0.94)}`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-xl font-extrabold text-charcoal">
              94
            </span>
            <span className="text-[8px] font-medium text-muted-foreground">
              / 100
            </span>
          </div>
        </div>
        <div className="space-y-1.5">
          {[
            ["Keywords", 96],
            ["Formatting", 92],
            ["Readability", 95],
          ].map(([label, val]) => (
            <div key={label as string}>
              <div className="flex justify-between text-[9px] text-muted-foreground">
                <span>{label}</span>
                <span className="font-semibold text-charcoal">{val}</span>
              </div>
              <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-teal"
                  style={{ width: `${val}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Screen 3 — AI Interview Questions                                  */
/* ------------------------------------------------------------------ */

export function InterviewQuestionsScreen() {
  const questions = [
    {
      q: "Walk me through a dataset you analyzed and the impact it drove.",
      tag: "Behavioral",
      diff: "Easy",
    },
    {
      q: "How would you handle missing values in a production dataset?",
      tag: "Technical",
      diff: "Medium",
    },
    {
      q: "Explain the difference between INNER JOIN and LEFT JOIN with an example.",
      tag: "SQL",
      diff: "Easy",
    },
    {
      q: "Design an A/B test for a new checkout flow. What metrics matter?",
      tag: "Analytics",
      diff: "Hard",
    },
    {
      q: "Tell me about a time you communicated a complex finding to non-tech stakeholders.",
      tag: "Communication",
      diff: "Medium",
    },
  ];
  const diffColor: Record<string, string> = {
    Easy: "bg-teal/15 text-teal-dark",
    Medium: "bg-orange/15 text-orange",
    Hard: "bg-charcoal/10 text-charcoal",
  };

  return (
    <div className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <MessageSquareText className="size-3.5 text-teal" /> Interview
            questions
          </div>
          <div className="mt-0.5 text-sm font-bold text-charcoal">
            Data Analyst · 5 questions generated
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-orange px-2.5 py-1 text-[10px] font-bold text-white">
          <Sparkles className="size-3" /> AI generated
        </span>
      </div>
      <div className="space-y-2">
        {questions.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 rounded-xl border border-border bg-offwhite/60 p-3 transition-colors hover:border-teal/40"
          >
            <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-charcoal text-[11px] font-bold text-white">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] leading-snug text-charcoal">
                {item.q}
              </p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="rounded bg-white px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground ring-1 ring-border">
                  {item.tag}
                </span>
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 text-[9px] font-bold",
                    diffColor[item.diff]
                  )}
                >
                  {item.diff}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Screen 4 — Voice Recording (animated mic + waveform)               */
/* ------------------------------------------------------------------ */

export function VoiceRecordingScreen() {
  const bars = React.useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        delay: (i % 7) * 0.12,
        dur: 0.7 + (i % 5) * 0.16,
        h: 30 + ((i * 37) % 60),
      })),
    []
  );

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <Mic className="size-3.5 text-orange" /> Recording your answer
      </div>
      <div className="mb-4 text-sm font-bold text-charcoal">
        Question 2 · &quot;How would you handle missing values?&quot;
      </div>

      {/* mic with pulse rings */}
      <div className="relative my-4 flex size-20 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-orange/20 animate-pulse-ring" />
        <span
          className="absolute inset-0 rounded-full bg-orange/20 animate-pulse-ring"
          style={{ animationDelay: "0.7s" }}
        />
        <span className="relative flex size-16 items-center justify-center rounded-full bg-orange text-white shadow-lg">
          <Mic className="size-7" />
        </span>
      </div>

      {/* waveform */}
      <div className="flex h-16 items-center gap-[3px]">
        {bars.map((b, i) => (
          <span
            key={i}
            className="w-[3px] origin-center rounded-full bg-teal"
            style={{
              height: `${b.h}%`,
              animation: `wave-bar ${b.dur}s ease-in-out ${b.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="font-mono text-sm font-semibold text-charcoal">
          00:42
        </span>
        <span className="rounded-full bg-charcoal px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
          ● Live
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Screen 5 — AI Feedback Report                                      */
/* ------------------------------------------------------------------ */

export function FeedbackReportScreen() {
  const scores: { label: string; value: number; color: string }[] = [
    { label: "Confidence", value: 82, color: "#FF5722" },
    { label: "Communication", value: 88, color: "#76ABAE" },
    { label: "Fluency", value: 75, color: "#303841" },
    { label: "Technical Accuracy", value: 91, color: "#34D399" },
  ];

  return (
    <div className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <BarChart3 className="size-3.5 text-teal" /> AI feedback report
          </div>
          <div className="mt-0.5 text-sm font-bold text-charcoal">
            Your interview performance
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-charcoal px-2.5 py-1.5">
          <Star className="size-3.5 text-orange" />
          <span className="font-display text-sm font-extrabold text-white">
            84
          </span>
          <span className="text-[9px] font-medium text-white/70">/100</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {scores.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-border bg-offwhite/60 p-3"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-medium text-charcoal">
                {s.label}
              </span>
              <span className="font-display text-sm font-extrabold text-charcoal">
                {s.value}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full"
                style={{ width: `${s.value}%`, backgroundColor: s.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-orange/30 bg-orange/5 p-3">
        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-orange">
          <Sparkles className="size-3.5" /> Areas for improvement
        </div>
        <ul className="space-y-1">
          {[
            "Reduce filler words (\"um\", \"like\") — used 12 times.",
            "Add a concrete metric to your SQL example.",
            "Slow pacing on the technical question by ~10%.",
          ].map((t) => (
            <li
              key={t}
              className="flex items-start gap-1.5 text-[11px] text-charcoal/80"
            >
              <span className="mt-1.5 size-1 shrink-0 rounded-full bg-orange" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
