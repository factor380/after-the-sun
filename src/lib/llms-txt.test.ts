import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { DEAD_SEA_SUNSET_GUIDE } from "@/lib/guides/dead-sea-sunset";
import { GALILEE_WINTER_SUNSET_GUIDE } from "@/lib/guides/galilee-winter-sunset";
import { GUSH_ETZION_SUNSET_GUIDE } from "@/lib/guides/gush-etzion-sunset";
import { JERUSALEM_SUNSET_GUIDE } from "@/lib/guides/jerusalem-sunset";
import { NEGEV_RAMON_SUNSET_GUIDE } from "@/lib/guides/negev-ramon-sunset";
import { NORTH_GOLAN_SUNSET_GUIDE } from "@/lib/guides/north-golan-sunset";
import { SAMARIA_SUNSET_GUIDE } from "@/lib/guides/samaria-sunset";
import { SHFELA_SOUTH_SUNSET_GUIDE } from "@/lib/guides/shfela-south-sunset";
import { TEL_AVIV_SUNSET_GUIDE } from "@/lib/guides/tel-aviv-sunset";
import { WINTER_COAST_SUNSET_GUIDE } from "@/lib/guides/winter-coast-sunset";
import { SUNSET_REGIONS, publicRegionPages } from "@/lib/regions";
import { SITE_DESCRIPTION, SITE_NAME, getSiteUrl } from "@/lib/seo";
import { LLMS_TXT_SUMMARY, buildLlmsTxt, type LlmsSpot } from "@/lib/llms-txt";

vi.mock("@/services/spots", () => ({
  listSpots: vi.fn(),
}));

import { GET, dynamic, revalidate } from "@/app/llms.txt/route";
import { listSpots } from "@/services/spots";

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "ClaudeBot",
];

const PRIVATE_PATHS = [
  "/login",
  "/auth/",
  "/spots/new",
  "/spots/mine",
  "/spots/*/edit",
  "/api/",
];

const LINK_LINE = /^- \[[^\]]+\]\(https:\/\/[^)\s]+\): \S.*$/;

function pageSection(text: string): string {
  const spotsAt = text.indexOf("\n## Spots\n");
  return spotsAt === -1 ? text : text.slice(0, spotsAt);
}

function linkLines(text: string): string[] {
  return text.split("\n").filter((line) => line.startsWith("- "));
}

