import { describe, expect, it } from "vitest";
import {
  BEFORE_PARAGRAPHS,
  CLOSING_AFTER,
  CLOSING_BEFORE,
  EILAT_NOTE,
  MORE_NEGEV_PARAGRAPHS,
  NEGEV_RAMON_SUNSET_FAQS,
  NEGEV_RAMON_SUNSET_GUIDE,
  NEGEV_RAMON_SUNSET_PLACES,
  START_PARAGRAPHS,
  type CopyPart,
} from "@/lib/guides/negev-ramon-sunset";
import { getRegionBySlug } from "@/lib/regions";
import { absoluteUrl, guideArticleJsonLd, jsonLdString } from "@/lib/seo";
import { spotPublicPath, spotSlugFromName } from "@/lib/spot-slug";

const DRAFT_NOTES = [
  "טיוטה לאישור",
  "כותרת מוצעת",
  "נתיב מוצע",
  "תיאור מטא",
  "הצעת נתונים מובנים",
  "הערות לבנימין",
  "מה שנפתר",
  "שדות שעדיין לא ידועים",
  "זו טיוטה בלבד",
  "לא מאומת",
  "schema.org",
  "בנימין",
  "מרכז המבקרים",
  "מצפור המרפסת",
  "ארץ דגן",
  "רשות הטבע",
  "timeanddate.com",
  "tiuli.com",
  "nakeb.co.il",
  "eretzdagan.com",
  "parks.org.il",
  "calendar.2net.co.il",
];

/** Published slugs. Ramon keeps its live canonical path, not a fresh transliteration. */
const PUBLISHED_SLUGS: Readonly<Record<string, string>> = {
  "תצפית מצפה רמון בהר גמל": "tatzpit-mitzpe-ramon",
  "שדה בוקר": "sde-boker",
  "תצפית בערד ברובע האמנים": "tatzpit-be-arad-be-rova-ha-omanim",
  "כפר סטודנטים בדימונה": "kfar-studentim-be-dimona",
  "יער יתיר": "yaar-yatir",
  "גבעת אברהם הנקין": "givat-avraham-hanakin",
};

