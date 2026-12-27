/**
 * Public region landing pages.
 *
 * Spots store a free-text `region` (often a city or area, such as "תל אביב–יפו").
 * A spot is listed on the first region whose matchers hit that text. When the
 * label is empty or matches nothing, `regionForSpot` can still place the point
 * with a bounding box. A label that matches always wins over the box.
 */

export type SunsetRegion = {
  slug: string;
  /** Short Hebrew name for nav links and the eyebrow. */
  name: string;
  /** Document title and H1. The layout template appends the site name. */
  title: string;
  /** Search title. When set, metadata uses this and the H1 keeps `title`. */
  seoTitle?: string;
  description: string;
  /** Short intro. Describes how the list is built; no extra claims. */
  intro: string;
  /**
   * Hebrew phrases matched against the spot's region field.
   * A single word also matches the same word with a leading ה.
   */
  matchers: readonly string[];
};

export const SUNSET_REGIONS: readonly SunsetRegion[] = [
  {
    slug: "tel-aviv",
    name: "תל אביב–יפו",
    title: "נקודות שקיעה בתל אביב–יפו",
    description:
      "איפה לראות שקיעה בתל אביב–יפו? חוף הילטון, חוף גורדון ונמל יפו, עם קישור לעמוד של כל נקודה ולמדריכי השקיעה של תל אביב ושל חוף הים בחורף.",
    intro:
      "אלה נקודות השקיעה שסומנו בתל אביב–יפו על המפה. נקודה מופיעה כאן כשהאזור שנכתב בה כולל את תל אביב או יפו.",
    matchers: ["תל אביב", "יפו"],
  },
  {
    slug: "jerusalem",
    name: "ירושלים",
    title: "נקודות שקיעה בירושלים",
    description:
      "נקודות שקיעה בירושלים על המפה הקהילתית After the Sun. מקומות שסומנו בעיר, עם קישור לעמוד של כל נקודה.",
    intro:
      "אלה נקודות השקיעה שסומנו בירושלים על המפה. נקודה מופיעה כאן כשהאזור שנכתב בה כולל את ירושלים.",
    matchers: ["ירושלים"],
  },
  {
    slug: "haifa-north",
    name: "חיפה והצפון",
    title: "נקודות שקיעה בחיפה ובצפון",
    seoTitle: "שקיעה בצפון ובחיפה: נקודות שקיעה באזור",
    description:
      "איפה לראות שקיעה בצפון? נקודות שקיעה בחיפה, בגליל, בגלבוע, בעמקים, בכנרת ובגולן, כולל מצפור גיא, סטלה מאריס וחוף אכזיב, עם קישור לכל נקודה.",
    intro:
      "אלה נקודות השקיעה שסומנו בחיפה או בצפון על המפה. נקודה מופיעה כאן כשהאזור שנכתב בה מציין חיפה, גליל, גלבוע, העמקים, כנרת, גולן, או יישוב צפוני אחר.",
    matchers: [
      "חיפה",
      "גליל",
      "כנרת",
      "גולן",
      "עכו",
      "נהריה",
      "נהרייה",
      "צפת",
      "טבריה",
      "ראש הנקרה",
      "קריית שמונה",
      "קרית שמונה",
      // Carmel coast (חוף הכרמל, חוף דור), not the southern coastal plain.
      "כרמל",
      "דור",
      // Broad word only. "צפון הנגב" and "צפון השומרון" match the place first.
      "צפון",
      "גלבוע",
      "עמק יזרעאל",
      "עמק המעיינות",
      "בית שאן",
      "עפולה",
      // "רמת הגולן" already matches "גולן".
      "חרמון",
    ],
  },
  {
    slug: "south-shfela",
    name: "הדרום והשפלה",
    title: "נקודות שקיעה בדרום ובשפלה",
    description:
      "נקודות שקיעה בדרום, בשפלה, בנגב, באילת ובים המלח על המפה הקהילתית After the Sun. רשימה עם קישור לכל נקודה.",
    intro:
      "אלה נקודות השקיעה שסומנו בדרום או בשפלה על המפה. נקודה מופיעה כאן כשהאזור שנכתב בה מציין דרום, שפלה, נגב, אילת, אשקלון, דימונה, או יישוב אחר באזור.",
    // "מישור החוף" / "חוף הדרומי" keep the southern coastal plain here.
    // A bare "חוף" is not a matcher: Sharon and Carmel coasts name their own places.
    // Yehuda is tested first (see regionsInMatchOrder) so "דרום הר חברון" is not caught by "דרום".
    // מטה יהודה, שפלת יהודה, and הרי יהודה are the foothills and hills west of Jerusalem
    // (with בית שמש), not the Judea settlements page.
    matchers: [
      "דרום",
      "שפלה",
      "אילת",
      "אשקלון",
      "אשדוד",
      "באר שבע",
      "נגב",
      "ערבה",
      "מצפה רמון",
      "ים המלח",
      "קריית גת",
      "קרית גת",
      "שפירא",
      "רחובות",
      "בית שמש",
      "מודיעין",
      "לכיש",
      "מישור החוף",
      "חוף הדרומי",
      "מטה יהודה",
      "שפלת יהודה",
      "הרי יהודה",
      "דימונה",
      "עוטף עזה",
      // תצפית בגמזו is stored as "מרכז". Gimzo is next to Modiin, which is
      // already on this page. "מרכז שומרון" and "מרכז השרון" match the place
      // name before this broad word.
      "מרכז",
      // The stored label is the place name. KKL places יער יתיר in the northern Negev.
      "יער יתיר",
    ],
  },
  {
    slug: "judea",
    name: "יהודה",
    title: "נקודות שקיעה ביהודה",
    description:
      "נקודות שקיעה ביהודה, בגוש עציון ובהר חברון על המפה הקהילתית After the Sun. רשימה עם קישור לכל נקודה.",
    intro:
      "אלה נקודות השקיעה שסומנו ביהודה על המפה. נקודה מופיעה כאן כשהאזור שנכתב בה מציין גוש עציון, הר חברון, אפרת, תקוע, עתניאל, או יישוב אחר ביהודה.",
    matchers: [
      "גוש עציון",
      "עציון",
      "נווה דניאל",
      "בת עין",
      "כרמי צור",
      "כפר עציון",
      "אפרת",
      "תקוע",
      "דרום הר חברון",
      "הר חברון",
      "עתניאל",
      "קריית ארבע",
      "קרית ארבע",
      "יהודה",
    ],
  },
  {
    slug: "samaria",
    name: "שומרון ובנימין",
    title: "נקודות שקיעה בשומרון ובבנימין",
    description:
      "נקודות שקיעה בשומרון ובבנימין על המפה הקהילתית After the Sun. רשימה עם קישור לכל נקודה.",
    intro:
      "אלה נקודות השקיעה שסומנו בשומרון או בבנימין על המפה. נקודה מופיעה כאן כשהאזור שנכתב בה מציין שומרון, בנימין, אריאל, עפרה, אלקנה, או יישוב אחר באזור.",
    matchers: [
      "שומרון",
      "בנימין",
      "עפרה",
      "אלקנה",
      "אריאל",
      "מרכז שומרון",
      "קרני שומרון",
      "בית אל",
    ],
  },
  {
    slug: "sharon-coast",
    name: "השרון והחוף",
    title: "נקודות שקיעה בשרון ובחוף",
    description:
      "נקודות שקיעה בנתניה, בהרצליה, בקיסריה ובעמק חפר על המפה הקהילתית After the Sun. רשימה עם קישור לכל נקודה.",
    intro:
      "אלה נקודות השקיעה שסומנו בשרון או בחוף הסמוך על המפה. נקודה מופיעה כאן כשהאזור שנכתב בה מציין נתניה, הרצליה, קיסריה, עמק חפר, רמות מנשה, או יישוב אחר בשרון.",
    matchers: [
      "נתניה",
      "הרצליה",
      "הרצלייה",
      "קיסריה",
      "עמק חפר",
      "שרון",
      "רמות מנשה",
      "דליה",
      "כפר סבא",
      "רעננה",
      "חדרה",
      "זכרון",
      // Even Yehuda is a Sharon town; "פולג" is the Netanya beach.
      "אבן יהודה",
      "פולג",
    ],
  },
];