describe("buildLlmsTxt", () => {
  const text = buildLlmsTxt();

  it("opens with the site name and a Hebrew plus English summary", () => {
    const lines = text.split("\n");

    expect(lines[0]).toBe(`# ${SITE_NAME}`);
    expect(lines[1]).toBe("");
    expect(lines[2]).toBe(`> ${LLMS_TXT_SUMMARY}`);
    expect(lines[2]).toBe(
      "> A Hebrew community map of sunset-viewing spots in Israel.",
    );
    expect(lines[3]).toBe(`> ${SITE_DESCRIPTION}`);
    expect(text.startsWith(`# ${SITE_NAME}\n`)).toBe(true);
    expect(text.indexOf("\n## ")).toBeGreaterThan(text.indexOf(SITE_DESCRIPTION));
  });

  it("links the public pages, all region pages, the guides, and the sitemap", () => {
    const origin = getSiteUrl();
    const pages = pageSection(text);
    const lines = linkLines(pages);

    expect(lines).toHaveLength(2 + publicRegionPages().length + 11);
    expect(SUNSET_REGIONS).toHaveLength(7);
    expect(publicRegionPages()).toHaveLength(SUNSET_REGIONS.length + 1);
    expect(pages).toContain(`](${origin}/regions):`);
    expect(pages).toContain("בישראל השמש שוקעת במערב.");
    expect(lines.every((line) => LINK_LINE.test(line))).toBe(true);

    expect(pages).toContain(`](${origin}):`);
    expect(pages).toContain(`](${origin}/about):`);
    for (const page of publicRegionPages()) {
      expect(pages).toContain(`](${origin}${page.path}):`);
    }
    expect(pages).not.toContain("/regions/judea-samaria");
    expect(pages).toContain(`](${origin}${JERUSALEM_SUNSET_GUIDE.path}):`);
    expect(pages).toContain(`](${origin}${NORTH_GOLAN_SUNSET_GUIDE.path}):`);
    expect(pages).toContain(NORTH_GOLAN_SUNSET_GUIDE.title);
    expect(pages).toContain(NORTH_GOLAN_SUNSET_GUIDE.description);
    expect(pages).toContain(`](${origin}${WINTER_COAST_SUNSET_GUIDE.path}):`);
    expect(pages).toContain(WINTER_COAST_SUNSET_GUIDE.title);
    expect(pages).toContain(WINTER_COAST_SUNSET_GUIDE.description);
    expect(pages).toContain(`](${origin}${SHFELA_SOUTH_SUNSET_GUIDE.path}):`);
    expect(pages).toContain(SHFELA_SOUTH_SUNSET_GUIDE.title);
    expect(pages).toContain(SHFELA_SOUTH_SUNSET_GUIDE.description);
    expect(pages).toContain(`](${origin}${NEGEV_RAMON_SUNSET_GUIDE.path}):`);
    expect(pages).toContain(NEGEV_RAMON_SUNSET_GUIDE.title);
    expect(pages).toContain(NEGEV_RAMON_SUNSET_GUIDE.description);
    expect(pages).toContain(`](${origin}${TEL_AVIV_SUNSET_GUIDE.path}):`);
    expect(pages).toContain(TEL_AVIV_SUNSET_GUIDE.title);
    expect(pages).toContain(TEL_AVIV_SUNSET_GUIDE.description);
    expect(pages).toContain(`](${origin}${GUSH_ETZION_SUNSET_GUIDE.path}):`);
    expect(pages).toContain(GUSH_ETZION_SUNSET_GUIDE.llmsLabel);
    expect(pages).toContain(GUSH_ETZION_SUNSET_GUIDE.llmsNote);
    expect(pages).not.toContain(GUSH_ETZION_SUNSET_GUIDE.title);
    expect(pages).toContain(`](${origin}${SAMARIA_SUNSET_GUIDE.path}):`);
    expect(pages).toContain(SAMARIA_SUNSET_GUIDE.title);
    expect(pages).toContain(SAMARIA_SUNSET_GUIDE.description);
    expect(pages).toContain(`](${origin}${GALILEE_WINTER_SUNSET_GUIDE.path}):`);
    expect(pages).toContain(GALILEE_WINTER_SUNSET_GUIDE.title);
    expect(pages).toContain(GALILEE_WINTER_SUNSET_GUIDE.description);
    expect(pages).toContain(`](${origin}${DEAD_SEA_SUNSET_GUIDE.path}):`);
    expect(pages).toContain(DEAD_SEA_SUNSET_GUIDE.title);
    expect(pages).toContain(DEAD_SEA_SUNSET_GUIDE.description);
    expect(pages).toContain(`](${origin}/sitemap.xml):`);
    expect(pages).toContain("המפה הקהילתית של נקודות השקיעה בישראל.");
    expect(pages).toContain("אלה נקודות השקיעה שסומנו בתל אביב–יפו על המפה.");
    expect(pages).toContain("מדריך לתצפיות שקיעה בירושלים שפונות מערבה, עם קישור לעמוד של כל נקודה.");
  });

  it("lists every region URL the sitemap lists", async () => {
    vi.mocked(listSpots).mockRejectedValue(new Error("database unavailable"));
    const entries = await sitemap();
    const urls = new Set(entries.map((entry) => entry.url));
    const origin = getSiteUrl();

    for (const page of publicRegionPages()) {
      const url = `${origin}${page.path}`;
      expect(urls.has(url), page.path).toBe(true);
      expect(pageSection(text)).toContain(`](${url}):`);
    }

    const index = entries.find((entry) => entry.url === `${origin}/regions`);
    expect(index).toMatchObject({ changeFrequency: "weekly", priority: 0.85 });
    const now = Date.now();
    for (const entry of entries) {
      if (!(entry.lastModified instanceof Date)) continue;
      expect(entry.lastModified.getTime(), entry.url).toBeLessThanOrEqual(now);
    }
    for (const page of publicRegionPages()) {
      const entry = entries.find((item) => item.url === `${origin}${page.path}`);
      expect((entry?.lastModified as Date).toISOString(), page.path).toBe(
        "2026-12-27T00:00:00.000Z",
      );
    }
    expect(entries.some((entry) => entry.url === `${origin}/regions/judea-samaria`)).toBe(
      false,
    );
  });

  it("does not state a fixed spot count or link private pages", () => {
    expect(text).not.toMatch(/\d/);
    expect(text).not.toContain("/spots/new");
    expect(text).not.toContain("/login");
    expect(text).not.toContain("/api/");
    expect(text).not.toContain("## Spots");
  });

  it("lists published spots with their page URLs and a one-line note", () => {
    const spots: LlmsSpot[] = [
      {
        id: "spot-coast",
        slug: "spot-coast",
        name: "חוף הילטון",
        description: "תצפית פתוחה לים.\nשורה שנייה",
        region: "תל אביב",
      },
      {
        id: "spot-hill",
        slug: "spot-hill",
        name: "הר] הצופים",
        description: "",
        region: "ירושלים",
      },
    ];

    const body = buildLlmsTxt(spots);
    const origin = getSiteUrl();
    const spotLines = linkLines(body.slice(body.indexOf("## Spots")));

    expect(spotLines).toEqual([
      `- [חוף הילטון](${origin}/spots/spot-coast): תל אביב. תצפית פתוחה לים. שורה שנייה`,
      `- [הר הצופים](${origin}/spots/spot-hill): נקודת שקיעה בירושלים.`,
    ]);
    expect(spotLines.every((line) => LINK_LINE.test(line))).toBe(true);
    expect(body).not.toMatch(/\d+\s+נקודות/);
    expect(body).not.toMatch(/\b\d+\s+spots\b/i);
  });

  it("drops an id that could escape the link, and keeps a long note on one line", () => {
    const long = "נוף ".repeat(80);
    const body = buildLlmsTxt([
      {
        id: "spot-bad",
        slug: "../admin",
        name: "לא בטוח",
        description: "לא אמור להופיע",
        region: null,
      },
      {
        id: "spot-long",
        slug: "spot-long",
        name: "תצפית ארוכה",
        description: long,
        region: null,
      },
    ]);

    expect(body).not.toContain("../admin");
    expect(body).not.toContain("לא בטוח");
    const line = linkLines(body.slice(body.indexOf("## Spots")))[0];
    expect(line).toContain("/spots/spot-long");
    expect(line.endsWith("…")).toBe(true);
    expect(line).not.toContain("\n");
  });
});

