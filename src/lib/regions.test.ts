import { describe, expect, it } from "vitest";
import { E2E_SEED_SPOTS } from "@/lib/e2e/seed-spots";
import { getSiteUrl, jsonLdString, regionPageJsonLd, regionsIndexJsonLd } from "@/lib/seo";
import {
  REGIONS_INDEX,
  SUNSET_REGIONS,
  filterSpotsForRegion,
  getRegionBySlug,
  matchingRegion,
  publicRegionPages,
  regionForSpot,
  regionPath,
  regionSpotCountLabel,
  unassignedSpotSummaries,
} from "@/lib/regions";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Region labels from the live map, one entry per spot. */
const LIVE_REGION_LABELS = [
  "נווה דניאל",
  "תל אביב",
  "הרצליה",
  "גוש עציון בת עין",
  "גולן",
  "ירושלים",
  "נתניה",
  "מרכז שומרון",
  "כנרת - מזרח",
  "כפר ורדים, גליל מערבי",
  "ירושלים שכונת רמות",
  "אשקלון",
  "עוטף עזה",
  "גוש עציון",
  "ירושלים",
  "אילת",
  "ירושלים",
  "חיפה",
  "דימונה",
  "גוש עציון",
  "ירושלים",
  "עמק חפר",
  "אלקנה",
  "שומרון",
  "ירושלים",
  "בנימין",
  "עתניאל",
  "גוש עציון",
  "גליל מערבי",
  "אילת",
  "תל אביב–יפו",
  "נתניה",
  "אשקלון",
  "תל אביב",
  "חיפה",
  "קיסריה",
  "רמות מנשה",
  "מישור החוף הדרומי",
];