function copyText(parts: readonly CopyPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

function linkHrefs(parts: readonly CopyPart[]): string[] {
  return parts.flatMap((part) => (typeof part === "string" ? [] : [part.href]));
}

describe("negev ramon sunset guide", () => {
  it("uses the approved title, description, and the south and Shfela region", () => {
    expect(NEGEV_RAMON_SUNSET_GUIDE.path).toBe("/guides/negev-ramon-sunset");
    expect(NEGEV_RAMON_SUNSET_GUIDE.title).toBe(
      "איפה לראות שקיעה במדבר הנגב ובמצפה רמון: מתצפית הר גמל עד שדה בוקר",
    );
    expect(NEGEV_RAMON_SUNSET_GUIDE.title.startsWith("טיוטה")).toBe(false);
    expect(NEGEV_RAMON_SUNSET_GUIDE.seoTitle).toBe(
      "שקיעה במדבר ובמצפה רמון: הר גמל ושדה בוקר",
    );
    expect(NEGEV_RAMON_SUNSET_GUIDE.description).toBe(
      "איפה לראות שקיעה במדבר הנגב ובמצפה רמון? תצפית הר גמל על המכתש ותצפית בשדה בוקר, עם שעת שקיעה מוקדמת בחורף וקישורים לנקודות במפה.",
    );
    expect(NEGEV_RAMON_SUNSET_GUIDE.description.length).toBeLessThanOrEqual(160);
    expect(NEGEV_RAMON_SUNSET_GUIDE.regionPath).toBe("/regions/south-shfela");
    expect(NEGEV_RAMON_SUNSET_GUIDE.regionName).toBe(getRegionBySlug("south-shfela")?.name);
    expect(NEGEV_RAMON_SUNSET_GUIDE.regionSlug).toBe("south-shfela");
    expect(NEGEV_RAMON_SUNSET_GUIDE.regionLinkLabel).toBe("עמוד הדרום והשפלה");
    expect(NEGEV_RAMON_SUNSET_GUIDE.addSpotPath).toBe("/spots/new");
    expect(NEGEV_RAMON_SUNSET_GUIDE.shfelaGuidePath).toBe("/guides/shfela-south-sunset");
    expect(NEGEV_RAMON_SUNSET_GUIDE.shfelaGuideLabel).toBe(
      "איפה לראות שקיעה בדרום ובשפלה",
    );
    expect(NEGEV_RAMON_SUNSET_GUIDE.winterGuidePath).toBe("/guides/winter-coast-sunset");
    expect(NEGEV_RAMON_SUNSET_GUIDE.winterGuideLabel).toBe("שקיעות חורף על הים");
    expect(NEGEV_RAMON_SUNSET_GUIDE.datePublished).toBe("2026-11-29");
    expect(NEGEV_RAMON_SUNSET_GUIDE.dateModified).toBe("2026-11-29");
  });

  it("keeps the draft wording and links each spot to a published slug", () => {
    expect(START_PARAGRAPHS.map(copyText)).toEqual([
      "לשקיעה במצפה רמון אפשר להתחיל בתצפית מצפה רמון בהר גמל. זו מרפסת תצפית שצופה על המכתש. בדרך אל הר הנגב אפשר לעצור גם בתצפית בשדה בוקר, מול המדבר הפתוח.",
      "עוד תצפיות בנגב מופיעות במפה, בערד, בדימונה, ביער יתיר ובגבעת אברהם הנקין. הפירוט עליהן נמצא במדריך איפה לראות שקיעה בדרום ובשפלה, ולכן כאן הן מוזכרות רק בקצרה.",
      "אלה נקודות שמופיעות במפה הקהילתית שלנו, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות כאן לקוחים מעמודי הנקודות, ורק במקומות שבהם כבר יש סימון באתר. הם אינם מחליפים בדיקה במקום לפני היציאה. הנקודות מופיעות בעמוד הדרום והשפלה.",
    ]);
    expect(MORE_NEGEV_PARAGRAPHS.map(copyText)).toEqual([
      "אם אתם ממשיכים בנגב, יש במפה עוד כמה נקודות שכבר מופיעות במדריך השפלה והדרום.",
      "בתצפית בערד ברובע האמנים מתוארות גבעות כורכר ונוף מדברי. בעמוד מסומנות חניה ונגישות לכיסא גלגלים.",
      "בכפר הסטודנטים בדימונה יש חניה ליד הבר. הנקודה עצמה אינה נגישה לכיסא גלגלים, גם אם החניה כן. לפי עמוד הנקודה המקום משקיף על העיר, ועל השמש שמאדימה בשמיים.",
      "ביער יתיר מסומן באתר שאין חניה במקום, ושהמקום אינו נגיש. התיאור מציין נקודת שקיעה כחלק ממסלול, בעיקר בשביל ישראל.",
      "גם גבעת אברהם הנקין מופיעה במפה, ומתוארת כגבעה עם נדנדה. בעמוד עדיין אין מידע על חניה או על נגישות.",
      "את הפירוט המלא על הנקודות האלה תמצאו במדריך איפה לראות שקיעה בדרום ובשפלה.",
    ]);
    expect(EILAT_NOTE.paragraphs.map(copyText)).toEqual([
      "מי שממשיך דרומה עד אילת יכול לעצור בטיילת אילת, מול ים סוף. הנקודה כבר מופיעה במדריך שקיעות חורף על הים, עם פירוט על הגעה, חניה ונגישות. לכן היא לא חוזרת כאן כפרק מלא. בדקו את שעת השקיעה המקומית לפני היציאה, ואל תניחו שהיא זהה לזו שבמצפה רמון.",
    ]);
    expect(`${CLOSING_BEFORE}${NEGEV_RAMON_SUNSET_GUIDE.addSpotLabel}${CLOSING_AFTER}`).toBe(
      "אם יש לכם תצפית אהובה לשקיעה במצפה רמון, בערבה או במדבר הנגב, הוסיפו אותה למפה. כתבו איפה חונים, איך מגיעים, מה מצב הנגישות והאם יש שער או שעת סגירה. הפרטים הקטנים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים, במיוחד כשהשמש יורדת מוקדם.",
    );

    expect(NEGEV_RAMON_SUNSET_PLACES.map((place) => place.name)).toEqual([
      "תצפית מצפה רמון בהר גמל",
      "שדה בוקר",
    ]);
    expect(NEGEV_RAMON_SUNSET_PLACES.map((place) => place.heading)).toEqual([
      "תצפית מצפה רמון בהר גמל: מרפסת מול המכתש",
      "תצפית בשדה בוקר: עצירה מול המדבר הפתוח",
    ]);
    expect(NEGEV_RAMON_SUNSET_PLACES[1]?.paragraphs.map(copyText)).toEqual([
      "הנקודה היא תצפית בשדה בוקר. עמוד הנקודה מתאר שבקיבוץ, שבו קבור בן גוריון, מסתתרות נקודות תצפית לשקיעה, הפונות למדבר הפתוח. השתמשו בניווט שבעמוד כדי להגיע לסימון. בעמוד עדיין אין מידע על חניה או על נגישות.",
      "פירוט נוסף על הנקודה מופיע במדריך איפה לראות שקיעה בדרום ובשפלה.",
    ]);

    for (const place of NEGEV_RAMON_SUNSET_PLACES) {
      const slug = PUBLISHED_SLUGS[place.name];
      expect(slug, place.name).toBeTruthy();
      expect(place.path).toBe(`/spots/${slug}`);
      expect(place.path).not.toMatch(/^\/spots\/cm/);
    }

    const ramon = NEGEV_RAMON_SUNSET_PLACES[0];
    expect(spotSlugFromName("תצפית מצפה רמון בהר גמל")).toBe(
      "tatzpit-mitzpe-ramon-be-har-gamal",
    );
    expect(ramon?.path).toBe("/spots/tatzpit-mitzpe-ramon");
    expect(ramon?.path).not.toBe(
      spotPublicPath(spotSlugFromName("תצפית מצפה רמון בהר גמל")),
    );
    expect(NEGEV_RAMON_SUNSET_PLACES[1]?.path).toBe(
      spotPublicPath(spotSlugFromName("שדה בוקר")),
    );

    const linked = [
      ...START_PARAGRAPHS.flatMap(linkHrefs),
      ...NEGEV_RAMON_SUNSET_PLACES.flatMap((place) => [
        place.path,
        ...place.paragraphs.flatMap(linkHrefs),
      ]),
      ...MORE_NEGEV_PARAGRAPHS.flatMap(linkHrefs),
      ...EILAT_NOTE.paragraphs.flatMap(linkHrefs),
      NEGEV_RAMON_SUNSET_GUIDE.addSpotPath,
    ];
    expect(linked).toContain("/regions/south-shfela");
    expect(linked).toContain("/guides/shfela-south-sunset");
    expect(linked).toContain("/guides/winter-coast-sunset");
    expect(linked).toContain("/spots/tatzpit-mitzpe-ramon");
    expect(linked).toContain("/spots/sde-boker");
    expect(linked).toContain("/spots/tatzpit-be-arad-be-rova-ha-omanim");
    expect(linked).toContain("/spots/kfar-studentim-be-dimona");
    expect(linked).toContain("/spots/yaar-yatir");
    expect(linked).toContain("/spots/givat-avraham-hanakin");
    expect(linked).toContain("/spots/new");
    expect(linked).not.toContain("/spots/tayelet-eilat");
    expect(linked).not.toContain("/spots/tatzpit-mitzpe-ramon-be-har-gamal");
    expect(linked).not.toContain("/spots/hof-ha-tzafon-eilat");

    const copy = [
      NEGEV_RAMON_SUNSET_GUIDE.title,
      NEGEV_RAMON_SUNSET_GUIDE.description,
      ...START_PARAGRAPHS.map(copyText),
      ...BEFORE_PARAGRAPHS,
      ...NEGEV_RAMON_SUNSET_PLACES.flatMap((place) => [
        place.heading,
        place.linkLabel,
        ...place.paragraphs.map(copyText),
        ...place.facts.map((fact) => `${fact.label}: ${fact.text}`),
      ]),
      ...MORE_NEGEV_PARAGRAPHS.map(copyText),
      EILAT_NOTE.heading,
      ...EILAT_NOTE.paragraphs.map(copyText),
      ...NEGEV_RAMON_SUNSET_FAQS.flatMap((faq) => [faq.question, faq.answer]),
      CLOSING_BEFORE,
      NEGEV_RAMON_SUNSET_GUIDE.addSpotLabel,
      CLOSING_AFTER,
    ].join("\n");

    for (const note of DRAFT_NOTES) {
      expect(copy, note).not.toContain(note);
    }
    expect(copy).toContain("טיילת אילת");
    expect(copy).toContain("Time and Date");
    expect(copy).not.toContain("crsw62zztq27zpmf2dqyju6gh");
    expect(copy).not.toContain("cmvu1jouq0001l2084qmrm6mg");
    expect(copy).not.toContain("drafts/");
  });

  it("builds Article and FAQPage JSON-LD that matches the visible FAQ", () => {
    const data = guideArticleJsonLd({
      title: NEGEV_RAMON_SUNSET_GUIDE.title,
      description: NEGEV_RAMON_SUNSET_GUIDE.description,
      path: NEGEV_RAMON_SUNSET_GUIDE.path,
      datePublished: NEGEV_RAMON_SUNSET_GUIDE.datePublished,
      dateModified: NEGEV_RAMON_SUNSET_GUIDE.dateModified,
      regionName: NEGEV_RAMON_SUNSET_GUIDE.regionName,
      regionPath: NEGEV_RAMON_SUNSET_GUIDE.regionPath,
      places: NEGEV_RAMON_SUNSET_PLACES,
      faqs: NEGEV_RAMON_SUNSET_FAQS,
    }) as {
      "@graph": {
        "@type": string;
        "@id"?: string;
        headline?: string;
        description?: string;
        datePublished?: string;
        dateModified?: string;
        image?: { url: string };
        mainEntity?: { name: string; acceptedAnswer: { text: string } }[];
        numberOfItems?: number;
        itemListElement?: {
          name?: string;
          item?: { "@type": string; name: string; url: string } | string;
          url?: string;
        }[];
      }[];
    };

    expect(data["@graph"].map((node) => node["@type"])).toEqual([
      "Article",
      "FAQPage",
      "ItemList",
      "BreadcrumbList",
    ]);

    const article = data["@graph"][0];
    expect(article?.headline).toBe(NEGEV_RAMON_SUNSET_GUIDE.title);
    expect(article?.description).toBe(NEGEV_RAMON_SUNSET_GUIDE.description);
    expect(article?.["@id"]).toBe(absoluteUrl(`${NEGEV_RAMON_SUNSET_GUIDE.path}#article`));
    expect(article?.datePublished).toBe("2026-11-29");
    expect(article?.dateModified).toBe("2026-11-29");
    expect(article?.image?.url).toBe(
      absoluteUrl(`${NEGEV_RAMON_SUNSET_GUIDE.path}/opengraph-image`),
    );
    expect(article?.image?.url).not.toContain("localhost");

    const faq = data["@graph"][1];
    expect(faq?.["@id"]).toBe(absoluteUrl(`${NEGEV_RAMON_SUNSET_GUIDE.path}#faq`));
    expect(faq?.mainEntity?.map((item) => item.name)).toEqual(
      NEGEV_RAMON_SUNSET_FAQS.map((item) => item.question),
    );
    expect(faq?.mainEntity?.map((item) => item.acceptedAnswer.text)).toEqual(
      NEGEV_RAMON_SUNSET_FAQS.map((item) => item.answer),
    );

    const list = data["@graph"][2];
    expect(list?.numberOfItems).toBe(2);
    list?.itemListElement?.forEach((entry, index) => {
      const place = NEGEV_RAMON_SUNSET_PLACES[index];
      expect(entry.item).toMatchObject({
        "@type": "Place",
        name: place?.name,
      });
      expect(entry.url).toContain(place?.path);
      expect(entry.url).not.toContain("localhost");
    });

    const crumbs = data["@graph"][3]?.itemListElement ?? [];
    expect(crumbs.map((crumb) => crumb.name)).toEqual([
      "After the Sun",
      NEGEV_RAMON_SUNSET_GUIDE.regionName,
      NEGEV_RAMON_SUNSET_GUIDE.title,
    ]);
    expect(crumbs[1]?.item).toBe(absoluteUrl("/regions/south-shfela"));

    const serialized = jsonLdString(data);
    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain("localhost");
    expect(serialized).not.toContain("הערות לבנימין");
  });
});