describe("GET /llms.txt", () => {
  beforeEach(() => {
    vi.mocked(listSpots).mockReset();
    vi.unstubAllEnvs();
  });

  it("serves text/plain and refreshes on the public page interval", async () => {
    vi.mocked(listSpots).mockResolvedValue([
      {
        id: "spot-1",
        slug: "spot-1",
        name: "חוף אמת המים",
        description: "קשתות רומיות פוגשות את הים.",
        region: "קיסריה",
        lat: 32.5,
        lng: 34.8,
        photoUrl: null,
        createdById: "user-1",
        createdAt: new Date("2026-10-01T00:00:00.000Z"),
        updatedAt: new Date("2026-10-01T00:00:00.000Z"),
        photos: [],
        _count: { photos: 0 },
      },
    ] as unknown as Awaited<ReturnType<typeof listSpots>>);

    const response = await GET();

    expect(dynamic).toBe("force-static");
    expect(revalidate).toBe(600);
    expect(response.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    const body = await response.text();
    expect(body).toContain(`](${getSiteUrl()}/spots/spot-1):`);
    expect(body).toContain("קשתות רומיות פוגשות את הים.");
  });

  it("falls back to the page list when the database is unavailable at build", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PHASE", PHASE_PRODUCTION_BUILD);
    vi.mocked(listSpots).mockRejectedValue(new Error("database unavailable"));

    const response = await GET();
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect(body).toContain(`](${getSiteUrl()}/about):`);
    expect(body).not.toContain("## Spots");
    expect(body).not.toMatch(/\d/);
  });

  it("does not replace a cached file when the database fails in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PHASE", "");
    vi.mocked(listSpots).mockRejectedValue(new Error("database unavailable"));

    await expect(GET()).rejects.toThrow("database unavailable");
  });
});