describe("sunset regions", () => {
  it("publishes stable, indexable slugs", () => {
    expect(SUNSET_REGIONS.map((region) => region.slug)).toEqual([
      "tel-aviv",
      "jerusalem",
      "haifa-north",
      "south-shfela",
      "judea",
      "samaria",
      "sharon-coast",
    ]);
    expect(new Set(SUNSET_REGIONS.map((region) => region.slug)).size).toBe(
      SUNSET_REGIONS.length,
    );
    for (const region of SUNSET_REGIONS) {
      expect(region.slug).toMatch(SLUG);
      expect(regionPath(region.slug)).toBe(`/regions/${region.slug}`);
      expect(region.title.includes("After the Sun")).toBe(false);
      expect(region.description.length).toBeLessThanOrEqual(160);
      expect(region.description.length).toBeGreaterThan(40);
      expect(region.intro.length).toBeGreaterThan(20);
    }
    expect(new Set(SUNSET_REGIONS.map((region) => region.title)).size).toBe(
      SUNSET_REGIONS.length,
    );
    expect(new Set(SUNSET_REGIONS.map((region) => region.description)).size).toBe(
      SUNSET_REGIONS.length,
    );
  });

  it("groups the live region labels onto one page each", () => {
    const spots = LIVE_REGION_LABELS.map((region, index) => ({
      id: String(index),
      region,
    }));

    expect(filterSpotsForRegion(spots, SUNSET_REGIONS[0]).map((spot) => spot.region)).toEqual([
      "תל אביב",
      "תל אביב–יפו",
      "תל אביב",
    ]);
    expect(filterSpotsForRegion(spots, SUNSET_REGIONS[1])).toHaveLength(6);
    expect(filterSpotsForRegion(spots, SUNSET_REGIONS[2]).map((spot) => spot.region)).toEqual([
      "גולן",
      "כנרת - מזרח",
      "כפר ורדים, גליל מערבי",
      "חיפה",
      "גליל מערבי",
      "חיפה",
    ]);

    expect(filterSpotsForRegion(spots, SUNSET_REGIONS[3]).map((spot) => spot.region)).toEqual([
      "אשקלון",
      "עוטף עזה",
      "אילת",
      "דימונה",
      "אילת",
      "אשקלון",
      "מישור החוף הדרומי",
    ]);
    expect(filterSpotsForRegion(spots, SUNSET_REGIONS[4]).map((spot) => spot.region)).toEqual([
      "נווה דניאל",
      "גוש עציון בת עין",
      "גוש עציון",
      "גוש עציון",
      "עתניאל",
      "גוש עציון",
    ]);
    expect(filterSpotsForRegion(spots, SUNSET_REGIONS[5]).map((spot) => spot.region)).toEqual([
      "מרכז שומרון",
      "אלקנה",
      "שומרון",
      "בנימין",
    ]);
    expect(filterSpotsForRegion(spots, SUNSET_REGIONS[6]).map((spot) => spot.region)).toEqual([
      "הרצליה",
      "נתניה",
      "עמק חפר",
      "נתניה",
      "קיסריה",
      "רמות מנשה",
    ]);

    const assigned = spots.filter((spot) => matchingRegion(spot.region));
    expect(assigned).toHaveLength(spots.length);
    const counts = SUNSET_REGIONS.map((region) => filterSpotsForRegion(spots, region).length);
    expect(counts.reduce((sum, count) => sum + count, 0)).toBe(spots.length);
    expect(new Set(assigned.map((spot) => spot.id)).size).toBe(assigned.length);
  });

  it("treats dashes, the definite article, and empty labels consistently", () => {
    expect(matchingRegion("תל אביב-יפו")?.slug).toBe("tel-aviv");
    expect(matchingRegion("תל־אביב")?.slug).toBe("tel-aviv");
    expect(matchingRegion("יפו")?.slug).toBe("tel-aviv");
    expect(matchingRegion("הגולן")?.slug).toBe("haifa-north");
    expect(matchingRegion("רמת הגולן")?.slug).toBe("haifa-north");
    expect(matchingRegion("ראש הנקרה")?.slug).toBe("haifa-north");
    expect(matchingRegion("תל אביב ירושלים")?.slug).toBe("tel-aviv");
    expect(matchingRegion("תל אביב חוף")?.slug).toBe("tel-aviv");
    expect(matchingRegion("ירושלים דרום")?.slug).toBe("jerusalem");
    expect(matchingRegion("חיפה דרום")?.slug).toBe("haifa-north");
    expect(matchingRegion("הרצליה")?.slug).toBe("sharon-coast");
    expect(matchingRegion("הרצלייה")?.slug).toBe("sharon-coast");
    expect(matchingRegion("השרון")?.slug).toBe("sharon-coast");
    expect(matchingRegion("אילת")?.slug).toBe("south-shfela");
    expect(matchingRegion("השפלה")?.slug).toBe("south-shfela");
    expect(matchingRegion("באר שבע")?.slug).toBe("south-shfela");
    expect(matchingRegion("ים המלח")?.slug).toBe("south-shfela");
    expect(matchingRegion("מודיעין-מכבים-רעות")?.slug).toBe("south-shfela");
    expect(matchingRegion("קרית גת")?.slug).toBe("south-shfela");
    expect(matchingRegion("מישור החוף הדרומי")?.slug).toBe("south-shfela");
    expect(matchingRegion("הדרומי")).toBeUndefined();
    expect(matchingRegion("דימונה")?.slug).toBe("south-shfela");
    expect(matchingRegion("עוטף עזה")?.slug).toBe("south-shfela");
    expect(matchingRegion("רמות מנשה")?.slug).toBe("sharon-coast");
    expect(matchingRegion("גוש עציון")?.slug).toBe("judea");
    expect(matchingRegion("השומרון")?.slug).toBe("samaria");
    expect(matchingRegion("מרכז שומרון")?.slug).toBe("samaria");
    expect(matchingRegion("גוש עציון בת עין")?.slug).toBe("judea");
    expect(matchingRegion("הר חברון")?.slug).toBe("judea");
    expect(matchingRegion("דרום הר חברון")?.slug).toBe("judea");
    expect(matchingRegion("דרום")?.slug).toBe("south-shfela");
    expect(matchingRegion("אשקלון דרום")?.slug).toBe("south-shfela");
    expect(matchingRegion("אפרת")?.slug).toBe("judea");
    expect(matchingRegion("תקוע")?.slug).toBe("judea");
    expect(matchingRegion("קריית ארבע")?.slug).toBe("judea");
    expect(matchingRegion("קרית ארבע")?.slug).toBe("judea");
    expect(matchingRegion("אריאל")?.slug).toBe("samaria");
    expect(matchingRegion("עפרה")?.slug).toBe("samaria");
    expect(matchingRegion("קרני שומרון")?.slug).toBe("samaria");
    expect(matchingRegion("בית אל")?.slug).toBe("samaria");
    expect(matchingRegion("בית שמש")?.slug).toBe("south-shfela");
    expect(matchingRegion("קיסריה")?.slug).toBe("sharon-coast");
    expect(matchingRegion("זכרון יעקב")?.slug).toBe("sharon-coast");
    expect(matchingRegion("אפק")).toBeUndefined();
    expect(matchingRegion("ירושלים גוש עציון")?.slug).toBe("jerusalem");
    expect(matchingRegion("תל אביב הרצליה")?.slug).toBe("tel-aviv");
    expect(matchingRegion("שומרון נתניה")?.slug).toBe("samaria");
    expect(getRegionBySlug("judea-samaria")).toBeUndefined();
    expect(publicRegionPages().some((page) => page.path === "/regions/judea-samaria")).toBe(
      false,
    );
    expect(matchingRegion(null)).toBeUndefined();
    expect(matchingRegion("   ")).toBeUndefined();
    expect(getRegionBySlug("nope")).toBeUndefined();
  });

  it("keeps the live map's region labels on the same pages", () => {
    const live: Record<string, string | undefined> = {
      "נפת חדרה": "sharon-coast",
      "מישור החוף": "south-shfela",
      "הרי הגלבוע": "haifa-north",
      "מרכז": "south-shfela",
      "צפון": "haifa-north",
      "יער יתיר": "south-shfela",
      "צפון השומרון": "samaria",
      "חרמון": "haifa-north",
      "החרמון": "haifa-north",
      "הרצליה": "sharon-coast",
      "גוש עציון": "judea",
      "רמות מנשה": "sharon-coast",
      "מישור החוף הדרומי": "south-shfela",
      "תל אביב": "tel-aviv",
      "גוש עציון בת עין": "judea",
      "גולן": "haifa-north",
      "ירושלים": "jerusalem",
      "נתניה": "sharon-coast",
      "מרכז שומרון": "samaria",
      "כנרת - מזרח": "haifa-north",
      "כפר ורדים, גליל מערבי": "haifa-north",
      "ירושלים שכונת רמות": "jerusalem",
      "אשקלון": "south-shfela",
      "עוטף עזה": "south-shfela",
      "אילת": "south-shfela",
      "חיפה": "haifa-north",
      "דימונה": "south-shfela",
      "עמק חפר": "sharon-coast",
      "אלקנה": "samaria",
      "שומרון": "samaria",
      "בנימין": "samaria",
      "עתניאל": "judea",
      "גליל מערבי": "haifa-north",
      "תל אביב–יפו": "tel-aviv",
      "קיסריה": "sharon-coast",
      "נגב": "south-shfela",
      "כרמל": "haifa-north",
    };

    for (const [label, slug] of Object.entries(live)) {
      expect(matchingRegion(label)?.slug, label).toBe(slug);
    }
  });

  it("does not send every coast or Yehuda label to the same page", () => {
    expect(matchingRegion("חוף השרון")?.slug).toBe("sharon-coast");
    expect(matchingRegion("השרון")?.slug).toBe("sharon-coast");
    expect(matchingRegion("חוף פולג, נתניה")?.slug).toBe("sharon-coast");
    expect(matchingRegion("חוף פולג")?.slug).toBe("sharon-coast");
    expect(matchingRegion("אבן יהודה")?.slug).toBe("sharon-coast");
    expect(matchingRegion("נפת חדרה")?.slug).toBe("sharon-coast");

    expect(matchingRegion("חוף הכרמל")?.slug).toBe("haifa-north");
    expect(matchingRegion("הכרמל")?.slug).toBe("haifa-north");
    expect(matchingRegion("חוף דור")?.slug).toBe("haifa-north");
    expect(matchingRegion("דור")?.slug).toBe("haifa-north");

    expect(matchingRegion("מישור החוף הדרומי")?.slug).toBe("south-shfela");
    expect(matchingRegion("מישור החוף")?.slug).toBe("south-shfela");
    expect(matchingRegion("חוף הדרומי")?.slug).toBe("south-shfela");
    expect(matchingRegion("החוף הדרומי")?.slug).toBe("south-shfela");
    expect(matchingRegion("אשדוד")?.slug).toBe("south-shfela");
    expect(matchingRegion("אשקלון")?.slug).toBe("south-shfela");
    expect(matchingRegion("חוף אשקלון")?.slug).toBe("south-shfela");
    expect(matchingRegion("חוף אשדוד")?.slug).toBe("south-shfela");
    expect(matchingRegion("בית שמש")?.slug).toBe("south-shfela");
    expect(matchingRegion("בית שמש, מטה יהודה")?.slug).toBe("south-shfela");
    expect(matchingRegion("מטה יהודה")?.slug).toBe("south-shfela");
    expect(matchingRegion("מועצה אזורית מטה יהודה")?.slug).toBe("south-shfela");
    expect(matchingRegion("שפלת יהודה")?.slug).toBe("south-shfela");
    expect(matchingRegion("הרי יהודה")?.slug).toBe("south-shfela");
    expect(matchingRegion("אבן ספיר, מטה יהודה")?.slug).toBe("south-shfela");

    expect(matchingRegion("גוש עציון")?.slug).toBe("judea");
    expect(matchingRegion("אפרת")?.slug).toBe("judea");
    expect(matchingRegion("דרום הר חברון")?.slug).toBe("judea");
    expect(matchingRegion("הר חברון")?.slug).toBe("judea");
    expect(matchingRegion("יהודה")?.slug).toBe("judea");
    expect(matchingRegion("יהודה ושומרון")?.slug).toBe("judea");
    expect(matchingRegion("מזרח יהודה")?.slug).toBe("judea");

    expect(matchingRegion("חוף")).toBeUndefined();
    expect(matchingRegion("הרי הגלבוע")?.slug).toBe("haifa-north");
    expect(matchingRegion("תל אביב חוף")?.slug).toBe("tel-aviv");
    expect(matchingRegion("תל אביב, שוק הכרמל")?.slug).toBe("tel-aviv");
  });

  it("assigns the exact labels of the five spots that had no region page", () => {
    const live = [
      { spot: "מצפה חרובים", label: "הרי הגלבוע", slug: "haifa-north" },
      { spot: "תצפית בגמזו", label: "מרכז", slug: "south-shfela" },
      { spot: "עכו", label: "צפון", slug: "haifa-north" },
      { spot: "יער יתיר", label: "יער יתיר", slug: "south-shfela" },
      { spot: "גבעת אברהם הנקין", label: "נגב", slug: "south-shfela" },
    ] as const;

    expect(live.map((entry) => entry.spot)).toEqual([
      "מצפה חרובים",
      "תצפית בגמזו",
      "עכו",
      "יער יתיר",
      "גבעת אברהם הנקין",
    ]);

    for (const entry of live) {
      expect(matchingRegion(entry.label)?.slug, entry.spot).toBe(entry.slug);
    }

    expect(matchingRegion("צפון הנגב")?.slug).toBe("south-shfela");
    expect(matchingRegion("צפון הנגב")?.name).toBe("הדרום והשפלה");
    expect(matchingRegion("צפון ים המלח")?.slug).toBe("south-shfela");
    expect(matchingRegion("צפון ים המלח")?.name).toBe("הדרום והשפלה");
    expect(matchingRegion("צפון הערבה")?.slug).toBe("south-shfela");
    expect(matchingRegion("צפון אילת")?.slug).toBe("south-shfela");
    expect(matchingRegion("חוף הצפון אילת")?.slug).toBe("south-shfela");
    expect(matchingRegion("דרום הנגב")?.slug).toBe("south-shfela");
    expect(matchingRegion("מרכז הנגב")?.slug).toBe("south-shfela");
    expect(matchingRegion("צפון השרון")?.slug).toBe("sharon-coast");
    expect(matchingRegion("מרכז השרון")?.slug).toBe("sharon-coast");
    expect(matchingRegion("דרום השרון")?.slug).toBe("sharon-coast");
    expect(matchingRegion("מרכז, כפר סבא")?.slug).toBe("sharon-coast");
    expect(matchingRegion("צפון יהודה")?.slug).toBe("judea");
    expect(matchingRegion("דרום יהודה")?.slug).toBe("judea");
    expect(matchingRegion("הצפון")?.slug).toBe("haifa-north");
    expect(matchingRegion("המרכז")?.slug).toBe("south-shfela");
    expect(matchingRegion("הדרום")?.slug).toBe("south-shfela");
    expect(matchingRegion("מרכז")?.slug).toBe("south-shfela");
    expect(matchingRegion("צפון")?.slug).toBe("haifa-north");
    expect(matchingRegion("צפון השומרון")?.slug).toBe("samaria");
    expect(matchingRegion("מרכז שומרון")?.slug).toBe("samaria");
    expect(matchingRegion("דרום הר חברון")?.slug).toBe("judea");
    expect(matchingRegion("רמת הגולן")?.slug).toBe("haifa-north");
    expect(matchingRegion("גליל עליון")?.slug).toBe("haifa-north");
    expect(getRegionBySlug("haifa-north")?.matchers).toContain("חרמון");
    expect(getRegionBySlug("haifa-north")?.matchers).not.toContain("רמת הגולן");
    expect(getRegionBySlug("haifa-north")?.description).toContain("גלבוע");
    expect(getRegionBySlug("haifa-north")?.description).toContain("עמקים");
    expect(getRegionBySlug("haifa-north")?.intro).toContain("העמקים");
    expect(getRegionBySlug("haifa-north")?.description).not.toContain("—");
    expect(getRegionBySlug("haifa-north")?.intro).not.toContain("—");

    const missing = unassignedSpotSummaries(
      live.map((entry) => ({ id: entry.spot, name: entry.spot, region: entry.label })),
    );
    expect(missing, missing.join("\n")).toEqual([]);
  });

  it("assigns every seeded spot, including a null region inside a box", () => {
    const missing = unassignedSpotSummaries(E2E_SEED_SPOTS);
    expect(missing, missing.join("\n")).toEqual([]);

    const spot = E2E_SEED_SPOTS.find((item) => item.id === "e2e-no-faq");
    const south = getRegionBySlug("south-shfela");
    if (!spot || !south) throw new Error("missing south region or empty-region seed");
    expect(spot.region).toBeNull();
    expect(filterSpotsForRegion([spot], south).map((item) => item.id)).toEqual(["e2e-no-faq"]);
    for (const region of SUNSET_REGIONS) {
      if (region.slug === "south-shfela") continue;
      expect(filterSpotsForRegion([spot], region), region.slug).toEqual([]);
    }
  });

  it("assigns unlabeled points by box and lets a stored label win", () => {
    expect(regionForSpot({ region: null, lat: 31.8248, lng: 35.4038 })?.slug).toBe("samaria");
    expect(regionForSpot({ region: null, lat: 31.8248239595982, lng: 35.4037721141037 })?.slug).toBe(
      "samaria",
    );
    expect(regionForSpot({ region: "ירושלים", lat: 31.8251, lng: 35.2533 })?.slug).toBe(
      "jerusalem",
    );
    expect(regionForSpot({ region: null, lat: 31.8251, lng: 35.2533 })?.slug).toBe("jerusalem");
    expect(regionForSpot({ lat: 31.8251, lng: 35.2533 })?.slug).toBe("jerusalem");
    expect(regionForSpot({ region: "נפת חדרה", lat: 32.7008, lng: 34.9798 })?.slug).toBe(
      "sharon-coast",
    );
    expect(regionForSpot({ lat: 32.7008, lng: 34.9798 })?.slug).toBe("haifa-north");
    expect(regionForSpot({ region: "מרכז שומרון", lat: 32.1077, lng: 34.9681 })?.slug).toBe(
      "samaria",
    );
    expect(regionForSpot({ lat: 32.1077, lng: 34.9681 })?.slug).toBe("sharon-coast");
    expect(regionForSpot({ region: null, lat: 31.7, lng: 34.75 })?.slug).toBe("south-shfela");
    expect(regionForSpot({ region: "   ", lat: 31.7, lng: 34.75 })?.slug).toBe("south-shfela");
    expect(regionForSpot({ region: "אילת", lat: 32.0853, lng: 34.7818 })?.slug).toBe(
      "south-shfela",
    );
    expect(regionForSpot({ region: "גוש עציון", lat: 31.725, lng: 35.1634 })?.slug).toBe("judea");
    expect(regionForSpot({ lat: 31.725, lng: 35.1634 })?.slug).toBe("judea");
    expect(regionForSpot({ lat: 32.162, lng: 34.795 })?.slug).toBe("sharon-coast");
    expect(regionForSpot({ lat: 31.926, lng: 34.697 })?.slug).toBe("south-shfela");
    expect(regionForSpot({ lat: 29.558, lng: 34.952 })?.slug).toBe("south-shfela");
    expect(regionForSpot({ lat: 30.603, lng: 34.797 })?.slug).toBe("south-shfela");
    expect(regionForSpot({ region: "אפק", lat: 31.7, lng: 34.75 })?.slug).toBe("south-shfela");
    expect(regionForSpot({ region: null, lat: 31.7 })).toBeUndefined();
    expect(regionForSpot({ region: null, lat: 32.08, lng: 34.5 })).toBeUndefined();
    expect(regionForSpot({ region: "אפק" })).toBeUndefined();

    const outside = unassignedSpotSummaries([
      { id: "sea", name: "ים", region: null, lat: 32.08, lng: 34.5 },
    ]);
    expect(outside).toEqual(["ים (sea): empty region"]);
  });

  it("builds ItemList and BreadcrumbList JSON-LD without raw <", () => {
    const data = regionPageJsonLd({
      title: "נקודות שקיעה בתל אביב–יפו",
      description: "תיאור",
      path: "/regions/tel-aviv",
      spots: [
        {
          id: "spot-1",
          slug: "spot-1",
          name: "חוף <script>",
          description: "",
          lat: 32,
          lng: 34,
          region: "תל אביב",
          photoUrl: null,
          photoCount: 0,
          createdAt: "2026-10-01T00:00:00.000Z",
          parking: null,
          parkingNote: null,
          accessibility: null,
          accessibilityNote: null,
        },
      ],
    }) as unknown as {
      "@graph": { "@type": string; itemListElement?: { url?: string; name?: string }[] }[];
    };

    const types = data["@graph"].map((node) => node["@type"]);
    expect(types).toEqual(["ItemList", "BreadcrumbList"]);
    const list = data["@graph"][0];
    expect(list.itemListElement?.[0]?.name).toBe("חוף <script>");
    expect(list.itemListElement?.[0]?.url).toContain("/spots/spot-1");
    const serialized = jsonLdString(data);
    expect(serialized).not.toContain("<");
    expect(serialized).toContain("\\u003c");
    expect(serialized).not.toContain("localhost");
  });

  it("omits ItemList when the spot query failed", () => {
    const data = regionPageJsonLd({
      title: "נקודות שקיעה בירושלים",
      description: "תיאור",
      path: "/regions/jerusalem",
      spots: null,
    }) as unknown as { "@graph": { "@type": string }[] };

    expect(data["@graph"].map((node) => node["@type"])).toEqual(["BreadcrumbList"]);
  });

  it("labels a region's spot count in Hebrew", () => {
    expect(regionSpotCountLabel(0)).toBe("אין נקודות עדיין");
    expect(regionSpotCountLabel(1)).toBe("נקודה אחת");
    expect(regionSpotCountLabel(2)).toBe("שתי נקודות");
    expect(regionSpotCountLabel(8)).toBe("8 נקודות");
  });

  it("builds CollectionPage and ItemList JSON-LD for the regions index", () => {
    const data = regionsIndexJsonLd({
      title: REGIONS_INDEX.title,
      description: REGIONS_INDEX.description,
      regions: SUNSET_REGIONS.map((region) => ({
        name: region.title,
        path: regionPath(region.slug),
      })),
    }) as unknown as {
      "@graph": {
        "@type": string;
        url?: string;
        numberOfItems?: number;
        itemListElement?: { url?: string; name?: string; position?: number }[];
      }[];
    };

    expect(data["@graph"].map((node) => node["@type"])).toEqual([
      "CollectionPage",
      "ItemList",
      "BreadcrumbList",
    ]);
    const list = data["@graph"][1];
    expect(list.numberOfItems).toBe(SUNSET_REGIONS.length);
    expect(list.itemListElement?.[0]?.url).toBe(`${getSiteUrl()}${regionPath(SUNSET_REGIONS[0].slug)}`);
    expect(list.itemListElement?.map((item) => item.name)).toEqual(
      SUNSET_REGIONS.map((region) => region.title),
    );
    expect(data["@graph"][0]?.url).toBe(`${getSiteUrl()}${REGIONS_INDEX.path}`);
    expect(publicRegionPages()[0]?.path).toBe(REGIONS_INDEX.path);

    const serialized = jsonLdString(data);
    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain("localhost");
    expect(serialized).toContain(`${getSiteUrl()}/regions/tel-aviv`);
  });
});
