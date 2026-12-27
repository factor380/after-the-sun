import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { metadata as jerusalemMetadata } from "@/app/guides/jerusalem-sunset/page";
import { metadata as negevMetadata } from "@/app/guides/negev-ramon-sunset/page";
import { metadata as northMetadata } from "@/app/guides/north-golan-sunset/page";
import { metadata as winterCoastMetadata } from "@/app/guides/winter-coast-sunset/page";
import { generateMetadata as regionMetadata } from "@/app/regions/[slug]/page";
import { metadata as regionsIndexMetadata } from "@/app/regions/page";
import { JERUSALEM_SUNSET_GUIDE } from "@/lib/guides/jerusalem-sunset";
import { NEGEV_RAMON_SUNSET_GUIDE } from "@/lib/guides/negev-ramon-sunset";
import { NORTH_GOLAN_SUNSET_GUIDE } from "@/lib/guides/north-golan-sunset";
import { WINTER_COAST_SUNSET_GUIDE } from "@/lib/guides/winter-coast-sunset";
import { REGIONS_INDEX, getRegionBySlug } from "@/lib/regions";
import { SITE_NAME } from "@/lib/seo";

describe("guide search metadata", () => {
  it("uses seoTitle for the Jerusalem guide and keeps the H1 title", () => {
    expect(JERUSALEM_SUNSET_GUIDE.title).toBe(
      "איפה רואים שקיעה בירושלים? 6 תצפיות מומלצות בעיר",
    );
    expect(JERUSALEM_SUNSET_GUIDE.seoTitle).toBe(
      "איפה רואים שקיעה בירושלים? 6 תצפיות מומלצות",
    );
    expect(jerusalemMetadata.title).toBe(JERUSALEM_SUNSET_GUIDE.seoTitle);
    expect(jerusalemMetadata.openGraph?.title).toBe(
      `${JERUSALEM_SUNSET_GUIDE.seoTitle} | ${SITE_NAME}`,
    );
    expect(jerusalemMetadata.description).toBe(JERUSALEM_SUNSET_GUIDE.description);
    expect(JERUSALEM_SUNSET_GUIDE.description).toBe(
      "איפה רואים שקיעה בירושלים? הר הרצל, תצפית הפסנתר, גן הקיפוד ברמות, מצפה אודי, עין עוזי ומרכז וולפסון, עם שעות שקיעה בחורף, חניה ונגישות.",
    );
    expect(readGuidePage("jerusalem-sunset")).toMatch(/<h1[\s\S]*\{TITLE\}/);
  });

  it("uses seoTitle for the north and Golan guide", () => {
    expect(NORTH_GOLAN_SUNSET_GUIDE.title).toBe(
      "איפה לראות שקיעה בצפון ובגולן: מהים בחיפה ועד הכנרת",
    );
    expect(northMetadata.title).toBe(NORTH_GOLAN_SUNSET_GUIDE.seoTitle);
    expect(northMetadata.description).toBe(
      "איפה לראות שקיעה בצפון ובגולן? סטלה מאריס וחוף אכזיב מול הים, חוף סוסיתא ותצפית כנרת מנדל בכנרת, ומצפור גיא בגליל, עם חניה ונגישות.",
    );
    expect(readGuidePage("north-golan-sunset")).toMatch(/<h1[\s\S]*\{TITLE\}/);
  });

  it("uses seoTitle for the Negev and Ramon guide", () => {
    expect(NEGEV_RAMON_SUNSET_GUIDE.title).toBe(
      "איפה לראות שקיעה במדבר הנגב ובמצפה רמון: מתצפית הר גמל עד שדה בוקר",
    );
    expect(negevMetadata.title).toBe(NEGEV_RAMON_SUNSET_GUIDE.seoTitle);
    expect(negevMetadata.description).toBe(
      "איפה לראות שקיעה במדבר הנגב ובמצפה רמון? תצפית הר גמל על המכתש ותצפית בשדה בוקר, עם שעת שקיעה מוקדמת בחורף וקישורים לנקודות במפה.",
    );
    expect(readGuidePage("negev-ramon-sunset")).toMatch(/<h1[\s\S]*\{TITLE\}/);
  });

  it("keeps the winter coast title and updates only the description", () => {
    expect(WINTER_COAST_SUNSET_GUIDE.title).toBe(
      "שקיעות חורף על הים: איפה לראות שקיעה בחוף הים בחורף",
    );
    expect("seoTitle" in WINTER_COAST_SUNSET_GUIDE).toBe(false);
    expect(winterCoastMetadata.title).toBe(WINTER_COAST_SUNSET_GUIDE.title);
    expect(winterCoastMetadata.description).toBe(
      "איפה לראות שקיעה בחוף הים בחורף? נמל יפו, חוף הילטון, טיילת המצוק בנתניה ועוד חופים וטיילות עד אכזיב, עם שעת שקיעה, חניה ונגישות.",
    );
    expect(readGuidePage("winter-coast-sunset")).toMatch(/<h1[\s\S]*\{TITLE\}/);
  });
});

function readGuidePage(slug: string): string {
  return readFileSync(new URL(`../../app/guides/${slug}/page.tsx`, import.meta.url), "utf8");
}

describe("region search metadata", () => {
  it("keeps the regions index title and uses the new description", () => {
    expect(regionsIndexMetadata.title).toBe(REGIONS_INDEX.title);
    expect(regionsIndexMetadata.description).toBe(REGIONS_INDEX.description);
    expect(REGIONS_INDEX.description).toBe(
      "בישראל השמש שוקעת במערב. בחרו אזור לשקיעה: תל אביב–יפו, ירושלים, חיפה והצפון, השרון והחוף, יהודה, שומרון ובנימין, והדרום והשפלה, עם הנקודות שסומנו בכל אזור.",
    );
    expect(REGIONS_INDEX.intro.startsWith("כדי לראות שקיעה בישראל")).toBe(true);
  });

  it("uses a search title for Haifa and the north and keeps the H1 title", async () => {
    const region = getRegionBySlug("haifa-north");
    const metadata = await regionMetadata({
      params: Promise.resolve({ slug: "haifa-north" }),
    });

    expect(region?.title).toBe("נקודות שקיעה בחיפה ובצפון");
    expect(region?.seoTitle).toBe("שקיעה בצפון ובחיפה: נקודות שקיעה באזור");
    expect(metadata.title).toBe(region?.seoTitle);
    expect(metadata.description).toBe(region?.description);
    expect(region?.intro).toContain("אלה נקודות השקיעה שסומנו בחיפה או בצפון");
    expect(
      readFileSync(new URL("../../app/regions/[slug]/page.tsx", import.meta.url), "utf8"),
    ).toMatch(/<h1[\s\S]*\{region\.title\}/);
  });

  it("keeps the Tel Aviv title and uses the new description", async () => {
    const region = getRegionBySlug("tel-aviv");
    const metadata = await regionMetadata({
      params: Promise.resolve({ slug: "tel-aviv" }),
    });

    expect(region?.title).toBe("נקודות שקיעה בתל אביב–יפו");
    expect(region?.seoTitle).toBeUndefined();
    expect(metadata.title).toBe(region?.title);
    expect(metadata.description).toBe(
      "איפה לראות שקיעה בתל אביב–יפו? חוף הילטון, חוף גורדון ונמל יפו, עם קישור לעמוד של כל נקודה ולמדריכי השקיעה של תל אביב ושל חוף הים בחורף.",
    );
    expect(region?.intro).toContain("אלה נקודות השקיעה שסומנו בתל אביב–יפו");
  });
});