describe("canonical domain", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("points sitemap, robots, and llms.txt at after-the-sun.com", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "after-the-sun.vercel.app");
    vi.stubEnv("VERCEL_URL", "after-the-sun-abc123-factor380.vercel.app");
    vi.mocked(listSpots).mockResolvedValue([]);

    const origin = "https://after-the-sun.com";
    expect(getSiteUrl()).toBe(origin);

    const robotsResult = robots();
    expect(robotsResult.sitemap).toBe(`${origin}/sitemap.xml`);
    expect(robotsResult.host).toBe(origin);

    const entries = await sitemap();
    expect(entries.length).toBeGreaterThan(0);
    for (const entry of entries) {
      expect(entry.url.startsWith(`${origin}/`) || entry.url === origin, entry.url).toBe(
        true,
      );
      expect(entry.url).not.toContain("vercel.app");
      expect(entry.url).not.toContain("localhost");
    }
    expect(entries.map((entry) => entry.url)).toEqual(
      expect.arrayContaining([
        origin,
        `${origin}/about`,
        `${origin}/regions`,
        `${origin}/llms.txt`,
        `${origin}${JERUSALEM_SUNSET_GUIDE.path}`,
        `${origin}${NORTH_GOLAN_SUNSET_GUIDE.path}`,
        `${origin}${WINTER_COAST_SUNSET_GUIDE.path}`,
        `${origin}${SHFELA_SOUTH_SUNSET_GUIDE.path}`,
        `${origin}${NEGEV_RAMON_SUNSET_GUIDE.path}`,
        `${origin}${TEL_AVIV_SUNSET_GUIDE.path}`,
        `${origin}${GUSH_ETZION_SUNSET_GUIDE.path}`,
        `${origin}${SAMARIA_SUNSET_GUIDE.path}`,
        `${origin}${GALILEE_WINTER_SUNSET_GUIDE.path}`,
        `${origin}${DEAD_SEA_SUNSET_GUIDE.path}`,
      ]),
    );

    const body = buildLlmsTxt([
      {
        id: "spot-1",
        slug: "spot-1",
        name: "חוף אמת המים",
        description: "קשתות רומיות פוגשות את הים.",
        region: "קיסריה",
      },
    ]);
    const urls = [...body.matchAll(/\]\((https:\/\/[^)\s]+)\)/g)].map((match) => match[1]);
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      expect(url === origin || url.startsWith(`${origin}/`), url).toBe(true);
      expect(url).not.toContain("vercel.app");
    }
    expect(urls).toEqual(
      expect.arrayContaining([
        origin,
        `${origin}/about`,
        `${origin}/regions`,
        `${origin}/sitemap.xml`,
        `${origin}/spots/spot-1`,
      ]),
    );
  });
});

describe("robots.txt", () => {
  it("allows AI crawlers and does not block llms.txt", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];

    for (const agent of ["*", ...AI_CRAWLERS]) {
      const rule = rules.find((entry) => {
        const agents = Array.isArray(entry.userAgent)
          ? entry.userAgent
          : [entry.userAgent];
        return agents.includes(agent);
      });
      expect(rule, agent).toBeDefined();
      const allow = [rule?.allow].flat().filter((value) => value !== undefined);
      const disallow = [rule?.disallow].flat().filter((value) => value !== undefined);
      expect(allow).toEqual(expect.arrayContaining(["/", "/llms.txt"]));
      expect(disallow).toEqual(expect.arrayContaining(PRIVATE_PATHS));
      expect(disallow).not.toContain("/llms.txt");
      expect(disallow).not.toContain("/");
    }
  });
});
