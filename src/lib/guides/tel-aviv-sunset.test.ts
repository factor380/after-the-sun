import { describe, expect, it } from "vitest";
import {
  CLOSING_AFTER,
  CLOSING_BEFORE,
  NEARBY_PARAGRAPHS,
  SEASON_AFTER,
  SEASON_EXAMPLES,
  SEASON_LEAD,
  START_PARAGRAPHS,
  TEL_AVIV_NEARBY_SPOTS,
  TEL_AVIV_SUNSET_FAQS,
  TEL_AVIV_SUNSET_GUIDE,
  TEL_AVIV_SUNSET_PLACES,
  type CopyPart,
} from "@/lib/guides/tel-aviv-sunset";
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
  "הסכמה אינה מבטיחה",
  "תאריך כתיבת הטיוטה",
];

/** Published slugs from the spot-slug backfill the other guides already use. */
const PUBLISHED_SLUGS: Readonly<Record<string, string>> = {
  "נמל יפו": "namal-yafo",
  "חוף גורדון": "hof-gordon",
  "חוף הילטון": "hof-hilton",
  "מרינה הרצליה": "marina-herzliya",
  "גן סידנא עלי": "gan-sidna-ali",
};

function copyText(parts: readonly CopyPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

function linkHrefs(parts: readonly CopyPart[]): string[] {
  return parts.flatMap((part) => (typeof part === "string" ? [] : [part.href]));
}

describe("tel aviv sunset guide", () => {
  it("uses the approved title, description, and the Tel Aviv region", () => {
    expect(TEL_AVIV_SUNSET_GUIDE.path).toBe("/guides/tel-aviv-sunset");
    expect(TEL_AVIV_SUNSET_GUIDE.title).toBe(
      "איפה לראות שקיעה בתל אביב: נקודות מומלצות בחורף ובקיץ",
    );
    expect(TEL_AVIV_SUNSET_GUIDE.title.startsWith("טיוטה")).toBe(false);
    expect(TEL_AVIV_SUNSET_GUIDE.description).toBe(
      "איפה לראות שקיעה בתל אביב? נמל יפו, חוף גורדון וחוף הילטון, עם שעות שקיעה בחורף ובקיץ, מידע על חניה ונגישות וקישורים לנקודות.",
    );
    expect(TEL_AVIV_SUNSET_GUIDE.description.length).toBeLessThanOrEqual(160);
    expect(TEL_AVIV_SUNSET_GUIDE.regionPath).toBe("/regions/tel-aviv");
    expect(TEL_AVIV_SUNSET_GUIDE.regionName).toBe(getRegionBySlug("tel-aviv")?.name);
    expect(TEL_AVIV_SUNSET_GUIDE.regionSlug).toBe("tel-aviv");
    expect(TEL_AVIV_SUNSET_GUIDE.regionLinkLabel).toBe("עמוד תל אביב יפו");
    expect(TEL_AVIV_SUNSET_GUIDE.sharonPath).toBe("/regions/sharon-coast");
    expect(getRegionBySlug("sharon-coast")?.slug).toBe("sharon-coast");
    expect(TEL_AVIV_SUNSET_GUIDE.sharonLinkLabel).toBe("עמוד השרון והחוף");
    expect(TEL_AVIV_SUNSET_GUIDE.addSpotPath).toBe("/spots/new");
    expect(TEL_AVIV_SUNSET_GUIDE.winterGuidePath).toBe("/guides/winter-coast-sunset");
    expect(TEL_AVIV_SUNSET_GUIDE.winterGuideLabel).toBe("שקיעות חורף על הים");
    expect(TEL_AVIV_SUNSET_GUIDE.datePublished).toBe("2026-12-06");
    expect(TEL_AVIV_SUNSET_GUIDE.dateModified).toBe("2026-12-06");
  });

  it("keeps the draft wording and links each spot to a published slug", () => {
    expect(START_PARAGRAPHS.map(copyText)).toEqual([
      "איפה לראות שקיעה בתל אביב? בנמל יפו, בחוף גורדון או בחוף הילטון. אלה שלוש הנקודות שהקהילה סימנה במפה שלנו בעיר. השמש שוקעת במערב, מעל הים התיכון, וחופי העיר פונים לשם.",
      "בחורף השקיעה מוקדמת. לפי לוח הזריחה והשקיעה לתל אביב לשנת 2026, השקיעה הנראית היא בשעה 16:41 ביום 21 בדצמבר, ובשעה 19:51 ביום 21 ביוני. בין לבין היא נעה, ובסוף נובמבר ובתחילת דצמבר היא מגיעה גם לכ־16:37.",
      "מצפון לעיר, בהרצליה, יש עוד שתי נקודות קרובות, ובהמשך הן מופיעות בקצרה. אלה נקודות מהמפה הקהילתית, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות לקוחים מעמודי הנקודות, ואינם מחליפים בדיקה במקום לפני היציאה. כל הנקודות בעיר מופיעות בעמוד תל אביב יפו.",
    ]);
    expect(SEASON_LEAD).toBe(
      "הנה כמה תאריכים לדוגמה, לפי לוח הזריחה והשקיעה לתל אביב לשנת 2026, שקיעה נראית:",
    );
    expect([...SEASON_EXAMPLES]).toEqual([
      "21 בדצמבר: 16:41",
      "21 במרץ: 17:53",
      "21 ביוני: 19:51",
      "21 בספטמבר: 18:40",
    ]);
    expect([...SEASON_AFTER]).toEqual([
      "אלה דוגמאות בלבד. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה, בעמוד הנקודה באתר.",
      "כהמלצת תכנון, כדאי להגיע כחצי שעה עד שלושת רבעי שעה לפני השקיעה, כדי למצוא מקום ולהתמקם. זו המלצה שלנו, לא זמן מדוד בנקודות. לפני היציאה בדקו את תחזית מזג האוויר, וצלמו ממקום בטוח.",
    ]);
    expect(NEARBY_PARAGRAPHS.map(copyText)).toEqual([
      "מצפון לתל אביב, בהרצליה, מופיעות במפה עוד שתי נקודות. הן נמצאות בעמוד השרון והחוף, ולא בעמוד תל אביב.",
      "מרינה הרצליה: לפי העמוד, נקודת עגינה למאות סירות, עם טיילת, מסעדות והרבה נקודות שקיעה רומנטיות. חניון בתשלום, ונגיש לכיסא גלגלים, עם חניות נכים ברחבה.",
      "גן סידנא עלי: לפי העמוד, גן לאומי המחובר לחוף, עם מערות ומצוקים מרשימים. יש חניה ליד המסגד. בעמוד עדיין אין מידע על נגישות.",
      "למדריך רחב יותר לאורך החוף, ראו את שקיעות חורף על הים.",
    ]);
    expect(`${CLOSING_BEFORE}${TEL_AVIV_SUNSET_GUIDE.addSpotLabel}${CLOSING_AFTER}`).toBe(
      "בתל אביב יש עוד הרבה פינות, ורק שלוש מהן במפה כרגע. אם יש לכם מקום אהוב לשקיעה, הוסיפו אותו למפה. כתבו איפה חונים, איך מגיעים ומה מצב הנגישות. הפרטים הקטנים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים.",
    );

    expect(TEL_AVIV_SUNSET_PLACES.map((place) => place.name)).toEqual([
      "נמל יפו",
      "חוף גורדון",
      "חוף הילטון",
    ]);
    expect(TEL_AVIV_SUNSET_PLACES.map((place) => place.heading)).toEqual([
      "נמל יפו: סירות, רציפים ושמיים רחבים",
      "חוף גורדון: אופק פתוח מול קו העיר",
      "חוף הילטון: שתי זוויות לשקיעה",
    ]);
    expect(TEL_AVIV_NEARBY_SPOTS.map((spot) => spot.name)).toEqual([
      "מרינה הרצליה",
      "גן סידנא עלי",
    ]);

    for (const place of [...TEL_AVIV_SUNSET_PLACES, ...TEL_AVIV_NEARBY_SPOTS]) {
      const slug = PUBLISHED_SLUGS[place.name];
      expect(slug, place.name).toBeTruthy();
      expect(spotSlugFromName(place.name), place.name).toBe(slug);
      expect(place.path).toBe(`/spots/${slug}`);
      expect(place.path).toBe(spotPublicPath(spotSlugFromName(place.name)));
      expect(place.path).not.toMatch(/^\/spots\/cm/);
    }

    const linked = [
      ...START_PARAGRAPHS.flatMap(linkHrefs),
      ...TEL_AVIV_SUNSET_PLACES.map((place) => place.path),
      ...NEARBY_PARAGRAPHS.flatMap(linkHrefs),
      TEL_AVIV_SUNSET_GUIDE.addSpotPath,
    ];
    expect(linked).toContain("/regions/tel-aviv");
    expect(linked).toContain("/regions/sharon-coast");
    expect(linked).toContain("/guides/winter-coast-sunset");
    expect(linked).toContain("/spots/namal-yafo");
    expect(linked).toContain("/spots/hof-gordon");
    expect(linked).toContain("/spots/hof-hilton");
    expect(linked).toContain("/spots/marina-herzliya");
    expect(linked).toContain("/spots/gan-sidna-ali");
    expect(linked).toContain("/spots/new");

    const copy = [
      TEL_AVIV_SUNSET_GUIDE.title,
      TEL_AVIV_SUNSET_GUIDE.description,
      ...START_PARAGRAPHS.map(copyText),
      SEASON_LEAD,
      ...SEASON_EXAMPLES,
      ...SEASON_AFTER,
      ...TEL_AVIV_SUNSET_PLACES.flatMap((place) => [
        place.heading,
        place.linkLabel,
        ...place.facts.map((fact) => `${fact.label}: ${fact.text}`),
      ]),
      ...NEARBY_PARAGRAPHS.map(copyText),
      ...TEL_AVIV_SUNSET_FAQS.flatMap((faq) => [faq.question, faq.answer]),
      CLOSING_BEFORE,
      TEL_AVIV_SUNSET_GUIDE.addSpotLabel,
      CLOSING_AFTER,
    ].join("\n");

    for (const note of DRAFT_NOTES) {
      expect(copy, note).not.toContain(note);
    }
    expect(copy).toContain("Time and Date");
    expect(copy).toContain("״ניווט לנקודה״");
    expect(copy).not.toContain("drafts/");
  });

  it("builds Article and FAQPage JSON-LD that matches the visible FAQ", () => {
    const data = guideArticleJsonLd({
      title: TEL_AVIV_SUNSET_GUIDE.title,
      description: TEL_AVIV_SUNSET_GUIDE.description,
      path: TEL_AVIV_SUNSET_GUIDE.path,
      datePublished: TEL_AVIV_SUNSET_GUIDE.datePublished,
      dateModified: TEL_AVIV_SUNSET_GUIDE.dateModified,
      regionName: TEL_AVIV_SUNSET_GUIDE.regionName,
      regionPath: TEL_AVIV_SUNSET_GUIDE.regionPath,
      places: TEL_AVIV_SUNSET_PLACES,
      faqs: TEL_AVIV_SUNSET_FAQS,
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
    expect(article?.headline).toBe(TEL_AVIV_SUNSET_GUIDE.title);
    expect(article?.description).toBe(TEL_AVIV_SUNSET_GUIDE.description);
    expect(article?.["@id"]).toBe(absoluteUrl(`${TEL_AVIV_SUNSET_GUIDE.path}#article`));
    expect(article?.datePublished).toBe("2026-12-06");
    expect(article?.dateModified).toBe("2026-12-06");
    expect(article?.image?.url).toBe(
      absoluteUrl(`${TEL_AVIV_SUNSET_GUIDE.path}/opengraph-image`),
    );
    expect(article?.image?.url).not.toContain("localhost");

    const faq = data["@graph"][1];
    expect(faq?.["@id"]).toBe(absoluteUrl(`${TEL_AVIV_SUNSET_GUIDE.path}#faq`));
    const questions = TEL_AVIV_SUNSET_FAQS.map((item) => item.question);
    const answers = TEL_AVIV_SUNSET_FAQS.map((item) => item.answer);
    expect(faq?.mainEntity?.map((item) => item.name)).toEqual(questions);
    expect(faq?.mainEntity?.map((item) => item.acceptedAnswer.text)).toEqual(answers);
    expect(questions).toEqual([
      "איפה לראות שקיעה בתל אביב?",
      "מתי שוקעת השמש בתל אביב?",
      "יש שקיעה בתל אביב גם בחורף?",
      "איפה אפשר לראות שקיעה בתל אביב עם חניה?",
      "אילו נקודות לשקיעה בתל אביב נגישות לכיסא גלגלים?",
      "לאיזה כיוון שוקעת השמש בתל אביב?",
      "כמה זמן לפני השקיעה כדאי להגיע?",
    ]);
    expect(answers[0]).toBe(
      "במפה שלנו מופיעות בתל אביב יפו שלוש נקודות: נמל יפו, חוף גורדון וחוף הילטון. השמש שוקעת במערב, מעל הים התיכון. בנמל יפו מתוארים סירות ורציפי אבן, בחוף גורדון אופק פתוח, ובחוף הילטון שתי זוויות לשקיעה, מקו המים ומגן העצמאות.",
    );
    expect(answers[1]).toBe(
      "לפי לוח הזריחה והשקיעה לתל אביב לשנת 2026, השקיעה הנראית היא בשעה 16:41 ביום 21 בדצמבר, 17:53 ביום 21 במרץ, 19:51 ביום 21 ביוני ו־18:40 ביום 21 בספטמבר. בסוף נובמבר ובתחילת דצמבר היא מגיעה גם לכ־16:37. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
    );

    const list = data["@graph"][2];
    expect(list?.numberOfItems).toBe(3);
    list?.itemListElement?.forEach((entry, index) => {
      const place = TEL_AVIV_SUNSET_PLACES[index];
      expect(entry.item).toMatchObject({
        "@type": "Place",
        name: place?.name,
      });
      expect(entry.url).toContain(place?.path);
      expect(entry.url).not.toContain("localhost");
    });
    const placeUrls = (list?.itemListElement ?? []).map((entry) => entry.url);
    expect(placeUrls.some((url) => url?.includes("/spots/marina-herzliya"))).toBe(false);
    expect(placeUrls.some((url) => url?.includes("/spots/gan-sidna-ali"))).toBe(false);

    const crumbs = data["@graph"][3]?.itemListElement ?? [];
    expect(crumbs.map((crumb) => crumb.name)).toEqual([
      "After the Sun",
      TEL_AVIV_SUNSET_GUIDE.regionName,
      TEL_AVIV_SUNSET_GUIDE.title,
    ]);
    expect(crumbs[1]?.item).toBe(absoluteUrl("/regions/tel-aviv"));

    const serialized = jsonLdString(data);
    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain("localhost");
    expect(serialized).not.toContain("הצעת נתונים מובנים");
    for (const faqItem of TEL_AVIV_SUNSET_FAQS) {
      expect(serialized).toContain(faqItem.question);
      expect(serialized).toContain(faqItem.answer);
    }
  });
});
