"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const ANALYTICS_QUERY_KEYS = new Set(["utm_source", "utm_medium", "utm_campaign"]);

/** Keep the three UTM tags. Drop every other query param and the hash. */
export function redactAnalyticsUrl(event: BeforeSendEvent) {
  try {
    const url = new URL(event.url);
    const kept = new URLSearchParams();
    for (const [key, value] of url.searchParams) {
      if (ANALYTICS_QUERY_KEYS.has(key)) kept.append(key, value);
    }
    url.search = kept.toString();
    url.hash = "";
    return { ...event, url: url.toString() };
  } catch {
    return null;
  }
}

export default function SiteAnalytics() {
  return <Analytics beforeSend={redactAnalyticsUrl} />;
}
