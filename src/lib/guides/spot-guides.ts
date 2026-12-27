import { DRAWER_GUIDES } from "@/components/home/drawer-guides";
import {
  DEAD_SEA_SUNSET_BRIEFS,
  DEAD_SEA_SUNSET_GUIDE,
  DEAD_SEA_SUNSET_PLACES,
} from "@/lib/guides/dead-sea-sunset";
import {
  GALILEE_WINTER_SUNSET_BRIEF,
  GALILEE_WINTER_SUNSET_GUIDE,
  GALILEE_WINTER_SUNSET_PLACES,
} from "@/lib/guides/galilee-winter-sunset";
import {
  GUSH_ETZION_NEARBY,
  GUSH_ETZION_SUNSET_GUIDE,
  GUSH_ETZION_SUNSET_PLACES,
} from "@/lib/guides/gush-etzion-sunset";
import {
  JERUSALEM_SUNSET_GUIDE,
  JERUSALEM_SUNSET_PLACES,
} from "@/lib/guides/jerusalem-sunset";
import {
  NEGEV_RAMON_MORE_SPOTS,
  NEGEV_RAMON_SUNSET_GUIDE,
  NEGEV_RAMON_SUNSET_PLACES,
} from "@/lib/guides/negev-ramon-sunset";
import {
  NORTH_GOLAN_SUNSET_GUIDE,
  NORTH_GOLAN_SUNSET_PLACES,
} from "@/lib/guides/north-golan-sunset";
import {
  SAMARIA_SUNSET_BRIEF,
  SAMARIA_SUNSET_GUIDE,
  SAMARIA_SUNSET_PLACES,
} from "@/lib/guides/samaria-sunset";
import {
  ASHKELON_NOTE,
  SHFELA_SOUTH_SUNSET_GUIDE,
  SHFELA_SOUTH_SUNSET_PLACES,
  type CopyPart,
} from "@/lib/guides/shfela-south-sunset";
import {
  TEL_AVIV_NEARBY_SPOTS,
  TEL_AVIV_SUNSET_GUIDE,
  TEL_AVIV_SUNSET_PLACES,
} from "@/lib/guides/tel-aviv-sunset";
import {
  WINTER_COAST_SUNSET_GUIDE,
  WINTER_COAST_SUNSET_PLACES,
} from "@/lib/guides/winter-coast-sunset";
import { regionForSpot } from "@/lib/regions";
import { spotPublicPath } from "@/lib/spot-slug";

export type SpotGuideLink = { href: string; label: string };

/** Rule A: covered guides, first match wins, at most two. */
const GUIDE_PRIORITY = [
  TEL_AVIV_SUNSET_GUIDE.path,
  JERUSALEM_SUNSET_GUIDE.path,
  GUSH_ETZION_SUNSET_GUIDE.path,
  DEAD_SEA_SUNSET_GUIDE.path,
  SAMARIA_SUNSET_GUIDE.path,
  NORTH_GOLAN_SUNSET_GUIDE.path,
  GALILEE_WINTER_SUNSET_GUIDE.path,
  NEGEV_RAMON_SUNSET_GUIDE.path,
  SHFELA_SOUTH_SUNSET_GUIDE.path,
  WINTER_COAST_SUNSET_GUIDE.path,
] as const;

/** Rule B: region fallback when the spot is in no guide. */
const REGION_GUIDE_PATHS: Readonly<Record<string, readonly string[]>> = {
  "tel-aviv": [TEL_AVIV_SUNSET_GUIDE.path, WINTER_COAST_SUNSET_GUIDE.path],
  jerusalem: [JERUSALEM_SUNSET_GUIDE.path],
  "haifa-north": [NORTH_GOLAN_SUNSET_GUIDE.path],
  "south-shfela": [SHFELA_SOUTH_SUNSET_GUIDE.path, NEGEV_RAMON_SUNSET_GUIDE.path],
  judea: [GUSH_ETZION_SUNSET_GUIDE.path],
  samaria: [SAMARIA_SUNSET_GUIDE.path],
  "sharon-coast": [WINTER_COAST_SUNSET_GUIDE.path],
};