const PLACE_SEPARATORS = /[\s\-–—−־/|,·•]+/u;

/**
 * "יהודה" still means the Judea page, except after a word that names a different
 * place: Even Yehuda (Sharon), or the Mateh Yehuda / Shephelah / Judean hills
 * labels that belong with Beit Shemesh on the south page.
 */
const SINGLE_WORD_PREVIOUS_BLOCK: Readonly<Record<string, ReadonlySet<string>>> = {
  יהודה: new Set(["אבן", "מטה", "שפלת", "הרי"]),
};

/**
 * Former combined hub. Spots stay on יהודה or שומרון.
 * `next.config.ts` redirects this path to `/regions`. It is not a public page.
 */
export const LEGACY_JUDEA_SAMARIA_PATH = "/regions/judea-samaria";

/**
 * Index of every sunset region. Not a spot-matching page: it links to each
 * `/regions/<slug>` entry in `SUNSET_REGIONS`.
 */
export const REGIONS_INDEX = {
  path: "/regions",
  title: "איפה רואים שקיעה בישראל לפי אזור",
  description:
    "בישראל השמש שוקעת במערב. בחרו אזור לשקיעה: תל אביב–יפו, ירושלים, חיפה והצפון, השרון והחוף, יהודה, שומרון ובנימין, והדרום והשפלה, עם הנקודות שסומנו בכל אזור.",
  intro:
    "כדי לראות שקיעה בישראל, בחרו אזור. כל עמוד מרכז את נקודות השקיעה שסומנו שם על המפה: חוף בתל אביב–יפו, תצפיות בירושלים, חיפה והצפון, השרון והחוף, יהודה, שומרון ובנימין, והדרום והשפלה.",
} as const;

