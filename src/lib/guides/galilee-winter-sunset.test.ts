import { describe, expect, it } from "vitest";
import {
  BRIEF_PARAGRAPH,
  CLOSING_AFTER,
  CLOSING_BEFORE,
  GALILEE_WINTER_SUNSET_BRIEF,
  GALILEE_WINTER_SUNSET_FAQS,
  GALILEE_WINTER_SUNSET_GUIDE,
  GALILEE_WINTER_SUNSET_PLACES,
  MORE_PARAGRAPH,
  SEASON_AFTER,
  SEASON_INTRO,
  SEASON_ROWS,
  START_PARAGRAPHS,
  type CopyPart,
} from "@/lib/guides/galilee-winter-sunset";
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
 * Stored names. מצפור גיא, עכו, and מצפה חרובים are in the frozen published
 * slug table. קיבוץ אילון is not; `spotSlugFromName` still yields the live slug.
 */
const PUBLISHED_SLUGS: Readonly<Record<string, string>> = {
  "קיבוץ אילון": "kibotz-ailon",
  "מצפור גיא": "mitzpor-gai",
  עכו: "akko",
  "מצפה חרובים": "mitzpe-haruvim",
};

const FAQ_COPY = [
  [
    "איפה לראות שקיעת חורף בגליל ובקיבוצים?",
    "במפה שלנו יש בגליל את קיבוץ אילון ואת מצפור גיא בכפר ורדים, ובצפון גם את עכו. קיבוץ אילון צופה על כל האזור, ממצפור גיא נשקף נוף הגליל המערבי, ובעכו, ובעיקר בעיר העתיקה, אפשר לראות דייגים ושקיעות. השמש שוקעת במערב.",
  ],
  [
    "מתי שוקעת השמש בגליל בחורף?",
    "באמצע החורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לצפת, לנהריה ולחיפה לשנת 2026, ב21 בדצמבר השקיעה היא בין 16:35 ל16:41, ובתחילת דצמבר היא מגיעה גם לבין 16:31 ל16:33. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
  ],
  [
    "מתי שוקעת השמש בגליל בשאר העונות?",
    "לפי אותם לוחות לשנת 2026, ב21 במרץ השקיעה היא בין 17:50 ל17:55, ב21 ביוני בין 19:49 ל19:54, וב21 בספטמבר בין 18:36 ל18:41.",
  ],
  [
    "לאיזה כיוון שוקעת השמש בגליל?",
    "לכיוון מערב. באמצע החורף השמש שוקעת בכיוון דרום מערב, בזווית של כ242 מעלות, ובאמצע הקיץ בכיוון צפון מערב, בזווית של כ299 מעלות.",
  ],
  [
    "מה כדאי לדעת לפני שיוצאים לשקיעת חורף בגליל?",
    "בחורף השקיעה מוקדמת, ולכן כדאי לתכנן את היציאה כך שתגיעו לנקודה ותחזרו ממנה בבטחה. כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה. כדאי גם לבדוק את תחזית מזג האוויר לפני היציאה.",
  ],
  [
    "האם קיבוץ אילון נגיש לכיסא גלגלים?",
    "בעמוד של קיבוץ אילון באתר מסומן שיש חניה ושהמקום נגיש לכיסא גלגלים.",
  ],
  [
    "יש מידע על נגישות במצפור גיא?",
    "לא. אין לנו עדיין מידע מאומת על הנגישות במצפור גיא.",
  ],
  [
    "יש תשלום על הכניסה לנקודות שבמדריך?",
    "אין. אין תשלום על הכניסה לנקודות שבמדריך.",
  ],
  [
    "איפה אפשר לראות שקיעה בעכו?",
    "צופים מהעיר העתיקה של עכו. לפי עמוד הנקודה, בעכו, ובעיקר בעיר העתיקה, השקיעות תמיד יפות, ואפשר לראות דייגים ולצלם.",
  ],
  [
    "איפה יש עוד נקודות שקיעה בצפון?",
    "במדריך השקיעות בצפון ובגולן יש נקודות בחיפה, בחוף אכזיב, בכנרת ובגולן, וגם מצפור גיא. במדריך שקיעות החורף על הים יש נקודות לאורך החוף, כולל חוף אכזיב.",
  ],
] as const;

