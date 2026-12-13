import { describe, expect, it } from "vitest";
import { redactAnalyticsUrl } from "@/components/SiteAnalytics";

function pageview(url: string) {
  return { type: "pageview" as const, url };
}

describe("redactAnalyticsUrl", () => {
  it("keeps the three UTM params and strips every other query param and the hash", () => {
    const event = redactAnalyticsUrl(
      pageview(
        "https://after-the-sun.com/spots/new?utm_source=facebook&utm_medium=group&utm_campaign=hiking-israel-20261209&utm_content=secret&fbclid=click-id#photo",
      ),
    );

    expect(event).not.toBeNull();
    const url = new URL(event?.url ?? "");
    expect(url.origin + url.pathname).toBe("https://after-the-sun.com/spots/new");
    expect(url.hash).toBe("");
    expect(url.searchParams.get("utm_source")).toBe("facebook");
    expect(url.searchParams.get("utm_medium")).toBe("group");
    expect(url.searchParams.get("utm_campaign")).toBe("hiking-israel-20261209");
    expect(url.searchParams.has("utm_content")).toBe(false);
    expect(url.searchParams.has("fbclid")).toBe(false);
    expect(url.searchParams.has("utm_term")).toBe(false);
    expect(event?.url).not.toContain("secret");
    expect(event?.url).not.toContain("#");
  });

  it("clears a query that has no UTM tags", () => {
    const event = redactAnalyticsUrl(
      pageview("https://after-the-sun.com/?gclid=abc&ref=newsletter#map"),
    );
    expect(event?.url).toBe("https://after-the-sun.com/");
  });

  it("drops an event whose URL cannot be read", () => {
    expect(redactAnalyticsUrl(pageview("not a url"))).toBeNull();
  });
});
