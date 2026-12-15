import { describe, expect, it } from "vitest";
import {
  BRIEF_PARAGRAPH,
  CLOSING_AFTER,
  CLOSING_BEFORE,
  NEARBY_GUIDES,
  SAMARIA_SUNSET_BRIEF,
  SAMARIA_SUNSET_FAQS,
  SAMARIA_SUNSET_GUIDE,
  SAMARIA_SUNSET_PLACES,
  SEASON_AFTER,
  SEASON_INTRO,
  SEASON_ROWS,
  START_PARAGRAPHS,
  type CopyPart,
} from "@/lib/guides/samaria-sunset";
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
 */
const PUBLISHED_SLUGS: Readonly<Record<string, string>> = {
  "המרפסת של המדינה": "ha-mirpeset-shel-ha-medina",
  "פארק אפק": "park-afek",
  "מצפה צור שלום": "mitzpe-tzur-shalom",
  "בריכת הצבים": "breichat-ha-tzavim",
};

const FAQ_COPY = [
  [
    "איפה לראות שקיעה בשומרון?",
    "במפה שלנו מופיעות בשומרון ארבע נקודות: המרפסת של המדינה, פארק אפק, מצפה צור שלום ובריכת הצבים בנחל קנה. השמש שוקעת במערב, והנוף משלוש הנקודות הראשונות נפתח אל מרכז הארץ.",
  ],
  [
    "מתי שוקעת השמש בשומרון?",
    "לפי לוחות הזריחה והשקיעה לירושלים ולתל אביב לשנת 2026, באמצע דצמבר השקיעה היא בין 16:39 ל16:43, באמצע מרץ בין 17:51 ל17:55, באמצע יוני בין 19:47 ל19:52, ובאמצע ספטמבר בין 18:37 ל18:41. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
  ],
  [
    "יש שקיעה בשומרון גם בחורף?",
    "כן. השמש שוקעת בכל עונות השנה, ובחורף היא שוקעת מוקדם, בתחילת דצמבר בין 16:34 ל16:39. כדאי לבדוק תחזית מזג אוויר לפני היציאה.",
  ],
  [
    "לאיזה כיוון שוקעת השמש בשומרון?",
    "לכיוון מערב. לפי נתוני Time and Date לירושלים, באמצע החורף השמש שוקעת בכיוון דרום מערב, בזווית של כ243 מעלות, ובאמצע הקיץ בכיוון צפון מערב, בזווית של כ298 מעלות.",
  ],
  [
    "איפה אפשר לראות שקיעה בשומרון עם חניה?",
    "במרפסת של המדינה יש חניה במקום. בפארק אפק אפשר לחנות בחניון ויקטורי או ליד החנויות הסמוכות. על מצפה צור שלום ועל בריכת הצבים אין לנו עדיין מידע על חניה.",
  ],
  [
    "אילו נקודות לשקיעה בשומרון נגישות?",
    "המרפסת של המדינה נגישה, והשביל מהחניה למצפור מונגש. על שאר הנקודות אין לנו עדיין מידע על נגישות.",
  ],
  [
    "יש תשלום על הכניסה לנקודות השקיעה בשומרון?",
    "אין. אין תשלום על הכניסה לנקודות שבמדריך.",
  ],
  [
    "אילו נקודות צופות אל מרכז הארץ בשקיעה?",
    "לפי עמודי הנקודות, בפארק אפק אפשר לראות את השקיעה על ערי המרכז, המרפסת של המדינה צופה על מערב השומרון וגוש דן, ומצפה צור שלום צופה על המרכז והים.",
  ],
  [
    "כמה זמן לפני השקיעה כדאי להגיע?",
    "המלצת התכנון שלנו היא כחצי שעה לפני השקיעה, כדי למצוא מקום ולהתמקם. בחורף, כשהשקיעה מוקדמת, כדאי לתכנן את היציאה בהתאם.",
  ],
  [
    "יש באתר מדריכי שקיעה לאזורים קרובים?",
    "כן. יש באתר מדריך לשקיעות בירושלים ומדריך לשקיעות בגוש עציון.",
  ],
] as const;

