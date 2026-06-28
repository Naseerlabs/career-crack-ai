"use client";

import { useEffect } from "react";
import { FB_PIXEL_ID } from "@/lib/fpixel";

export function MetaPixel() {
  useEffect(() => {
    if (!FB_PIXEL_ID) return;

    // Load fbevents.js
    const script = document.createElement("script");
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    script.async = true;
    document.head.appendChild(script);

    // Init fbq queue before script loads
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    w.fbq =
      w.fbq ||
      function (...args: unknown[]) {
        (w.fbq.q = w.fbq.q || []).push(args);
      };
    w.fbq.q = w.fbq.q || [];

    script.onload = () => {
      w.fbq("init", FB_PIXEL_ID);
      w.fbq("track", "PageView");
    };
  }, []);

  if (!FB_PIXEL_ID) return null;

  return (
    <noscript>
      <img
        height="1"
        width="1"
        style={{ display: "none" }}
        src={`https://www.facebook.net/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
        alt=""
      />
    </noscript>
  );
}