const LABEL_BY_HREF = new Map<string, string>(
  DRAWER_GUIDES.map((guide) => [guide.href, guide.label]),
);

const COVERED_PATHS = new Map<string, ReadonlySet<string>>([
  [TEL_AVIV_SUNSET_GUIDE.path, pathSet([...TEL_AVIV_SUNSET_PLACES, ...TEL_AVIV_NEARBY_SPOTS])],
  [JERUSALEM_SUNSET_GUIDE.path, pathSet(JERUSALEM_SUNSET_PLACES)],
  [GUSH_ETZION_SUNSET_GUIDE.path, pathSet([...GUSH_ETZION_SUNSET_PLACES, ...GUSH_ETZION_NEARBY])],
  [
    DEAD_SEA_SUNSET_GUIDE.path,
    pathSet([...DEAD_SEA_SUNSET_PLACES, ...DEAD_SEA_SUNSET_BRIEFS]),
  ],
  [SAMARIA_SUNSET_GUIDE.path, pathSet([...SAMARIA_SUNSET_PLACES, SAMARIA_SUNSET_BRIEF])],
  [NORTH_GOLAN_SUNSET_GUIDE.path, pathSet(NORTH_GOLAN_SUNSET_PLACES)],
  [
    GALILEE_WINTER_SUNSET_GUIDE.path,
    pathSet([...GALILEE_WINTER_SUNSET_PLACES, GALILEE_WINTER_SUNSET_BRIEF]),
  ],
  [
    NEGEV_RAMON_SUNSET_GUIDE.path,
    pathSet([...NEGEV_RAMON_SUNSET_PLACES, ...NEGEV_RAMON_MORE_SPOTS]),
  ],
  [
    SHFELA_SOUTH_SUNSET_GUIDE.path,
    pathSet([...SHFELA_SOUTH_SUNSET_PLACES, ...spotLinksFromCopy(ASHKELON_NOTE.paragraphs)]),
  ],
  [WINTER_COAST_SUNSET_GUIDE.path, pathSet(WINTER_COAST_SUNSET_PLACES)],
]);

/**
 * Sunset guides to show on a spot page. Covered spots keep the first two
 * matching guides in `GUIDE_PRIORITY`. Uncovered spots use the region list.
 */
export function guidesForSpot(spot: {
  slug: string;
  region?: string | null;
  lat?: number | null;
  lng?: number | null;
}): SpotGuideLink[] {
  const path = spotPublicPath(spot.slug);
  const covered = GUIDE_PRIORITY.filter((href) => COVERED_PATHS.get(href)?.has(path));
  if (covered.length > 0) return linksFor(covered);

  const region = regionForSpot(spot);
  if (!region) return [];
  return linksFor(REGION_GUIDE_PATHS[region.slug] ?? []);
}

function linksFor(hrefs: readonly string[]): SpotGuideLink[] {
  const unique: string[] = [];
  for (const href of hrefs) {
    if (!unique.includes(href)) unique.push(href);
    if (unique.length === 2) break;
  }
  return unique.map((href) => {
    const label = LABEL_BY_HREF.get(href);
    if (!label) throw new Error(`Missing drawer label for ${href}`);
    return { href, label };
  });
}

function pathSet(places: readonly { path: string }[]): ReadonlySet<string> {
  return new Set(places.map((place) => place.path));
}

function spotLinksFromCopy(
  paragraphs: readonly (readonly CopyPart[])[],
): { path: string }[] {
  const spots: { path: string }[] = [];
  for (const paragraph of paragraphs) {
    for (const part of paragraph) {
      if (typeof part === "string") continue;
      if (part.href.startsWith("/spots/")) spots.push({ path: part.href });
    }
  }
  return spots;
}
