"use client";

import * as React from "react";

interface WaitlistState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
}

interface UseWaitlistResult extends WaitlistState {
  submit: (email: string, source?: string) => Promise<boolean>;
  reset: () => void;
}

/**
 * Hook that posts an email to /api/waitlist and tracks submission state.
 * Returns the latest server message for inline UI feedback.
 */
export function useWaitlist(): UseWaitlistResult {
  const [state, setState] = React.useState<WaitlistState>({
    status: "idle",
    message: "",
  });

  const submit = React.useCallback(
    async (email: string, source = "landing") => {
      setState({ status: "loading", message: "" });
      try {
        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, source }),
        });
        const data = await res.json();
        if (!res.ok) {
          setState({
            status: "error",
            message: data?.error ?? "Something went wrong. Please try again.",
          });
          return false;
        }
        setState({
          status: "success",
          message:
            data?.message ??
            "You're on the waitlist! We'll notify you when early access opens.",
        });
        return true;
      } catch {
        setState({
          status: "error",
          message: "Network error. Please check your connection and try again.",
        });
        return false;
      }
    },
    []
  );

  const reset = React.useCallback(() => {
    setState({ status: "idle", message: "" });
  }, []);

  return { ...state, submit, reset };
}
