import type { MetadataRoute } from "next";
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
import { REGIONS_INDEX, getRegionBySlug, publicRegionPages, spotMatchesRegion } from "@/lib/regions";
import { getSiteUrl } from "@/lib/seo";
import { spotPublicPath } from "@/lib/spot-slug";
import { listSpots } from "@/services/spots";

/** Read spots from the database on each fetch so lastmod is not frozen at deploy. */
export const dynamic = "force-dynamic";

/**
 * Bump when public HTML or JSON-LD changes without a database write.
 * Spot edits newer than this still win, so Google is not told every deploy is a content change.
 * UTC midnight on the change day. A clock time on that day was still in the future
 * for part of the day, and `lastModified` uses this value as the floor for region pages.
 */
const PUBLIC_MARKUP_REVISION = new Date("2026-12-30T00:00:00.000Z");
/**
 * Region page copy changed on this calendar day.
 * If the change ships on a later calendar day, bump this to that day's UTC midnight.
 * Do not use a clock time: it can still be in the future when the sitemap is fetched.
 */
const REGION_PAGES_PUBLISHED = new Date("2026-11-15T00:00:00.000Z");

function lastModified(updatedAt: Date): Date {
  return updatedAt > PUBLIC_MARKUP_REVISION ? updatedAt : PUBLIC_MARKUP_REVISION;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  let spots: {
    slug: string;
    region: string | null;
    lat: number;
    lng: number;
    createdAt: Date;
    updatedAt: Date;
    photoUrl: string | null;
    photos?: { url: string }[];
  }[] = [];

  try {
    spots = await listSpots();
  } catch {
    // Region and home URLs stay listed; spot URLs are omitted when the database is unreachable.
  }

  const spotEntries: MetadataRoute.Sitemap = spots.map((spot) => {
    const cover = spot.photoUrl ?? spot.photos?.[0]?.url;
    const updatedAt = spot.updatedAt ?? spot.createdAt;
    return {
      url: `${baseUrl}${spotPublicPath(spot.slug)}`,
      lastModified: lastModified(updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      ...(cover ? { images: [cover] } : {}),
    };
  });

  const newest = spots.reduce<Date | null>((latest, spot) => {
    const updatedAt = spot.updatedAt ?? spot.createdAt;
    if (!latest || updatedAt > latest) return updatedAt;
    return latest;
  }, null);

  const aboutStamp =
    newest && newest > REGION_PAGES_PUBLISHED ? newest : REGION_PAGES_PUBLISHED;

  const regionEntries: MetadataRoute.Sitemap = publicRegionPages().map((page) => {
    if (page.path === REGIONS_INDEX.path) {
      return {
        url: `${baseUrl}${page.path}`,
        lastModified: lastModified(aboutStamp),
        changeFrequency: "weekly" as const,
        priority: 0.85,
      };
    }

    if (!page.slug) {
      return {
        url: `${baseUrl}${page.path}`,
        lastModified: lastModified(REGION_PAGES_PUBLISHED),
        changeFrequency: "monthly" as const,
        priority: 0.4,
      };
    }

    const region = getRegionBySlug(page.slug);
    const newestInRegion = spots.reduce<Date | null>((latest, spot) => {
      if (!region || !spotMatchesRegion(spot.region, region, spot)) return latest;
      const updatedAt = spot.updatedAt ?? spot.createdAt;
      if (!latest || updatedAt > latest) return updatedAt;
      return latest;
    }, null);
    const stamp =
      newestInRegion && newestInRegion > REGION_PAGES_PUBLISHED
        ? newestInRegion
        : REGION_PAGES_PUBLISHED;

    return {
      url: `${baseUrl}${page.path}`,
      lastModified: lastModified(stamp),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    };
  });

  return [
    {
      url: baseUrl,
      ...(newest ? { lastModified: lastModified(newest) } : {}),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: lastModified(aboutStamp),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}${JERUSALEM_SUNSET_GUIDE.path}`,
      lastModified: lastModified(
        new Date(`${JERUSALEM_SUNSET_GUIDE.datePublished}T00:00:00.000Z`),
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}${NORTH_GOLAN_SUNSET_GUIDE.path}`,
      lastModified: lastModified(
        new Date(`${NORTH_GOLAN_SUNSET_GUIDE.dateModified}T00:00:00.000Z`),
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}${WINTER_COAST_SUNSET_GUIDE.path}`,
      lastModified: lastModified(
        new Date(`${WINTER_COAST_SUNSET_GUIDE.dateModified}T00:00:00.000Z`),
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}${SHFELA_SOUTH_SUNSET_GUIDE.path}`,
      lastModified: lastModified(
        new Date(`${SHFELA_SOUTH_SUNSET_GUIDE.dateModified}T00:00:00.000Z`),
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}${NEGEV_RAMON_SUNSET_GUIDE.path}`,
      lastModified: lastModified(
        new Date(`${NEGEV_RAMON_SUNSET_GUIDE.dateModified}T00:00:00.000Z`),
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}${TEL_AVIV_SUNSET_GUIDE.path}`,
      lastModified: lastModified(
        new Date(`${TEL_AVIV_SUNSET_GUIDE.dateModified}T00:00:00.000Z`),
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}${GUSH_ETZION_SUNSET_GUIDE.path}`,
      lastModified: lastModified(
        new Date(`${GUSH_ETZION_SUNSET_GUIDE.dateModified}T00:00:00.000Z`),
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}${SAMARIA_SUNSET_GUIDE.path}`,
      lastModified: lastModified(
        new Date(`${SAMARIA_SUNSET_GUIDE.dateModified}T00:00:00.000Z`),
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}${GALILEE_WINTER_SUNSET_GUIDE.path}`,
      lastModified: lastModified(
        new Date(`${GALILEE_WINTER_SUNSET_GUIDE.dateModified}T00:00:00.000Z`),
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}${DEAD_SEA_SUNSET_GUIDE.path}`,
      lastModified: lastModified(
        new Date(`${DEAD_SEA_SUNSET_GUIDE.dateModified}T00:00:00.000Z`),
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/llms.txt`,
      lastModified: lastModified(aboutStamp),
      changeFrequency: "daily",
      priority: 0.4,
    },
    ...regionEntries,
    ...spotEntries,
  ];
}