export type PublicRegionPage = {
  path: string;
  /** Spot-matching region. Null for the index. */
  slug: string | null;
  title: string;
  description: string;
};

/** Every public region URL, including the index. Sitemap and llms.txt both use this list. */
export function publicRegionPages(): PublicRegionPage[] {
  return [
    {
      path: REGIONS_INDEX.path,
      slug: null,
      title: REGIONS_INDEX.title,
      description: REGIONS_INDEX.description,
    },
    ...SUNSET_REGIONS.map((region) => ({
      path: regionPath(region.slug),
      slug: region.slug,
      title: region.title,
      description: region.intro,
    })),
  ];
}

export function regionPath(slug: string): string {
  return `/regions/${slug}`;
}

/** Hebrew spot count for the regions index. */
export function regionSpotCountLabel(count: number): string {
  if (count <= 0) return "אין נקודות עדיין";
  if (count === 1) return "נקודה אחת";
  if (count === 2) return "שתי נקודות";
  return `${count} נקודות`;
}

export function getRegionBySlug(slug: string): SunsetRegion | undefined {
  return SUNSET_REGIONS.find((region) => region.slug === slug);
}

/**
 * Drawer and page order follow `SUNSET_REGIONS`. Yehuda, Shomron, and the
 * Sharon are tested before Haifa and the south page so two specific names in
 * one label keep a stable winner: "יהודה ושומרון" stays on Yehuda, and
 * "דרום הר חברון" hits "הר חברון" before any later page.
 * Broad direction words are not decided here. `matchingRegion` tries every
 * specific place first, then צפון / מרכז / דרום.
 */
function regionsInMatchOrder(): SunsetRegion[] {
  const ahead = new Set(["judea", "samaria", "sharon-coast"]);
  const early = SUNSET_REGIONS.filter((region) => ahead.has(region.slug));
  const rest = SUNSET_REGIONS.filter((region) => !ahead.has(region.slug));
  const insertAt = rest.findIndex(
    (region) => region.slug === "haifa-north" || region.slug === "south-shfela",
  );
  if (insertAt < 0) return [...rest, ...early];
  return [...rest.slice(0, insertAt), ...early, ...rest.slice(insertAt)];
}

/**
 * A label that is only "צפון", "מרכז", or "דרום" (or the same word with ה).
 * Specific places such as נגב, ים המלח, שרון, שומרון, and יהודה are tested
 * first, so "צפון הנגב" is not taken by the broad "צפון" matcher.
 */
const BROAD_DIRECTION_WORDS = new Set(["צפון", "מרכז", "דרום"]);

function isBroadDirectionMatcher(matcher: string): boolean {
  const parts = placeTokens(matcher);
  return parts.length === 1 && BROAD_DIRECTION_WORDS.has(parts[0] ?? "");
}

function findRegion(tokens: string[], broad: boolean): SunsetRegion | undefined {
  return regionsInMatchOrder().find((region) =>
    region.matchers.some((matcher) => {
      if (isBroadDirectionMatcher(matcher) !== broad) return false;
      return tokensIncludePhrase(tokens, matcher);
    }),
  );
}

/**
 * The first matching region. Specific place names win over צפון / מרכז / דרום.
 * A label that only says one of those three words still uses the broad page.
 */
export function matchingRegion(regionText: string | null | undefined): SunsetRegion | undefined {
  const tokens = placeTokens(regionText);
  if (tokens.length === 0) return undefined;
  return findRegion(tokens, false) ?? findRegion(tokens, true);
}

type RegionCoordBox = {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
};

/**
 * Coordinate fallback, checked in this order. Earlier areas win on overlap.
 * Tel Aviv stops short of Herzliya and Palmachim. Jerusalem stops short of
 * Har Gilo and of the Judean desert / Jordan Valley. The south box is what
 * remains for the coastal plain, the Negev, Eilat, and the Dead Sea shore.
 */
