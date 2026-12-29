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
import { SITE_DESCRIPTION, SITE_NAME, absoluteUrl, truncateMeta } from "@/lib/seo";
import { isSpotSlug, spotPublicPath } from "@/lib/spot-slug";

/**
 * English opening line of the blockquote. Hebrew site description follows it.
 * Keep this free of a spot count.
 */
export const LLMS_TXT_SUMMARY =
  "A Hebrew community map of sunset-viewing spots in Israel.";

const NOTE_MAX = 180;

export type LlmsSpot = {
  id: string;
  slug: string;
  name: string;
  description: string;
  region: string | null;
};

type PageLink = {
  label: string;
  path: string;
  note: string;
};

function oneLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, " ").replace(/\s+/g, " ").trim();
}

function firstSentence(value: string): string {
  const line = oneLine(value);
  const end = line.search(/[.!?…](?=\s|$)/);
  if (end === -1) return line;
  return line.slice(0, end + 1).trim();
}

function linkLabel(value: string): string {
  const cleaned = oneLine(value).replace(/[\[\]]/g, "");
  return cleaned || "נקודת שקיעה";
}

function markdownLink(label: string, path: string, note: string): string {
  const safeNote = oneLine(note);
  return `- [${linkLabel(label)}](${absoluteUrl(path)}): ${safeNote}`;
}

function pageLinks(): PageLink[] {
  return [
    {
      label: "מפת נקודות השקיעה",
      path: "/",
      note: "המפה הקהילתית של נקודות השקיעה בישראל.",
    },
    {
      label: "אודות",
      path: "/about",
      note: "על המיזם ואיך משתפים נקודת שקיעה.",
    },
    ...publicRegionPages().map((page) => ({
      label: page.title,
      path: page.path,
      note: firstSentence(page.description),
    })),
    {
      label: "איפה רואים שקיעה בירושלים?",
      path: JERUSALEM_SUNSET_GUIDE.path,
      note: "מדריך לתצפיות שקיעה בירושלים שפונות מערבה, עם קישור לעמוד של כל נקודה.",
    },
    {
      label: NORTH_GOLAN_SUNSET_GUIDE.title,
      path: NORTH_GOLAN_SUNSET_GUIDE.path,
      note: NORTH_GOLAN_SUNSET_GUIDE.description,
    },
    {
      label: WINTER_COAST_SUNSET_GUIDE.title,
      path: WINTER_COAST_SUNSET_GUIDE.path,
      note: WINTER_COAST_SUNSET_GUIDE.description,
    },
    {
      label: SHFELA_SOUTH_SUNSET_GUIDE.title,
      path: SHFELA_SOUTH_SUNSET_GUIDE.path,
      note: SHFELA_SOUTH_SUNSET_GUIDE.description,
    },
    {
      label: NEGEV_RAMON_SUNSET_GUIDE.title,
      path: NEGEV_RAMON_SUNSET_GUIDE.path,
      note: NEGEV_RAMON_SUNSET_GUIDE.description,
    },
    {
      label: TEL_AVIV_SUNSET_GUIDE.title,
      path: TEL_AVIV_SUNSET_GUIDE.path,
      note: TEL_AVIV_SUNSET_GUIDE.description,
    },
    {
      label: GUSH_ETZION_SUNSET_GUIDE.llmsLabel,
      path: GUSH_ETZION_SUNSET_GUIDE.path,
      note: GUSH_ETZION_SUNSET_GUIDE.llmsNote,
    },
    {
      label: SAMARIA_SUNSET_GUIDE.title,
      path: SAMARIA_SUNSET_GUIDE.path,
      note: SAMARIA_SUNSET_GUIDE.description,
    },
    {
      label: GALILEE_WINTER_SUNSET_GUIDE.title,
      path: GALILEE_WINTER_SUNSET_GUIDE.path,
      note: GALILEE_WINTER_SUNSET_GUIDE.description,
    },
    {
      label: DEAD_SEA_SUNSET_GUIDE.title,
      path: DEAD_SEA_SUNSET_GUIDE.path,
      note: DEAD_SEA_SUNSET_GUIDE.description,
    },
    {
      label: "Sitemap",
      path: "/sitemap.xml",
      note: "מפת האתר של העמודים הציבוריים ונקודות השקיעה.",
    },
  ];
}

function spotNote(spot: LlmsSpot): string {
  const description = oneLine(spot.description);
  const region = oneLine(spot.region ?? "");
  const combined = description
    ? region
      ? `${region}. ${description}`
      : description
    : region
      ? `נקודת שקיעה ב${region}.`
      : "נקודת שקיעה בישראל.";
  return truncateMeta(combined, NOTE_MAX);
}

/** llmstxt.org document. Omits the spot list when `spots` is empty. */
export function buildLlmsTxt(spots: readonly LlmsSpot[] = []): string {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${LLMS_TXT_SUMMARY}`,
    `> ${SITE_DESCRIPTION}`,
    "",
    "## Pages",
    "",
    ...pageLinks().map((page) => markdownLink(page.label, page.path, page.note)),
  ];

  const published = spots.filter((spot) => isSpotSlug(spot.slug));
  if (published.length > 0) {
    lines.push("", "## Spots", "");
    for (const spot of published) {
      lines.push(markdownLink(spot.name, spotPublicPath(spot.slug), spotNote(spot)));
    }
  }

  lines.push("");
  return lines.join("\n");
}
