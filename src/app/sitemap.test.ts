import { beforeEach, describe, expect, it, vi } from "vitest";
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
import { publicRegionPages } from "@/lib/regions";
import { getSiteUrl } from "@/lib/seo";
import { spotPublicPath } from "@/lib/spot-slug";

vi.mock("@/services/spots", () => ({
  listSpots: vi.fn(),
}));

import { listSpots } from "@/services/spots";

/** UTC midnight on the red-sunset widget change day. */
const PUBLIC_MARKUP_REVISION = "2026-12-30T00:00:00.000Z";

const GUIDE_PATHS = [
  JERUSALEM_SUNSET_GUIDE.path,
  NORTH_GOLAN_SUNSET_GUIDE.path,
  WINTER_COAST_SUNSET_GUIDE.path,
  SHFELA_SOUTH_SUNSET_GUIDE.path,
  NEGEV_RAMON_SUNSET_GUIDE.path,
  TEL_AVIV_SUNSET_GUIDE.path,
  GUSH_ETZION_SUNSET_GUIDE.path,
  SAMARIA_SUNSET_GUIDE.path,
  GALILEE_WINTER_SUNSET_GUIDE.path,
  DEAD_SEA_SUNSET_GUIDE.path,
];

function lastmod(entry: { lastModified?: string | Date } | undefined): string {
  expect(entry?.lastModified).toBeInstanceOf(Date);
  return (entry?.lastModified as Date).toISOString();
}

describe("sitemap lastmod", () => {
  beforeEach(() => {
    vi.mocked(listSpots).mockReset();
  });

  it("floors spot, guide, and region lastmod at the public markup revision", async () => {
    vi.mocked(listSpots).mockResolvedValue([
      {
        id: "spot-old",
        slug: "hof-hilton",
        name: "חוף הילטון",
        description: "תצפית פתוחה לים.",
        region: "תל אביב",
        lat: 32.09,
        lng: 34.77,
        photoUrl: null,
        createdById: "user-1",
        createdAt: new Date("2026-10-01T00:00:00.000Z"),
        updatedAt: new Date("2026-10-01T00:00:00.000Z"),
        photos: [],
        _count: { photos: 0 },
      },
    ] as unknown as Awaited<ReturnType<typeof listSpots>>);

    const entries = await sitemap();
    const origin = getSiteUrl();
    const byUrl = new Map(entries.map((entry) => [entry.url, entry]));

    expect(lastmod(byUrl.get(`${origin}${spotPublicPath("hof-hilton")}`))).toBe(
      PUBLIC_MARKUP_REVISION,
    );

    for (const path of GUIDE_PATHS) {
      expect(lastmod(byUrl.get(`${origin}${path}`)), path).toBe(PUBLIC_MARKUP_REVISION);
    }

    for (const page of publicRegionPages()) {
      expect(lastmod(byUrl.get(`${origin}${page.path}`)), page.path).toBe(
        PUBLIC_MARKUP_REVISION,
      );
    }

    expect(lastmod(byUrl.get(origin))).toBe(PUBLIC_MARKUP_REVISION);
    expect(lastmod(byUrl.get(`${origin}/about`))).toBe(PUBLIC_MARKUP_REVISION);
    expect(lastmod(byUrl.get(`${origin}/llms.txt`))).toBe(PUBLIC_MARKUP_REVISION);
  });

  it("keeps a spot edit newer than the markup revision", async () => {
    const editedAt = new Date("2026-12-30T12:00:00.000Z");
    vi.mocked(listSpots).mockResolvedValue([
      {
        id: "spot-new",
        slug: "hof-hilton",
        name: "חוף הילטון",
        description: "תצפית פתוחה לים.",
        region: "תל אביב",
        lat: 32.09,
        lng: 34.77,
        photoUrl: null,
        createdById: "user-1",
        createdAt: new Date("2026-10-01T00:00:00.000Z"),
        updatedAt: editedAt,
        photos: [],
        _count: { photos: 0 },
      },
    ] as unknown as Awaited<ReturnType<typeof listSpots>>);

    const entries = await sitemap();
    const origin = getSiteUrl();
    const byUrl = new Map(entries.map((entry) => [entry.url, entry]));

    expect(lastmod(byUrl.get(`${origin}${spotPublicPath("hof-hilton")}`))).toBe(
      editedAt.toISOString(),
    );
    expect(lastmod(byUrl.get(origin))).toBe(editedAt.toISOString());
    expect(lastmod(byUrl.get(`${origin}/regions/tel-aviv`))).toBe(editedAt.toISOString());
    expect(lastmod(byUrl.get(`${origin}/guides/jerusalem-sunset`))).toBe(
      PUBLIC_MARKUP_REVISION,
    );
  });
});