function copyText(parts: readonly CopyPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

function linkHrefs(parts: readonly CopyPart[]): string[] {
  return parts.flatMap((part) => (typeof part === "string" ? [] : [part.href]));
}

describe("galilee winter sunset guide", () => {
  it("uses the approved title, description, and the Haifa and north region", () => {
    expect(GALILEE_WINTER_SUNSET_GUIDE.path).toBe("/guides/galilee-winter-sunset");
    expect(GALILEE_WINTER_SUNSET_GUIDE.title).toBe(
      "שקיעות החורף בגליל ובקיבוצים: קיבוץ אילון, מצפור גיא ועכו",
    );
    expect(GALILEE_WINTER_SUNSET_GUIDE.title.startsWith("טיוטה")).toBe(false);
    expect(GALILEE_WINTER_SUNSET_GUIDE.description).toBe(
      "איפה לראות שקיעת חורף בגליל ובקיבוצים? קיבוץ אילון, מצפור גיא בכפר ורדים ועכו, עם אזכור למצפה חרובים בגלבוע, שעות שקיעה בחורף וקישורים לנקודות.",
    );
    expect(GALILEE_WINTER_SUNSET_GUIDE.description.length).toBeLessThanOrEqual(160);
    expect(GALILEE_WINTER_SUNSET_GUIDE.regionPath).toBe("/regions/haifa-north");
    expect(GALILEE_WINTER_SUNSET_GUIDE.regionName).toBe(getRegionBySlug("haifa-north")?.name);
    expect(GALILEE_WINTER_SUNSET_GUIDE.regionSlug).toBe("haifa-north");
    expect(GALILEE_WINTER_SUNSET_GUIDE.regionLinkLabel).toBe("עמוד חיפה והצפון");
    expect(GALILEE_WINTER_SUNSET_GUIDE.addSpotPath).toBe("/spots/new");
    expect(GALILEE_WINTER_SUNSET_GUIDE.northGuidePath).toBe("/guides/north-golan-sunset");
    expect(GALILEE_WINTER_SUNSET_GUIDE.northGuideLabel).toBe("מדריך השקיעות בצפון ובגולן");
    expect(GALILEE_WINTER_SUNSET_GUIDE.winterCoastGuidePath).toBe("/guides/winter-coast-sunset");
    expect(GALILEE_WINTER_SUNSET_GUIDE.winterCoastGuideLabel).toBe("שקיעות חורף על הים");
    expect(GALILEE_WINTER_SUNSET_GUIDE.datePublished).toBe("2026-12-20");
    expect(GALILEE_WINTER_SUNSET_GUIDE.dateModified).toBe("2026-12-20");
  });

  it("keeps the draft wording and links each spot to a published slug", () => {
    expect(START_PARAGRAPHS.map(copyText)).toEqual([
      "איפה לראות שקיעת חורף בגליל ובקיבוצים? במפה שלנו יש בגליל את קיבוץ אילון ואת מצפור גיא בכפר ורדים, ובצפון גם את עכו. קיבוץ אילון צופה על כל האזור, ממצפור גיא נשקף נוף הגליל המערבי, ובעכו, ובעיקר בעיר העתיקה, אפשר לראות דייגים ושקיעות. השמש שוקעת במערב.",
      "בחורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לצפת, לנהריה ולחיפה לשנת 2026, ב21 בדצמבר היא בין 16:35 ל16:41, ובתחילת דצמבר היא מגיעה גם לבין 16:31 ל16:33. הפירוט בהמשך.",
      "אין תשלום על הכניסה לנקודות שבמדריך.",
      "אלה נקודות מהמפה הקהילתית, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות מבוססים על עמודי הנקודות, ואינם מחליפים בדיקה במקום לפני היציאה. כל הנקודות בצפון מופיעות בעמוד חיפה והצפון.",
    ]);
    expect(SEASON_INTRO).toBe(
      "אין לנו לוח שקיעה נפרד לכל נקודה בגליל, ולכן הנתונים כאן הם של צפת, נהריה וחיפה. בכל שורה מופיע הטווח בין הערכים של שלוש הערים, לפי לוחות הזריחה והשקיעה לשנת 2026:",
    );
    expect(SEASON_ROWS).toEqual([
      "21 בדצמבר: בין 16:35 ל16:41",
      "21 במרץ: בין 17:50 ל17:55",
      "21 ביוני: בין 19:49 ל19:54",
      "21 בספטמבר: בין 18:36 ל18:41",
    ]);
    expect([...SEASON_AFTER]).toEqual([
      "בתחילת דצמבר השקיעה מוקדמת עוד יותר, בין 16:31 ל16:33. 21 במרץ הוא עדיין לפני המעבר לשעון קיץ.",
      "אלה דוגמאות, והשעה משתנה מיום ליום וגם ממקום למקום. כל עמוד נקודה באתר מציג את השעה של היום, ולכן כדאי לבדוק אותה ביום היציאה.",
      "כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה, כדי להתמקם. זו המלצה שלנו, לא זמן מדוד בנקודות. בחורף כדאי גם לבדוק את תחזית מזג האוויר לפני היציאה.",
    ]);
    expect(copyText(BRIEF_PARAGRAPH)).toBe(
      "מצפה חרובים: לפי עמוד הנקודה, מצפה ויעד תיירותי בבית השיטה, שצופה על העמק ועל הרי הגלבוע בתצפית פנורמית. הוא נמצא דרומית לגליל, בעמק.",
    );
    expect(copyText(MORE_PARAGRAPH)).toBe(
      "לנקודות בחיפה, בחוף אכזיב, בכנרת ובגולן, ראו את מדריך השקיעות בצפון ובגולן. לשקיעות חורף לאורך חוף הים, כולל חוף אכזיב, ראו את שקיעות חורף על הים.",
    );
    expect(`${CLOSING_BEFORE}${GALILEE_WINTER_SUNSET_GUIDE.addSpotLabel}${CLOSING_AFTER}`).toBe(
      "יש עוד קיבוצים, מושבים ומצפורים שאנחנו לא מכירים. אם יש לכם מקום אהוב לשקיעה בגליל, הוסיפו אותו למפה. כתבו איפה חונים, איך מגיעים ומה מצב הנגישות. הפרטים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים.",
    );

    expect(GALILEE_WINTER_SUNSET_PLACES.map((place) => place.heading)).toEqual([
      "קיבוץ אילון: קיבוץ בגליל שצופה על כל האזור",
      "מצפור גיא: נוף הגליל המערבי מכפר ורדים",
      "עכו: דייגים ושקיעות בעיר העתיקה",
    ]);
    expect(
      GALILEE_WINTER_SUNSET_PLACES.map((place) => place.facts.map((fact) => [fact.label, fact.text])),
    ).toEqual([
      [
        ["מה יש שם", "לפי עמוד הנקודה, קיבוץ יפה בגליל שצופה על כל האזור."],
        [
          "מיקום והגעה",
          "הנקודה נמצאת בכניסה לקיבוץ אילון, באזור גליל. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
        ],
        ["חניה", "בעמוד מסומן שיש חניה."],
        ["נגישות", "בעמוד מסומן שהמקום נגיש לכיסא גלגלים."],
        ["עונה ושעה", "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:37 בדצמבר ו19:52 ביוני."],
        ["טיפ", "זה קיבוץ, כלומר מקום שבו אנשים גרים. כדאי לשמור על השקט ולכבד את התושבים. זו המלצה שלנו."],
        [
          "טיפ צילום",
          "כשהנוף פתוח לכל האזור, כדאי להשאיר בפריים גם את הגבעות שמסביב ולא רק את השמש. זו הצעה שלנו.",
        ],
      ],
      [
        [
          "מה יש שם",
          "לפי עמוד הנקודה, מצפור גיא הוא פינת טבע שקטה בכפר ורדים שבגליל המערבי. המצפור הוקם לזכרו של גיא לוי ז״ל, בן הכפר, וממנו נשקף נוף של הגליל המערבי. זה מקום נעים לעצירה, להליכה קצרה ולתצפית.",
        ],
        ["מיקום והגעה", "בכפר ורדים, בגליל המערבי. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד."],
        ["חניה", "בעמוד מסומן שיש חניה."],
        ["עונה ושעה", "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:37 בדצמבר ו19:51 ביוני."],
        ["טיפ", "זו נקודה לזכר, כדאי להתנהג בה בהתאם. זו המלצה שלנו."],
      ],
      [
        [
          "מה יש שם",
          "לפי עמוד הנקודה, בעכו, ובעיקר בעיר העתיקה, השקיעות תמיד יפות. אפשר לראות דייגים ושקיעות ולצלם.",
        ],
        ["מיקום והגעה", "צופים מהעיר העתיקה של עכו. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד."],
        ["עונה ושעה", "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:38 בדצמבר ו19:52 ביוני."],
        [
          "טיפ צילום",
          "דייג על רקע השקיעה יכול לתת לתמונה סיפור. כדאי לצלם מרחוק ובנימוס, בלי להפריע. זו הצעה שלנו.",
        ],
      ],
    ]);
    expect(copyText(GALILEE_WINTER_SUNSET_PLACES[1]?.after ?? [])).toBe(
      "הנקודה מופיעה גם במדריך השקיעות בצפון ובגולן.",
    );
    expect(GALILEE_WINTER_SUNSET_FAQS.map((faq) => [faq.question, faq.answer])).toEqual(
      FAQ_COPY.map((pair) => [...pair]),
    );

    for (const place of GALILEE_WINTER_SUNSET_PLACES) {
      const slug = PUBLISHED_SLUGS[place.name];
      expect(slug, place.name).toBeTruthy();
      expect(place.path).toBe(`/spots/${slug}`);
      expect(place.path).toBe(spotPublicPath(spotSlugFromName(place.name)));
    }

    expect(GALILEE_WINTER_SUNSET_BRIEF.path).toBe("/spots/mitzpe-haruvim");
    expect(GALILEE_WINTER_SUNSET_BRIEF.path).toBe(
      spotPublicPath(spotSlugFromName(GALILEE_WINTER_SUNSET_BRIEF.name)),
    );
    expect(GALILEE_WINTER_SUNSET_PLACES.map((place) => place.path)).not.toContain(
      GALILEE_WINTER_SUNSET_BRIEF.path,
    );

    const linked = [
      ...START_PARAGRAPHS.flatMap(linkHrefs),
      ...GALILEE_WINTER_SUNSET_PLACES.map((place) => place.path),
      ...GALILEE_WINTER_SUNSET_PLACES.flatMap((place) => linkHrefs(place.after ?? [])),
      ...linkHrefs(BRIEF_PARAGRAPH),
      ...linkHrefs(MORE_PARAGRAPH),
      GALILEE_WINTER_SUNSET_GUIDE.addSpotPath,
    ];
    expect(linked).toContain("/regions/haifa-north");
    expect(linked).toContain("/guides/north-golan-sunset");
    expect(linked).toContain("/guides/winter-coast-sunset");
    expect(linked).toContain("/spots/kibotz-ailon");
    expect(linked).toContain("/spots/mitzpor-gai");
    expect(linked).toContain("/spots/akko");
    expect(linked).toContain("/spots/mitzpe-haruvim");
    expect(linked).toContain("/spots/new");

    const copy = [
      GALILEE_WINTER_SUNSET_GUIDE.title,
      GALILEE_WINTER_SUNSET_GUIDE.description,
      ...START_PARAGRAPHS.map(copyText),
      SEASON_INTRO,
      ...SEASON_ROWS,
      ...SEASON_AFTER,
      ...GALILEE_WINTER_SUNSET_PLACES.flatMap((place) => [
        place.heading,
        place.linkLabel,
        ...place.facts.map((fact) => `${fact.label}: ${fact.text}`),
        copyText(place.after ?? []),
      ]),
      copyText(BRIEF_PARAGRAPH),
      copyText(MORE_PARAGRAPH),
      ...GALILEE_WINTER_SUNSET_FAQS.flatMap((faq) => [faq.question, faq.answer]),
      CLOSING_BEFORE,
      GALILEE_WINTER_SUNSET_GUIDE.addSpotLabel,
      CLOSING_AFTER,
    ].join("\n");

    for (const note of DRAFT_NOTES) {
      expect(copy, note).not.toContain(note);
    }
    expect(copy).not.toContain("drafts/");
    expect(copy).not.toContain("תמונת שער");
  });

  it("builds Article and FAQPage JSON-LD that matches the visible FAQ", () => {
    const data = guideArticleJsonLd({
      title: GALILEE_WINTER_SUNSET_GUIDE.title,
      description: GALILEE_WINTER_SUNSET_GUIDE.description,
      path: GALILEE_WINTER_SUNSET_GUIDE.path,
      datePublished: GALILEE_WINTER_SUNSET_GUIDE.datePublished,
      dateModified: GALILEE_WINTER_SUNSET_GUIDE.dateModified,
      regionName: GALILEE_WINTER_SUNSET_GUIDE.regionName,
      regionPath: GALILEE_WINTER_SUNSET_GUIDE.regionPath,
      places: GALILEE_WINTER_SUNSET_PLACES,
      faqs: GALILEE_WINTER_SUNSET_FAQS,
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
    expect(article?.headline).toBe(GALILEE_WINTER_SUNSET_GUIDE.title);
    expect(article?.description).toBe(GALILEE_WINTER_SUNSET_GUIDE.description);
    expect(article?.["@id"]).toBe(absoluteUrl(`${GALILEE_WINTER_SUNSET_GUIDE.path}#article`));
    expect(article?.datePublished).toBe("2026-12-20");
    expect(article?.dateModified).toBe("2026-12-20");
    expect(article?.image?.url).toBe(
      absoluteUrl(`${GALILEE_WINTER_SUNSET_GUIDE.path}/opengraph-image`),
    );
    expect(article?.image?.url).not.toContain("localhost");

    const faq = data["@graph"][1];
    expect(faq?.["@id"]).toBe(absoluteUrl(`${GALILEE_WINTER_SUNSET_GUIDE.path}#faq`));
    expect(faq?.mainEntity).toHaveLength(10);
    expect(faq?.mainEntity?.map((item) => item.name)).toEqual(
      GALILEE_WINTER_SUNSET_FAQS.map((item) => item.question),
    );
    expect(faq?.mainEntity?.map((item) => item.acceptedAnswer.text)).toEqual(
      GALILEE_WINTER_SUNSET_FAQS.map((item) => item.answer),
    );
    expect(faq?.mainEntity?.map((item) => [item.name, item.acceptedAnswer.text])).toEqual(
      FAQ_COPY.map((pair) => [...pair]),
    );

    const list = data["@graph"][2];
    expect(list?.numberOfItems).toBe(3);
    list?.itemListElement?.forEach((entry, index) => {
      const place = GALILEE_WINTER_SUNSET_PLACES[index];
      expect(entry.item).toMatchObject({
        "@type": "Place",
        name: place?.name,
      });
      expect(entry.url).toContain(place?.path);
      expect(entry.url).not.toContain("localhost");
      expect(entry.url).not.toContain("mitzpe-haruvim");
    });

    const crumbs = data["@graph"][3]?.itemListElement ?? [];
    expect(crumbs.map((crumb) => crumb.name)).toEqual([
      "After the Sun",
      GALILEE_WINTER_SUNSET_GUIDE.regionName,
      GALILEE_WINTER_SUNSET_GUIDE.title,
    ]);
    expect(crumbs[1]?.item).toBe(absoluteUrl("/regions/haifa-north"));

    const serialized = jsonLdString(data);
    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain("localhost");
    expect(serialized).not.toContain("טיוטה לאישור");
    expect(serialized).not.toContain("הצעת נתונים מובנים");
  });
});