function copyText(parts: readonly CopyPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

function linkHrefs(parts: readonly CopyPart[]): string[] {
  return parts.flatMap((part) => (typeof part === "string" ? [] : [part.href]));
}

describe("samaria sunset guide", () => {
  it("uses the approved title, description, and the Samaria region", () => {
    expect(SAMARIA_SUNSET_GUIDE.path).toBe("/guides/samaria-sunset");
    expect(SAMARIA_SUNSET_GUIDE.title).toBe(
      "איפה לראות שקיעה בשומרון: המרפסת של המדינה, פארק אפק ומצפה צור שלום",
    );
    expect(SAMARIA_SUNSET_GUIDE.title.startsWith("טיוטה")).toBe(false);
    expect(SAMARIA_SUNSET_GUIDE.description).toBe(
      "איפה לראות שקיעה בשומרון? המרפסת של המדינה, פארק אפק ומצפה צור שלום, עם אזכור לבריכת הצבים בנחל קנה, שעות שקיעה לפי עונה ומידע על חניה.",
    );
    expect(SAMARIA_SUNSET_GUIDE.description.length).toBeLessThanOrEqual(160);
    expect(SAMARIA_SUNSET_GUIDE.regionPath).toBe("/regions/samaria");
    expect(SAMARIA_SUNSET_GUIDE.regionName).toBe(getRegionBySlug("samaria")?.name);
    expect(SAMARIA_SUNSET_GUIDE.regionSlug).toBe("samaria");
    expect(SAMARIA_SUNSET_GUIDE.regionLinkLabel).toBe("עמוד שומרון ובנימין");
    expect(SAMARIA_SUNSET_GUIDE.addSpotPath).toBe("/spots/new");
    expect(SAMARIA_SUNSET_GUIDE.jerusalemGuidePath).toBe("/guides/jerusalem-sunset");
    expect(SAMARIA_SUNSET_GUIDE.jerusalemGuideLabel).toBe("שקיעות בירושלים");
    expect(SAMARIA_SUNSET_GUIDE.gushGuidePath).toBe("/guides/gush-etzion-sunset");
    expect(SAMARIA_SUNSET_GUIDE.gushGuideLabel).toBe("שקיעות בגוש עציון");
    expect(SAMARIA_SUNSET_GUIDE.datePublished).toBe("2026-12-13");
    expect(SAMARIA_SUNSET_GUIDE.dateModified).toBe("2026-12-13");
  });

  it("keeps the draft wording and links each spot to a published slug", () => {
    expect(START_PARAGRAPHS.map(copyText)).toEqual([
      "איפה לראות שקיעה בשומרון? במפה שלנו יש בשומרון ארבע נקודות: המרפסת של המדינה, פארק אפק, מצפה צור שלום ובריכת הצבים בנחל קנה. על שלוש הראשונות יש כאן פירוט, ואת בריכת הצבים הזכרנו בקצרה. השמש שוקעת במערב, והנוף נפתח אל מרכז הארץ.",
      "פארק אפק נמצא בתחילת הדרך מהמרכז לכיוון השומרון, בקצה האזור, ולכן הוא לא לגמרי בשומרון. בכל זאת כדאי להכיר אותו.",
      "באמצע החורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לירושלים ולתל אביב לשנת 2026, ב21 בדצמבר היא בין 16:39 ל16:43, וב21 ביוני בין 19:47 ל19:52. הפירוט והמקורות בהמשך.",
      "אין תשלום על הכניסה לנקודות שבמדריך.",
      "אלה נקודות מהמפה הקהילתית, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות מבוססים על מה שאומת לנו, ואינם מחליפים בדיקה במקום לפני היציאה. כל הנקודות מופיעות בעמוד שומרון ובנימין.",
    ]);
    expect(SEASON_INTRO).toBe(
      "אין לנו לוח שקיעה נפרד לשומרון, ולכן הנתונים כאן הם של ירושלים, ועם בדיקה מול תל אביב. בכל שורה המספר הנמוך הוא שקיעה מחושבת לפי אתר Time and Date, והגבוה הוא שקיעה נראית לפי לוח 2net, לשנת 2026:",
    );
    expect(SEASON_ROWS).toEqual([
      "21 בדצמבר: בין 16:39 ל16:43",
      "21 במרץ: בין 17:51 ל17:55",
      "21 ביוני: בין 19:47 ל19:52",
      "21 בספטמבר: בין 18:37 ל18:41",
    ]);
    expect([...SEASON_AFTER]).toEqual([
      "בסוף נובמבר ובתחילת דצמבר השקיעה מוקדמת עוד יותר, בין 16:34 ל16:39. 21 במרץ הוא עדיין לפני המעבר לשעון קיץ.",
      "אלה דוגמאות, והשעה משתנה מיום ליום. כל עמוד נקודה באתר מציג את השעה של היום, ולכן כדאי לבדוק אותה ביום היציאה.",
      "כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה, כדי להתמקם. זו המלצה שלנו, לא זמן מדוד בנקודות.",
    ]);
    expect(copyText(BRIEF_PARAGRAPH)).toBe(
      "בריכת הצבים נמצאת בתוך נחל קנה, והיא מסומנת במפה כנקודת שקיעה באזור שומרון. אין לה עדיין תיאור בעמוד, ולכן לא כתבנו עליה יותר מזה.",
    );
    expect(`${CLOSING_BEFORE}${SAMARIA_SUNSET_GUIDE.addSpotLabel}${CLOSING_AFTER}`).toBe(
      "יש עוד מצפורים ופינות שאנחנו לא מכירים. אם יש לכם מקום אהוב לשקיעה בשומרון, הוסיפו אותו למפה. כתבו איפה חונים, איך מגיעים ומה מצב הנגישות. הפרטים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים.",
    );
    expect(copyText(NEARBY_GUIDES)).toBe(
      "אזורים קרובים: שקיעות בירושלים ושקיעות בגוש עציון.",
    );

    expect(SAMARIA_SUNSET_PLACES.map((place) => place.heading)).toEqual([
      "המרפסת של המדינה: פנורמה על מערב השומרון",
      "פארק אפק: שקיעה על ערי המרכז",
      "מצפה צור שלום: נוף אל המרכז והים",
    ]);
    expect(SAMARIA_SUNSET_PLACES.map((place) => place.facts.map((fact) => [fact.label, fact.text]))).toEqual([
      [
        ["מה יש שם", "לפי עמוד הנקודה, תצפית פנורמית חזקה על מערב השומרון ועל גוש דן. זה מקום תיירותי."],
        ["מיקום והגעה", "הנקודה מסומנת באזור שומרון. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד."],
        ["חניה", "יש חניה במקום."],
        ["נגישות", "המקום נגיש, והשביל מהחניה למצפור מונגש."],
        ["עונה ושעה", "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:40 בדצמבר ו19:50 ביוני."],
        ["טיפ צילום", "בתצפית פנורמית כדאי להשאיר בפריים קו אופק ארוך, כדי ללכוד את הרוחב. זו הצעה שלנו."],
      ],
      [
        [
          "מה יש שם",
          "לפי העמוד, בתחילת הדרך מהמרכז לכיוון השומרון יש פארק משרדים ומסחר. אם הולכים בתוכו, יש נקודות שבהן אפשר לראות את השקיעה על ערי המרכז. ליד הבנק יש מרפסת שכדאי לצפות ממנה. למיטב ידיעתנו, המרפסת פתוחה לציבור בשעת השקיעה.",
        ],
        ["מיקום והגעה", "בקצה האזור, בתחילת הדרך מהמרכז לשומרון. את הנקודה המדויקת בתוך הפארק אפשר למצוא בניווט שבעמוד."],
        ["חניה", "אפשר לחנות בויקטורי או ליד שאר החנויות בפארק."],
        ["עונה ושעה", "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:40 בדצמבר ו19:50 ביוני."],
        ["טיפ", "זה פארק משרדים ומסחר, ולכן כדאי להתנהג בו בנימוס ולכבד את המקום. זו המלצה שלנו."],
      ],
      [
        [
          "מה יש שם",
          "לפי העמוד, נקודה שמתצפתת על המרכז ועל הים מכיוון מזרח השומרון. זו נקודה לזכר שני חיילים, צור אברהם ושלום מנחם.",
        ],
        ["מיקום והגעה", "הנקודה מסומנת באזור אלקנה. יש שלט שמכווין אליה מהכביש. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד."],
        ["עונה ושעה", "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:40 בדצמבר ו19:50 ביוני."],
        ["טיפ", "זו נקודה לזכר, כדאי להתנהג בה בהתאם. זו המלצה שלנו."],
      ],
    ]);
    expect(SAMARIA_SUNSET_FAQS.map((faq) => [faq.question, faq.answer])).toEqual(
      FAQ_COPY.map((pair) => [...pair]),
    );

    for (const place of SAMARIA_SUNSET_PLACES) {
      const slug = PUBLISHED_SLUGS[place.name];
      expect(slug, place.name).toBeTruthy();
      expect(place.path).toBe(`/spots/${slug}`);
      expect(place.path).toBe(spotPublicPath(spotSlugFromName(place.name)));
    }

    expect(SAMARIA_SUNSET_BRIEF.path).toBe("/spots/breichat-ha-tzavim");
    expect(SAMARIA_SUNSET_BRIEF.path).toBe(
      spotPublicPath(spotSlugFromName(SAMARIA_SUNSET_BRIEF.name)),
    );
    expect(SAMARIA_SUNSET_PLACES.map((place) => place.path)).not.toContain(
      SAMARIA_SUNSET_BRIEF.path,
    );

    const linked = [
      ...START_PARAGRAPHS.flatMap(linkHrefs),
      ...SAMARIA_SUNSET_PLACES.map((place) => place.path),
      ...linkHrefs(BRIEF_PARAGRAPH),
      ...linkHrefs(NEARBY_GUIDES),
      SAMARIA_SUNSET_GUIDE.addSpotPath,
    ];
    expect(linked).toContain("/regions/samaria");
    expect(linked).toContain("/guides/jerusalem-sunset");
    expect(linked).toContain("/guides/gush-etzion-sunset");
    expect(linked).toContain("/spots/ha-mirpeset-shel-ha-medina");
    expect(linked).toContain("/spots/park-afek");
    expect(linked).toContain("/spots/mitzpe-tzur-shalom");
    expect(linked).toContain("/spots/breichat-ha-tzavim");
    expect(linked).toContain("/spots/new");

    const copy = [
      SAMARIA_SUNSET_GUIDE.title,
      SAMARIA_SUNSET_GUIDE.description,
      ...START_PARAGRAPHS.map(copyText),
      SEASON_INTRO,
      ...SEASON_ROWS,
      ...SEASON_AFTER,
      ...SAMARIA_SUNSET_PLACES.flatMap((place) => [
        place.heading,
        place.linkLabel,
        ...place.facts.map((fact) => `${fact.label}: ${fact.text}`),
      ]),
      copyText(BRIEF_PARAGRAPH),
      ...SAMARIA_SUNSET_FAQS.flatMap((faq) => [faq.question, faq.answer]),
      CLOSING_BEFORE,
      SAMARIA_SUNSET_GUIDE.addSpotLabel,
      CLOSING_AFTER,
      copyText(NEARBY_GUIDES),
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
      title: SAMARIA_SUNSET_GUIDE.title,
      description: SAMARIA_SUNSET_GUIDE.description,
      path: SAMARIA_SUNSET_GUIDE.path,
      datePublished: SAMARIA_SUNSET_GUIDE.datePublished,
      dateModified: SAMARIA_SUNSET_GUIDE.dateModified,
      regionName: SAMARIA_SUNSET_GUIDE.regionName,
      regionPath: SAMARIA_SUNSET_GUIDE.regionPath,
      places: SAMARIA_SUNSET_PLACES,
      faqs: SAMARIA_SUNSET_FAQS,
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
    expect(article?.headline).toBe(SAMARIA_SUNSET_GUIDE.title);
    expect(article?.description).toBe(SAMARIA_SUNSET_GUIDE.description);
    expect(article?.["@id"]).toBe(absoluteUrl(`${SAMARIA_SUNSET_GUIDE.path}#article`));
    expect(article?.datePublished).toBe("2026-12-13");
    expect(article?.dateModified).toBe("2026-12-13");
    expect(article?.image?.url).toBe(absoluteUrl(`${SAMARIA_SUNSET_GUIDE.path}/opengraph-image`));
    expect(article?.image?.url).not.toContain("localhost");

    const faq = data["@graph"][1];
    expect(faq?.["@id"]).toBe(absoluteUrl(`${SAMARIA_SUNSET_GUIDE.path}#faq`));
    expect(faq?.mainEntity).toHaveLength(10);
    expect(faq?.mainEntity?.map((item) => item.name)).toEqual(
      SAMARIA_SUNSET_FAQS.map((item) => item.question),
    );
    expect(faq?.mainEntity?.map((item) => item.acceptedAnswer.text)).toEqual(
      SAMARIA_SUNSET_FAQS.map((item) => item.answer),
    );
    expect(faq?.mainEntity?.map((item) => [item.name, item.acceptedAnswer.text])).toEqual(
      FAQ_COPY.map((pair) => [...pair]),
    );

    const list = data["@graph"][2];
    expect(list?.numberOfItems).toBe(3);
    list?.itemListElement?.forEach((entry, index) => {
      const place = SAMARIA_SUNSET_PLACES[index];
      expect(entry.item).toMatchObject({
        "@type": "Place",
        name: place?.name,
      });
      expect(entry.url).toContain(place?.path);
      expect(entry.url).not.toContain("localhost");
      expect(entry.url).not.toContain("breichat-ha-tzavim");
    });

    const crumbs = data["@graph"][3]?.itemListElement ?? [];
    expect(crumbs.map((crumb) => crumb.name)).toEqual([
      "After the Sun",
      SAMARIA_SUNSET_GUIDE.regionName,
      SAMARIA_SUNSET_GUIDE.title,
    ]);
    expect(crumbs[1]?.item).toBe(absoluteUrl("/regions/samaria"));

    const serialized = jsonLdString(data);
    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain("localhost");
    expect(serialized).not.toContain("טיוטה לאישור");
    expect(serialized).not.toContain("הצעת נתונים מובנים");
  });
});
