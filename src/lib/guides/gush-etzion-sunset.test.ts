import { describe, expect, it } from "vitest";
import {
  CLOSING_AFTER,
  CLOSING_BEFORE,
  GUSH_ETZION_NEARBY,
  GUSH_ETZION_SUNSET_FAQS,
  GUSH_ETZION_SUNSET_GUIDE,
  GUSH_ETZION_SUNSET_PLACES,
  NEARBY_INTRO,
  NEARBY_PARAGRAPHS,
  SEASON_AFTER,
  SEASON_INTRO,
  SEASON_ROWS,
  START_PARAGRAPHS,
  type CopyPart,
} from "@/lib/guides/gush-etzion-sunset";
import { getRegionBySlug } from "@/lib/regions";
import { absoluteUrl, guideArticleJsonLd, jsonLdString } from "@/lib/seo";
import { spotPublicPath, spotSlugFromName } from "@/lib/spot-slug";

const DRAFT_NOTES = [
  "טיוטה לאישור",
  "כותרת מוצעת",
  "נתיב מוצע",
  "תיאור מטא",
  "הצעת נתונים מובנים",
  "זו טיוטה בלבד",
  "schema.org",
  "@context",
  "datePublished",
];

/**
 * Stored names from the published slug map in spot-slug.test.ts.
 * Display headings in the draft are not always those stored names.
 */
const PUBLISHED_SLUGS: Readonly<Record<string, string>> = {
  "תצפית בכפר עציון": "tatzpit-be-kfar-etzion",
  "מצפור צביקה": "mitzpor-tzvika",
  "מצפה עמק ברכה": "mitzpe-emek-bracha",
  "מצפור ארי פולד": "mitzpor-ari-fuld",
  "שקיעה בכרמי צור בשכונת כרמים": "shkia-be-karmi-tzur-be-shchunat-kramim",
  "מצפור ה1000": "mitzpor-ha-1000",
  "הר גילה": "har-gilo",
  "שכונת באר אלחנן": "shchunat-beer-elhanan",
};

const FAQ_COPY = [
  [
    "איפה לראות שקיעה בגוש עציון?",
    "במפה שלנו מופיעים בגוש עציון שישה מצפורים ותצפיות: תצפית כפר עציון, מצפור צביקה, מצפה עמק ברכה, מצפור ארי פולד, שכונת כרמים בכרמי צור ומצפור ה1000. השמש שוקעת במערב, והנוף מהם נפתח אל השפלה.",
  ],
  [
    "מתי שוקעת השמש בגוש עציון?",
    "לפי לוחות הזריחה והשקיעה לירושלים לשנת 2026, באמצע דצמבר השקיעה היא בין 16:39 ל16:43, באמצע מרץ בין 17:51 ל17:55, באמצע יוני בין 19:47 ל19:52, ובאמצע ספטמבר בין 18:37 ל18:41. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
  ],
  [
    "יש שקיעה בגוש עציון גם בחורף?",
    "כן. השמש שוקעת בכל עונות השנה, ובחורף היא שוקעת מוקדם, בתחילת דצמבר בין 16:34 ל16:39. לפי עמוד מצפה עמק ברכה, השקיעה שם נראית הכי טוב בחורף. כדאי לבדוק תחזית מזג אוויר לפני היציאה.",
  ],
  [
    "לאיזה כיוון שוקעת השמש בגוש עציון?",
    "לכיוון מערב. לפי נתוני Time and Date לירושלים, באמצע החורף השמש שוקעת בכיוון דרום מערב, בזווית של כ243 מעלות, ובאמצע הקיץ בכיוון צפון מערב, בזווית של כ298 מעלות.",
  ],
  [
    "איפה אפשר לראות שקיעה בגוש עציון עם חניה?",
    "בתצפית כפר עציון יש חניה קרובה, בהמשך ליד הנקודה, קרוב לבית הספר שדה. במצפור צביקה חונים בנקודת חניה לפני המצפור והולכים משם. במצפה עמק ברכה יש חניה בחניון קניון הרים. בשכונת כרמים בכרמי צור חונים באזור הרחוב, ליד גן שעשועים עם ספסלים. במצפור ה1000 יש חניה ליד המצפור. במצפור ארי פולד אין לנו עדיין מידע על חניה.",
  ],
  [
    "אילו נקודות לשקיעה בגוש עציון נגישות לכיסא גלגלים?",
    "מצפה עמק ברכה נמצא בתוך קניון הרים, ונגיש לכיסא גלגלים. במצפור צביקה, למיטב ידיעתנו, הירידה אינה מתאימה לעגלה. בשאר הנקודות אין לנו עדיין מידע על נגישות.",
  ],
  [
    "יש תשלום על הכניסה לנקודות השקיעה בגוש עציון?",
    "אין. אין תשלום על הכניסה לנקודות שבמדריך.",
  ],
  [
    "אפשר לראות את הים מגוש עציון בשקיעה?",
    "לפי עמוד שכונת כרמים בכרמי צור, התצפית מהרי גוש עציון נפתחת עד הים התיכון, ובימים טובים אפשר לראות את השמש נעלמת בים. זה תלוי באיכות הראות באותו יום.",
  ],
  [
    "האם השקיעה בהרים מאוחרת יותר מבחוף הים?",
    "ההבדל קטן, דקות בודדות. לפי לוח 2net, השקיעה הנראית בירושלים ב21 בדצמבר היא 16:43 ובתל אביב 16:41, וב21 ביוני 19:52 בירושלים ו19:51 בתל אביב. אין לנו לוח שקיעה נפרד לגוש עציון עצמו.",
  ],
  [
    "אילו נקודות קרובות לגוש עציון?",
    "הר גילה, בצפון, והמצפה בפני קדם, במזרח, מופיעים באתר עם אזור גוש עציון. שכונת באר אלחנן נמצאת בעתניאל, הרבה יותר דרומה. הנקודות האלה מופיעות בקצרה בהמשך המדריך.",
  ],
] as const;