const REGION_COORD_AREAS: readonly {
  slug: string;
  boxes: readonly RegionCoordBox[];
}[] = [
  {
    slug: "tel-aviv",
    boxes: [{ minLat: 32.03, maxLat: 32.14, minLng: 34.74, maxLng: 34.85 }],
  },
  {
    slug: "jerusalem",
    boxes: [{ minLat: 31.728, maxLat: 31.88, minLng: 35.14, maxLng: 35.28 }],
  },
  {
    slug: "judea",
    boxes: [{ minLat: 31.35, maxLat: 31.727, minLng: 35.0, maxLng: 35.32 }],
  },
  {
    slug: "samaria",
    boxes: [{ minLat: 31.72, maxLat: 32.4, minLng: 35.08, maxLng: 35.55 }],
  },
  {
    slug: "sharon-coast",
    boxes: [
      { minLat: 32.145, maxLat: 32.58, minLng: 34.73, maxLng: 34.99 },
      { minLat: 32.04, maxLat: 32.22, minLng: 34.86, maxLng: 35.0 },
    ],
  },
  {
    slug: "haifa-north",
    boxes: [
      { minLat: 32.58, maxLat: 33.42, minLng: 34.85, maxLng: 35.15 },
      { minLat: 32.42, maxLat: 33.42, minLng: 35.1, maxLng: 35.95 },
    ],
  },
  {
    slug: "south-shfela",
    boxes: [{ minLat: 29.48, maxLat: 32.029, minLng: 34.3, maxLng: 35.6 }],
  },
];

export type SpotRegionSource = {
  region?: string | null;
  lat?: number | null;
  lng?: number | null;
};

/**
 * The region page for a spot. A stored label that matches wins, even when
 * the coordinates sit in another area. Otherwise a bounding box may assign
 * the point. Missing coordinates, or a point outside every box, stay unassigned.
 */
export function regionForSpot(spot: SpotRegionSource): SunsetRegion | undefined {
  const fromLabel = matchingRegion(spot.region);
  if (fromLabel) return fromLabel;
  return regionFromCoordinates(spot.lat, spot.lng);
}

function regionFromCoordinates(
  lat: number | null | undefined,
  lng: number | null | undefined,
): SunsetRegion | undefined {
  if (typeof lat !== "number" || typeof lng !== "number") return undefined;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return undefined;
  for (const area of REGION_COORD_AREAS) {
    const inside = area.boxes.some(
      (box) =>
        lat >= box.minLat && lat <= box.maxLat && lng >= box.minLng && lng <= box.maxLng,
    );
    if (!inside) continue;
    return getRegionBySlug(area.slug);
  }
  return undefined;
}

export function spotMatchesRegion(
  regionText: string | null | undefined,
  region: SunsetRegion,
  coords?: { lat?: number | null; lng?: number | null } | null,
): boolean {
  return (
    regionForSpot({
      region: regionText,
      lat: coords?.lat,
      lng: coords?.lng,
    })?.slug === region.slug
  );
}

export function filterSpotsForRegion<
  T extends { region: string | null; lat?: number | null; lng?: number | null },
>(spots: readonly T[], region: SunsetRegion): T[] {
  return spots.filter((spot) => spotMatchesRegion(spot.region, region, spot));
}

/**
 * Spots that land on no region page. An empty or unknown label is listed
 * here unless a coordinate box assigns it. Callers should put the result
 * in the assertion message so a blank region fails in the open.
 */
export function unassignedSpotSummaries(
  spots: readonly {
    id: string;
    name: string;
    region: string | null | undefined;
    lat?: number | null;
    lng?: number | null;
  }[],
): string[] {
  return spots.flatMap((spot) => {
    if (regionForSpot(spot)) return [];
    const label = typeof spot.region === "string" ? spot.region.trim() : "";
    return [`${spot.name} (${spot.id}): ${label || "empty region"}`];
  });
}

function placeTokens(value: string | null | undefined): string[] {
  if (!value) return [];
  return value
    .normalize("NFKC")
    .split(PLACE_SEPARATORS)
    .map((token) =>
      token
        .replace(/[\u0591-\u05C7]/g, "")
        .replace(/["'״׳]/g, "")
        .trim(),
    )
    .filter(Boolean);
}

function tokensIncludePhrase(tokens: string[], phrase: string): boolean {
  const parts = placeTokens(phrase);
  if (parts.length === 0) return false;
  if (parts.length === 1) {
    const word = parts[0];
    const blockedBy = SINGLE_WORD_PREVIOUS_BLOCK[word];
    return tokens.some((token, index) => {
      if (token !== word && token !== `ה${word}`) return false;
      if (!blockedBy || index === 0) return true;
      return !blockedBy.has(tokens[index - 1]);
    });
  }

  for (let index = 0; index <= tokens.length - parts.length; index += 1) {
    const matches = parts.every((word, offset) => {
      const token = tokens[index + offset];
      if (offset === 0) return token === word || token === `ה${word}`;
      return token === word;
    });
    if (matches) return true;
  }
  return false;
}
