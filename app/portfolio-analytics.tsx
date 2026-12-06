"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type AnalyticsEvent = { type: string; url: string; [key: string]: unknown };
type AnalyticsWindow = Window & {
  va?: (...args: unknown[]) => void;
  vaq?: unknown[][];
};
const origin = "https://data-portfolio-blush.vercel.app";
const tracked = new Set(["/", "/projects/fleetiq", "/projects/ghost-warehouse"]);
const scriptId = "portfolio-vercel-analytics";

function optedOut(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true || nav.doNotTrack === "1";
}

function redact(event: AnalyticsEvent): AnalyticsEvent | null {
  if (optedOut() || event.type !== "pageview") return null;
  try {
    const url = new URL(event.url, origin);
    if (url.origin !== origin || !tracked.has(url.pathname)) return null;
    return { ...event, url: origin + url.pathname };
  } catch {
    return null;
  }
}

export default function PortfolioAnalytics() {
  const path = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (window.location.origin !== origin || optedOut()) return;
    if (!path || !tracked.has(path)) {
      last.current = null;
      return;
    }
    const w = window as AnalyticsWindow;
    if (!document.getElementById(scriptId)) {
      w.va = w.va || ((...args: unknown[]) => {
        (w.vaq ||= []).push(args);
      });
      w.va("beforeSend", redact);
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "/_vercel/insights/script.js";
      script.defer = true;
      script.dataset.disableAutoTrack = "1";
      document.head.appendChild(script);
    }
    if (last.current !== path) {
      last.current = path;
      w.va?.("pageview", { route: path, path });
    }
  }, [path]);

  return null;
}