function copyText(parts: readonly CopyPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

function linkHrefs(parts: readonly CopyPart[]): string[] {
  return parts.flatMap((part) => (typeof part === "string" ? [] : [part.href]));
}

describe("gush etzion sunset guide", () => {
  it("uses the approved title, description, and the Judea region", () => {
    expect(GUSH_ETZION_SUNSET_GUIDE.path).toBe("/guides/gush-etzion-sunset");
    expect(GUSH_ETZION_SUNSET_GUIDE.title).toBe(
      "איפה לראות שקיעה בגוש עציון: 6 מצפורים ותצפיות בהרים",
    );
    expect(GUSH_ETZION_SUNSET_GUIDE.title.startsWith("טיוטה")).toBe(false);
    expect(GUSH_ETZION_SUNSET_GUIDE.description).toBe(
      "איפה לראות שקיעה בגוש עציון? תצפית כפר עציון, מצפה עמק ברכה, מצפור ארי פולד, מצפור צביקה, כרמי צור ומצפור ה1000, עם שעות שקיעה לפי עונה.",
    );
    expect(GUSH_ETZION_SUNSET_GUIDE.description.length).toBeLessThanOrEqual(160);
    expect(GUSH_ETZION_SUNSET_GUIDE.regionPath).toBe("/regions/judea");
    expect(GUSH_ETZION_SUNSET_GUIDE.regionName).toBe(getRegionBySlug("judea")?.name);
    expect(GUSH_ETZION_SUNSET_GUIDE.regionSlug).toBe("judea");
    expect(GUSH_ETZION_SUNSET_GUIDE.regionLinkLabel).toBe("עמוד יהודה");
    expect(GUSH_ETZION_SUNSET_GUIDE.addSpotPath).toBe("/spots/new");
    expect(GUSH_ETZION_SUNSET_GUIDE.jerusalemGuidePath).toBe("/guides/jerusalem-sunset");
    expect(GUSH_ETZION_SUNSET_GUIDE.jerusalemGuideLabel).toBe("מדריך השקיעות בירושלים");
    expect(GUSH_ETZION_SUNSET_GUIDE.llmsLabel).toBe("איפה לראות שקיעה בגוש עציון");
    expect(GUSH_ETZION_SUNSET_GUIDE.llmsNote).not.toMatch(/\d/);
    expect(GUSH_ETZION_SUNSET_GUIDE.llmsLabel).not.toMatch(/\d/);
    expect(GUSH_ETZION_SUNSET_GUIDE.datePublished).toBe("2026-12-06");
    expect(GUSH_ETZION_SUNSET_GUIDE.dateModified).toBe("2026-12-06");
  });

  it("keeps the draft wording and links each spot to a published slug", () => {
    expect(START_PARAGRAPHS.map(copyText)).toEqual([
      "איפה לראות שקיעה בגוש עציון? במפה שלנו יש שישה מצפורים ותצפיות באזור: תצפית כפר עציון, מצפור צביקה, מצפה עמק ברכה, מצפור ארי פולד, שכונת כרמים בכרמי צור ומצפור ה1000. כולם בטווח של כ5 קילומטר בקו אווירי מתצפית כפר עציון. השמש שוקעת במערב, והנוף נפתח אל השפלה.",
      "באמצע החורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לירושלים לשנת 2026, ב21 בדצמבר היא בין 16:39 ל16:43, וב21 ביוני בין 19:47 ל19:52. הפירוט והמקורות בהמשך.",
      "אלה נקודות מהמפה הקהילתית, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות מבוססים על מה שאומת לנו, ואינם מחליפים בדיקה במקום לפני היציאה. אין תשלום על הכניסה לנקודות שבמדריך. כל הנקודות ביהודה מופיעות בעמוד יהודה.",
    ]);
    expect(SEASON_INTRO).toBe(
      "אין לנו לוח שקיעה נפרד לגוש עציון, ולכן הנתונים כאן הם של ירושלים, העיר הקרובה שיש לה לוחות. בכל שורה המספר הנמוך הוא שקיעה מחושבת לפי אתר Time and Date, והגבוה הוא שקיעה נראית לפי לוח 2net, שניהם לירושלים 2026:",
    );
    expect(SEASON_ROWS).toEqual([
      "21 בדצמבר: בין 16:39 ל16:43",
      "21 במרץ: בין 17:51 ל17:55",
      "21 ביוני: בין 19:47 ל19:52",
      "21 בספטמבר: בין 18:37 ל18:41",
    ]);
    expect([...SEASON_AFTER]).toEqual([
      "בסוף נובמבר ובתחילת דצמבר השקיעה מוקדמת עוד יותר, בין 16:34 ל16:39. 21 במרץ הוא עדיין לפני המעבר לשעון קיץ.",
      "ההבדל בין שקיעה בהרים לשקיעה בחוף קטן, דקות בודדות. לפי לוח 2net, ב21 בדצמבר השקיעה הנראית היא 16:43 בירושלים ו16:41 בתל אביב. אלה דוגמאות, והשעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
      "כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה, כדי להתמקם. זו המלצה שלנו, לא זמן מדוד בנקודות.",
    ]);
    expect(copyText(NEARBY_INTRO)).toBe(
      "שלוש נקודות נוספות מופיעות בעמוד יהודה. המרחקים הם בקו אווירי מתצפית כפר עציון, לפי קואורדינטות המפה.",
    );
    expect(NEARBY_PARAGRAPHS.map(copyText)).toEqual([
      "הר גילה: כ10 קילומטר צפונה. לפי העמוד, נקודה הצופה על הרי גוש עציון ועל ירושלים, עם מרחבים פתוחים. היא בקצה הצפוני של האזור, לכיוון ירושלים. לשקיעות נוספות בעיר ראו את מדריך השקיעות בירושלים.",
      "פני קדם: כ10 קילומטר מזרחה. לפי העמוד, יישוב בגוש עציון המפורסם בעיקר בזכות הזריחות שלו, אבל גם שקיעות יפות לא חסרות.",
      "שכונת באר אלחנן: כ24 קילומטר דרומה, בעתניאל. לפי העמוד, שכונה על הר גבוה שמשקיף 360 מעלות על ההרים סביב, ושקיעה יפה במיוחד. היא רחוקה יחסית, ולכן לא נכללה ברשימה הראשית.",
    ]);
    expect(`${CLOSING_BEFORE}${GUSH_ETZION_SUNSET_GUIDE.addSpotLabel}${CLOSING_AFTER}`).toBe(
      "יש עוד מצפורים ופינות שאנחנו לא מכירים. אם יש לכם מקום אהוב לשקיעה בגוש עציון, הוסיפו אותו למפה. כתבו איפה חונים, איך מגיעים ומה מצב הנגישות. הפרטים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים.",
    );

    expect(GUSH_ETZION_SUNSET_PLACES.map((place) => place.heading)).toEqual([
      "תצפית כפר עציון: נוף אל השפלה",
      "מצפור צביקה: ירידה מהכביש אל עמק האלה",
      "מצפה עמק ברכה: שקיעה בתוך קניון הרים",
      "מצפור ארי פולד: בשמורת עוז וגאו״ן",
      "שכונת כרמים בכרמי צור: עד הים התיכון",
      "מצפור ה1000: תצפית של 360 מעלות",
    ]);
    expect(GUSH_ETZION_SUNSET_FAQS.map((faq) => [faq.question, faq.answer])).toEqual(
      FAQ_COPY.map((pair) => [...pair]),
    );

    for (const place of GUSH_ETZION_SUNSET_PLACES) {
      const slug = PUBLISHED_SLUGS[place.name];
      expect(slug, place.name).toBeTruthy();
      expect(place.path).toBe(`/spots/${slug}`);
      expect(place.path).toBe(spotPublicPath(spotSlugFromName(place.name)));
    }

    expect(spotSlugFromName("תצפית כפר עציון")).toBe("tatzpit-kfar-etzion");
    expect(spotSlugFromName("שכונת כרמים בכרמי צור")).toBe("shchunat-kramim-be-karmi-tzur");
    expect(GUSH_ETZION_SUNSET_PLACES.map((place) => place.path)).not.toContain(
      "/spots/tatzpit-kfar-etzion",
    );
    expect(GUSH_ETZION_SUNSET_PLACES.map((place) => place.path)).not.toContain(
      "/spots/shchunat-kramim-be-karmi-tzur",
    );

    expect(spotSlugFromName("פני קדם")).toBe("pani-kadam");
    expect(GUSH_ETZION_NEARBY.map((place) => place.path)).toEqual([
      "/spots/har-gilo",
      "/spots/pani-kadam",
      "/spots/shchunat-beer-elhanan",
    ]);
    for (const place of GUSH_ETZION_NEARBY) {
      expect(place.path).toBe(spotPublicPath(spotSlugFromName(place.name)));
    }

    const linked = [
      ...START_PARAGRAPHS.flatMap(linkHrefs),
      ...GUSH_ETZION_SUNSET_PLACES.map((place) => place.path),
      ...NEARBY_INTRO.flatMap((part) => (typeof part === "string" ? [] : [part.href])),
      ...NEARBY_PARAGRAPHS.flatMap(linkHrefs),
      GUSH_ETZION_SUNSET_GUIDE.addSpotPath,
    ];
    expect(linked).toContain("/regions/judea");
    expect(linked).toContain("/guides/jerusalem-sunset");
    expect(linked).toContain("/spots/tatzpit-be-kfar-etzion");
    expect(linked).toContain("/spots/mitzpor-tzvika");
    expect(linked).toContain("/spots/mitzpe-emek-bracha");
    expect(linked).toContain("/spots/mitzpor-ari-fuld");
    expect(linked).toContain("/spots/shkia-be-karmi-tzur-be-shchunat-kramim");
    expect(linked).toContain("/spots/mitzpor-ha-1000");
    expect(linked).toContain("/spots/har-gilo");
    expect(linked).toContain("/spots/pani-kadam");
    expect(linked).toContain("/spots/shchunat-beer-elhanan");
    expect(linked).toContain("/spots/new");

    const copy = [
      GUSH_ETZION_SUNSET_GUIDE.title,
      GUSH_ETZION_SUNSET_GUIDE.description,
      ...START_PARAGRAPHS.map(copyText),
      SEASON_INTRO,
      ...SEASON_ROWS,
      ...SEASON_AFTER,
      ...GUSH_ETZION_SUNSET_PLACES.flatMap((place) => [
        place.heading,
        place.linkLabel,
        ...place.facts.map((fact) => `${fact.label}: ${fact.text}`),
      ]),
      copyText(NEARBY_INTRO),
      ...NEARBY_PARAGRAPHS.map(copyText),
      ...GUSH_ETZION_SUNSET_FAQS.flatMap((faq) => [faq.question, faq.answer]),
      CLOSING_BEFORE,
      GUSH_ETZION_SUNSET_GUIDE.addSpotLabel,
      CLOSING_AFTER,
    ].join("\n");

    for (const note of DRAFT_NOTES) {
      expect(copy, note).not.toContain(note);
    }
    expect(copy).toContain("Time and Date");
    expect(copy).toContain("2net");
    expect(copy).not.toContain("drafts/");
  });

  it("builds Article and FAQPage JSON-LD that matches the visible FAQ", () => {
    const data = guideArticleJsonLd({
      title: GUSH_ETZION_SUNSET_GUIDE.title,
      description: GUSH_ETZION_SUNSET_GUIDE.description,
      path: GUSH_ETZION_SUNSET_GUIDE.path,
      datePublished: GUSH_ETZION_SUNSET_GUIDE.datePublished,
      dateModified: GUSH_ETZION_SUNSET_GUIDE.dateModified,
      regionName: GUSH_ETZION_SUNSET_GUIDE.regionName,
      regionPath: GUSH_ETZION_SUNSET_GUIDE.regionPath,
      places: GUSH_ETZION_SUNSET_PLACES,
      faqs: GUSH_ETZION_SUNSET_FAQS,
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
    expect(article?.headline).toBe(GUSH_ETZION_SUNSET_GUIDE.title);
    expect(article?.description).toBe(GUSH_ETZION_SUNSET_GUIDE.description);
    expect(article?.["@id"]).toBe(absoluteUrl(`${GUSH_ETZION_SUNSET_GUIDE.path}#article`));
    expect(article?.datePublished).toBe("2026-12-06");
    expect(article?.dateModified).toBe("2026-12-06");
    expect(article?.image?.url).toBe(
      absoluteUrl(`${GUSH_ETZION_SUNSET_GUIDE.path}/opengraph-image`),
    );
    expect(article?.image?.url).not.toContain("localhost");

    const faq = data["@graph"][1];
    expect(faq?.["@id"]).toBe(absoluteUrl(`${GUSH_ETZION_SUNSET_GUIDE.path}#faq`));
    expect(faq?.mainEntity).toHaveLength(10);
    expect(faq?.mainEntity?.map((item) => item.name)).toEqual(
      GUSH_ETZION_SUNSET_FAQS.map((item) => item.question),
    );
    expect(faq?.mainEntity?.map((item) => item.acceptedAnswer.text)).toEqual(
      GUSH_ETZION_SUNSET_FAQS.map((item) => item.answer),
    );
    expect(faq?.mainEntity?.map((item) => [item.name, item.acceptedAnswer.text])).toEqual(
      FAQ_COPY.map((pair) => [...pair]),
    );

    const list = data["@graph"][2];
    expect(list?.numberOfItems).toBe(6);
    list?.itemListElement?.forEach((entry, index) => {
      const place = GUSH_ETZION_SUNSET_PLACES[index];
      expect(entry.item).toMatchObject({
        "@type": "Place",
        name: place?.name,
      });
      expect(entry.url).toContain(place?.path);
      expect(entry.url).not.toContain("localhost");
      expect(entry.url).not.toContain("pani-kadam");
    });

    const crumbs = data["@graph"][3]?.itemListElement ?? [];
    expect(crumbs.map((crumb) => crumb.name)).toEqual([
      "After the Sun",
      GUSH_ETZION_SUNSET_GUIDE.regionName,
      GUSH_ETZION_SUNSET_GUIDE.title,
    ]);
    expect(crumbs[1]?.item).toBe(absoluteUrl("/regions/judea"));

    const serialized = jsonLdString(data);
    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain("localhost");
    expect(serialized).not.toContain("טיוטה לאישור");
    expect(serialized).not.toContain("הצעת נתונים מובנים");
  });
});
