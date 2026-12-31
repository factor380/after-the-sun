import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { DRAWER_GUIDES } from "@/components/home/drawer-guides";
import { DRAWER_PANEL_ID, DRAWER_TAB_ID } from "@/components/home/drawer-tabs";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children?: ReactNode;
  }) => createElement("a", { href, ...props }, children),
}));

import { SpotsDrawer } from "@/components/home/SpotsDrawer";

function renderDrawer() {
  return renderToStaticMarkup(
    <LocaleProvider>
      <SpotsDrawer spotCount={10}>
        <p>רשימת נקודות לבדיקה</p>
      </SpotsDrawer>
    </LocaleProvider>,
  );
}

function openingTag(html: string, id: string): string {
  const token = `id="${id}"`;
  const at = html.indexOf(token);
  expect(at).toBeGreaterThan(-1);
  const start = html.lastIndexOf("<", at);
  const end = html.indexOf(">", at);
  return html.slice(start, end + 1);
}

function classTokens(tag: string): string[] {
  const match = tag.match(/class="([^"]*)"/);
  return match?.[1].split(/\s+/).filter(Boolean) ?? [];
}

describe("SpotsDrawer guide tabs", () => {
  it("keeps spots selected and every guide link in the server HTML", () => {
    const html = renderDrawer();

    expect(html).toContain('role="tablist"');
    expect(html).toContain('aria-orientation="horizontal"');

    const tablistStart = html.lastIndexOf("<", html.indexOf('role="tablist"'));
    const tablist = html.slice(
      tablistStart,
      html.indexOf(`id="${DRAWER_PANEL_ID.guides}"`),
    );
    expect(tablist).not.toContain("lg:hidden");
    expect(tablist).toContain("נקודות");
    expect(tablist).toContain("מדריכים");
    expect(tablist).toContain('aria-selected="true"');
    expect(tablist).toContain('aria-selected="false"');
    expect(tablist).toContain(`id="${DRAWER_TAB_ID.spots}"`);
    expect(tablist).toContain(`aria-controls="${DRAWER_PANEL_ID.spots}"`);
    expect(tablist).toContain(`id="${DRAWER_TAB_ID.guides}"`);
    expect(tablist).toContain(`aria-controls="${DRAWER_PANEL_ID.guides}"`);
    expect(tablist).toContain('tabindex="0"');
    expect(tablist).toContain('tabindex="-1"');

    const guidesTag = openingTag(html, DRAWER_PANEL_ID.guides);
    const spotsTag = openingTag(html, DRAWER_PANEL_ID.spots);
    expect(guidesTag).toContain('role="tabpanel"');
    expect(spotsTag).toContain('role="tabpanel"');
    expect(classTokens(guidesTag)).toContain("hidden");
    expect(classTokens(guidesTag)).not.toContain("lg:flex");
    expect(classTokens(spotsTag)).toContain("flex");
    expect(classTokens(spotsTag)).not.toContain("hidden");

    const guidesHtml = html.slice(
      html.indexOf(`id="${DRAWER_PANEL_ID.guides}"`),
      html.indexOf(`id="${DRAWER_PANEL_ID.spots}"`),
    );
    const spotsHtml = html.slice(html.indexOf(`id="${DRAWER_PANEL_ID.spots}"`));

    for (const guide of DRAWER_GUIDES) {
      expect(guidesHtml).toContain(`href="${guide.href}"`);
      expect(guidesHtml).toContain(guide.label);
      expect(spotsHtml).not.toContain(`href="${guide.href}"`);
    }
    expect(guidesHtml.match(/<a /g)?.length).toBe(DRAWER_GUIDES.length);
    expect(spotsHtml).toContain("רשימת נקודות לבדיקה");
    expect(spotsHtml).toContain("לפי אזור");
  });
});
