"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WindowChrome } from "./screens";
import {
  ResumeBuilderScreen,
  ResumePreviewScreen,
  InterviewQuestionsScreen,
  VoiceRecordingScreen,
  FeedbackReportScreen,
} from "./screens";
import { FileText, Eye, MessageSquareText, Mic, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const SCREENS = [
  {
    id: "builder",
    label: "Resume Builder",
    icon: FileText,
    tab: "Resume Builder",
    Component: ResumeBuilderScreen,
  },
  {
    id: "preview",
    label: "Resume Preview",
    icon: Eye,
    tab: "Resume Builder",
    Component: ResumePreviewScreen,
  },
  {
    id: "questions",
    label: "Interview Questions",
    icon: MessageSquareText,
    tab: "Mock Interview",
    Component: InterviewQuestionsScreen,
  },
  {
    id: "voice",
    label: "Voice Recording",
    icon: Mic,
    tab: "Mock Interview",
    Component: VoiceRecordingScreen,
  },
  {
    id: "feedback",
    label: "AI Feedback",
    icon: BarChart3,
    tab: "Feedback",
    Component: FeedbackReportScreen,
  },
] as const;

/**
 * Product preview showcase: a large app window that animates between the 5
 * product screens. Auto-advances every 4.5s and is also manually clickable.
 */
export function ProductPreview() {
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % SCREENS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [paused]);

  const current = SCREENS[active];
  const Current = current.Component;

  return (
    <div
      className="mx-auto w-full max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* screen selector tabs */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {SCREENS.map((s, i) => {
          const Icon = s.icon;
          const isActive = i === active;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={isActive}
              className={cn(
                "group inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all",
                isActive
                  ? "border-charcoal bg-charcoal text-white shadow-sm"
                  : "border-border bg-white text-muted-foreground hover:border-teal/50 hover:text-charcoal"
              )}
            >
              <Icon className="size-3.5" />
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* progress dots */}
      <div className="mb-3 flex items-center justify-center gap-1.5">
        {SCREENS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Go to ${s.label}`}
            onClick={() => setActive(i)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === active ? "w-6 bg-orange" : "w-1.5 bg-border hover:bg-teal/50"
            )}
          />
        ))}
      </div>

      {/* animated window */}
      <WindowChrome
        title="careercrack.ai/app"
        activeTab={current.tab}
        tabs={["Resume Builder", "Mock Interview", "Feedback"]}
        className="min-h-[360px]"
      >
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <Current />
            </motion.div>
          </AnimatePresence>
        </div>
      </WindowChrome>
    </div>
  );
}
