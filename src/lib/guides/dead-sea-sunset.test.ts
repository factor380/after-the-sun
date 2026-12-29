import { describe, expect, it } from "vitest";
import {
  CLOSING_AFTER,
  CLOSING_BEFORE,
  DEAD_SEA_REGIONS,
  DEAD_SEA_SUNSET_BRIEFS,
  DEAD_SEA_SUNSET_FAQS,
  DEAD_SEA_SUNSET_GUIDE,
  DEAD_SEA_SUNSET_PLACES,
  GAN_HATZUK_FACTS,
  GAN_HATZUK_PARAGRAPH,
  MORE_PARAGRAPH,
  PANI_KADAM_PARAGRAPH,
  SEASON_AFTER,
  SEASON_INTRO,
  SEASON_ROWS,
  START_PARAGRAPHS,
  type CopyPart,
} from "@/lib/guides/dead-sea-sunset";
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
 * Stored names. None of the four are in the frozen published-slug table;
 * `spotSlugFromName` still yields the live slug.
 */
const PUBLISHED_SLUGS: Readonly<Record<string, string>> = {
  "מצפה האפס": "mitzpe-hapas",
  "מרפסת ים המלח במצפה יריחו": "mirpeset-im-hamalach-be-mitzpe-iricho",
  "פני קדם": "pani-kadam",
  "גן הצוק כפר אדומים": "gan-ha-tzuk-kfar-adomim",
};

const FAQ_COPY = [
  [
    "איפה לראות שקיעה בים המלח בחורף?",
    "במפה שלנו יש שתי נקודות שצופות על ים המלח: מצפה האפס, ומרפסת ים המלח במצפה יריחו. בשתי הנקודות הנוף בדרך כלל נצבע באדום בשקיעה, אבל לא רואים את השמש עצמה.",
  ],
  [
    "האם רואים את השמש עצמה בשקיעה בים המלח?",
    "במצפה האפס ובמרפסת ים המלח במצפה יריחו, בדרך כלל לא. בשתי הנקודות האלה הנוף נצבע באדום בשקיעה, אבל לא רואים את השמש עצמה. לפי עמוד הנקודה של מצפה האפס, לא רואים שם את השמש עצמה, אבל הנוף יפה מאוד.",
  ],
  [
    "מתי שוקעת השמש בים המלח בחורף?",
    "באמצע החורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לירושלים ולערד לשנת 2026, ב21 בדצמבר השקיעה היא בין 16:39 ל16:40, ובתחילת דצמבר היא מגיעה גם לבין 16:34 ל16:36. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
  ],
  [
    "מתי שוקעת השמש בים המלח בשאר העונות?",
    "לפי אותם לוחות לשנת 2026, ב21 במרץ השקיעה היא ב17:51, ב21 ביוני בין 19:46 ל19:47, וב21 בספטמבר ב18:37.",
  ],
  [
    "לאיזה כיוון שוקעת השמש בים המלח?",
    "לכיוון מערב. באמצע החורף השמש שוקעת בכיוון דרום מערב, בזווית של כ243 מעלות, ובאמצע הקיץ בכיוון צפון מערב, בזווית של כ298 מעלות.",
  ],
  [
    "מה כדאי לדעת לפני שיוצאים לשקיעה בים המלח בחורף?",
    "בחורף השקיעה מוקדמת, ולכן כדאי לתכנן את היציאה כך שתגיעו לנקודה ותחזרו ממנה בבטחה. כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה. כדאי גם לבדוק את תחזית מזג האוויר לפני היציאה.",
  ],
  [
    "האם מרפסת ים המלח במצפה יריחו נגישה לכיסא גלגלים?",
    "כן. במרפסת ים המלח במצפה יריחו יש חניה, והמקום נגיש לכיסא גלגלים. במצפה האפס יש חניה, והמקום נגיש חלקית לכיסא גלגלים. בגן הצוק כפר אדומים יש חניה קרובה, שממנה יורדים ברחוב המעיין, ואחרי כדקה הליכה מגיעים לגן. הספסלים ונקודת התצפית שם מונגשים לכיסא גלגלים, והדרך חזרה לחניה היא בעלייה מתונה.",
  ],
  [
    "יש תשלום על הכניסה לנקודות שבמדריך?",
    "אין. אין תשלום על הכניסה לנקודות שבמדריך.",
  ],
  [
    "איפה יש עוד נקודות שקיעה באזור?",
    "במדריך השקיעות בגוש עציון יש מצפורים ותצפיות בגוש עציון. במדריך השקיעות בדרום ובשפלה יש נקודות בדרום, ובמדריך השקיעות בנגב ובמצפה רמון יש נקודות במדבר.",
  ],
] as const;

function copyText(parts: readonly CopyPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

function linkHrefs(parts: readonly CopyPart[]): string[] {
  return parts.flatMap((part) => (typeof part === "string" ? [] : [part.href]));
}

describe("dead sea sunset guide", () => {
  it("uses the approved title, description, and both listed regions", () => {
    expect(DEAD_SEA_SUNSET_GUIDE.path).toBe("/guides/dead-sea-sunset");
    expect(DEAD_SEA_SUNSET_GUIDE.title).toBe(
      "שקיעה בים המלח בחורף: מצפה האפס ומרפסת ים המלח במצפה יריחו",
    );
    expect(DEAD_SEA_SUNSET_GUIDE.title.startsWith("טיוטה")).toBe(false);
    expect(DEAD_SEA_SUNSET_GUIDE.description).toBe(
      "איפה לראות שקיעה בים המלח בחורף? מצפה האפס ומרפסת ים המלח במצפה יריחו, נקודות שבהן הנוף בדרך כלל נצבע באדום בשקיעה, גם כשלא רואים את השמש עצמה, וגם גן הצוק בכפר אדומים, תצפית שקיעה במדבר יהודה. שעות שקיעה בחורף וקישורים לנקודות.",
    );
    expect(DEAD_SEA_SUNSET_GUIDE.regionPath).toBe("/regions/south-shfela");
    expect(DEAD_SEA_SUNSET_GUIDE.regionName).toBe(getRegionBySlug("south-shfela")?.name);
    expect(DEAD_SEA_SUNSET_GUIDE.regionSlug).toBe("south-shfela");
    expect(DEAD_SEA_SUNSET_GUIDE.regionLinkLabel).toBe("עמוד הדרום והשפלה");
    expect(DEAD_SEA_SUNSET_GUIDE.samariaPath).toBe("/regions/samaria");
    expect(DEAD_SEA_SUNSET_GUIDE.samariaLinkLabel).toBe("עמוד שומרון ובנימין");
    expect(DEAD_SEA_SUNSET_GUIDE.regionSlugs).toEqual(["south-shfela", "samaria"]);
    expect(DEAD_SEA_REGIONS.map((region) => region.slug)).toEqual([
      ...DEAD_SEA_SUNSET_GUIDE.regionSlugs,
    ]);
    for (const region of DEAD_SEA_REGIONS) {
      expect(getRegionBySlug(region.slug)?.slug).toBe(region.slug);
      expect(getRegionBySlug(region.slug)?.name).toBe(region.label);
    }
    expect(DEAD_SEA_SUNSET_GUIDE.addSpotPath).toBe("/spots/new");
    expect(DEAD_SEA_SUNSET_GUIDE.gushGuidePath).toBe("/guides/gush-etzion-sunset");
    expect(DEAD_SEA_SUNSET_GUIDE.gushGuideLabel).toBe("מדריך השקיעות בגוש עציון");
    expect(DEAD_SEA_SUNSET_GUIDE.shfelaGuidePath).toBe("/guides/shfela-south-sunset");
    expect(DEAD_SEA_SUNSET_GUIDE.shfelaGuideLabel).toBe("מדריך השקיעות בדרום ובשפלה");
    expect(DEAD_SEA_SUNSET_GUIDE.negevGuidePath).toBe("/guides/negev-ramon-sunset");
    expect(DEAD_SEA_SUNSET_GUIDE.negevGuideLabel).toBe("מדריך השקיעות בנגב ובמצפה רמון");
    expect(DEAD_SEA_SUNSET_GUIDE.datePublished).toBe("2026-12-27");
    expect(DEAD_SEA_SUNSET_GUIDE.dateModified).toBe("2026-12-27");
  });

  it("keeps the draft wording and links each spot to a published slug", () => {
    expect(START_PARAGRAPHS.map(copyText)).toEqual([
      "איפה לראות שקיעה בים המלח בחורף? במפה שלנו יש שתי נקודות שצופות על ים המלח: מצפה האפס, ומרפסת ים המלח במצפה יריחו. בשתי הנקודות הנוף בדרך כלל נצבע באדום בשקיעה, אבל לא רואים את השמש עצמה. זו שקיעה של צבעים על ההרים, על המדבר ועל השמים, וגם היא שווה את הנסיעה.",
      "בחורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לירושלים ולערד לשנת 2026, ב21 בדצמבר היא בין 16:39 ל16:40, ובתחילת דצמבר היא מגיעה גם לבין 16:34 ל16:36. הפירוט בהמשך.",
      "אין תשלום על הכניסה לנקודות שבמדריך.",
      "אלה נקודות מהמפה הקהילתית, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות מבוססים על עמודי הנקודות, ואינם מחליפים בדיקה במקום לפני היציאה. מצפה האפס מופיע בעמוד הדרום והשפלה, ומרפסת ים המלח במצפה יריחו מופיעה בעמוד שומרון ובנימין.",
    ]);
    expect(SEASON_INTRO).toBe(
      "אין לנו לוח שקיעה נפרד לים המלח, ולכן הנתונים כאן הם של ירושלים ושל ערד, שתי ערים קרובות יחסית שיש להן לוחות. בכל שורה מופיע הטווח בין הערכים של שתי הערים, לפי לוחות הזריחה והשקיעה לשנת 2026:",
    );
    expect(SEASON_ROWS).toEqual([
      "21 בדצמבר: בין 16:39 ל16:40",
      "21 במרץ: 17:51",
      "21 ביוני: בין 19:46 ל19:47",
      "21 בספטמבר: 18:37",
    ]);
    expect([...SEASON_AFTER]).toEqual([
      "בתחילת דצמבר השקיעה מוקדמת עוד יותר, בין 16:34 ל16:36. 21 במרץ הוא עדיין לפני המעבר לשעון קיץ.",
      "אלה שעות השקיעה לפי הלוחות. בים המלח ההרים שמסביב יכולים להשפיע על השעה שבה האור הישיר נעלם מנקודה מסוימת, ולכן כדאי להגיע מוקדם. השעה משתנה גם מיום ליום. כל עמוד נקודה באתר מציג את השעה של היום, ולכן כדאי לבדוק אותה ביום היציאה.",
      "כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה, כדי להתמקם ולראות את הצבעים מתחילים להשתנות. זו המלצה שלנו, לא זמן מדוד בנקודות. בחורף השקיעה מוקדמת, ולכן כדאי לתכנן גם את הדרך חזרה, ולבדוק את תחזית מזג האוויר לפני היציאה.",
    ]);
    expect(copyText(PANI_KADAM_PARAGRAPH)).toBe(
      "פני קדם: לפי עמוד הנקודה, יישוב בגוש עציון המפורסם בעיקר בזכות הזריחות שלו, אבל גם שקיעות יפות לא חסרות. הנקודה מופיעה גם במדריך השקיעות בגוש עציון.",
    );
    expect(copyText(GAN_HATZUK_PARAGRAPH)).toBe(
      "גן הצוק כפר אדומים: גן הצוק נמצא בקצה כפר אדומים, על המצוק שמעל נחל פרת. יש בו מדשאה וספסלים מול הנוף, ומשם רואים את נחל פרת, את גבעות מדבר יהודה ואת רכסי צפון ירושלים. בשקיעה השמים והגבעות נצבעים בזהב ובכתום. ליד הגן יש גם טיילת תלויה מעל הנחל.",
    );
    expect(GAN_HATZUK_FACTS.map((fact) => [fact.label, fact.text])).toEqual([
      ["חניה", "יש חניה קרובה. ממנה יורדים ברחוב המעיין, ואחרי כדקה הליכה מגיעים לגן."],
      [
        "נגישות",
        "הספסלים ונקודת התצפית מונגשים לכיסא גלגלים. הדרך חזרה לחניה היא בעלייה מתונה.",
      ],
    ]);
    expect(copyText(MORE_PARAGRAPH)).toBe(
      "לנקודות בגוש עציון, ראו את מדריך השקיעות בגוש עציון. לנקודות בדרום ובשפלה, ראו את מדריך השקיעות בדרום ובשפלה. לשקיעות במדבר, ראו את מדריך השקיעות בנגב ובמצפה רמון.",
    );
    expect(`${CLOSING_BEFORE}${DEAD_SEA_SUNSET_GUIDE.addSpotLabel}${CLOSING_AFTER}`).toBe(
      "יש עוד מצפורים ופינות שאנחנו לא מכירים. אם יש לכם מקום אהוב לשקיעה בים המלח, הוסיפו אותו למפה. כתבו איפה חונים, איך מגיעים ומה מצב הנגישות. הפרטים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים.",
    );

    expect(DEAD_SEA_SUNSET_PLACES.map((place) => place.heading)).toEqual([
      "מצפה האפס: נוף ים המלח שנצבע באדום",
      "מרפסת ים המלח במצפה יריחו: תצפית לכיוון ים המלח",
    ]);
    expect(
      DEAD_SEA_SUNSET_PLACES.map((place) => place.facts.map((fact) => [fact.label, fact.text])),
    ).toEqual([
      [
        [
          "מה יש שם",
          "מצפה האפס הוא נקודה באזור ים המלח. לפי עמוד הנקודה, לא רואים כאן את השמש עצמה, אבל הנוף יפה מאוד. בשקיעה הנוף בדרך כלל נצבע באדום, וזה בדיוק מה שבאים לראות כאן.",
        ],
        [
          "מיקום והגעה",
          "הנקודה מסומנת באזור ים המלח. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
        ],
        ["חניה", "יש חניה. למיטב ידיעתנו, חונים בשולי הדרך."],
        ["נגישות", "המקום נגיש חלקית לכיסא גלגלים."],
        [
          "עונה ושעה",
          "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:40 בדצמבר ו19:47 ביוני.",
        ],
        [
          "טיפ צילום",
          "כשלא רואים את השמש עצמה, הצבעים הם הכוכבים של התמונה. כדאי לצלם את ההרים ואת השמים כשהם נצבעים באדום, ולהשאיר בפריים גם את ים המלח. זו הצעה שלנו.",
        ],
      ],
      [
        [
          "מה יש שם",
          "לפי עמוד הנקודה, בדרך מירושלים לים המלח עוברים במצפה יריחו. אם נכנסים ליישוב ועולים לקצה שלו, יש נקודת תצפית יפהפייה לכיוון ים המלח. זה מקום טוב לזריחה, ומכיוון שהוא צופה על 360 מעלות, אפשר לראות ממנו גם שקיעה. במקום יש עגלת קפה נחמדה, ״קפה בקצה״. גם כאן, בשקיעה הנוף בדרך כלל נצבע באדום, אבל לא רואים את השמש עצמה.",
        ],
        [
          "מיקום והגעה",
          "במצפה יריחו, בקצה היישוב. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
        ],
        ["חניה", "יש חניה."],
        ["נגישות", "המקום נגיש לכיסא גלגלים."],
        [
          "עונה ושעה",
          "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:39 בדצמבר ו19:48 ביוני.",
        ],
        [
          "טיפ",
          "זה יישוב, כלומר מקום שבו אנשים גרים. כדאי לשמור על השקט ולכבד את התושבים. זו המלצה שלנו.",
        ],
        [
          "טיפ צילום",
          "הנוף כאן פתוח לכמה כיוונים, ולכן כדאי להסתובב ולחפש את הצבעים גם בצד של ים המלח וגם בשמים שמעל המדבר. זו הצעה שלנו.",
        ],
      ],
    ]);
    expect(DEAD_SEA_SUNSET_FAQS.map((faq) => [faq.question, faq.answer])).toEqual(
      FAQ_COPY.map((pair) => [...pair]),
    );

    for (const place of DEAD_SEA_SUNSET_PLACES) {
      const slug = PUBLISHED_SLUGS[place.name];
      expect(slug, place.name).toBeTruthy();
      expect(place.path).toBe(`/spots/${slug}`);
      expect(place.path).toBe(spotPublicPath(spotSlugFromName(place.name)));
    }

    for (const brief of DEAD_SEA_SUNSET_BRIEFS) {
      const slug = PUBLISHED_SLUGS[brief.name];
      expect(slug, brief.name).toBeTruthy();
      expect(brief.path).toBe(`/spots/${slug}`);
      expect(brief.path).toBe(spotPublicPath(spotSlugFromName(brief.name)));
      expect(DEAD_SEA_SUNSET_PLACES.map((place) => place.path)).not.toContain(brief.path);
    }

    const linked = [
      ...START_PARAGRAPHS.flatMap(linkHrefs),
      ...DEAD_SEA_SUNSET_PLACES.map((place) => place.path),
      ...DEAD_SEA_SUNSET_BRIEFS.map((brief) => brief.path),
      ...linkHrefs(PANI_KADAM_PARAGRAPH),
      ...linkHrefs(GAN_HATZUK_PARAGRAPH),
      ...linkHrefs(MORE_PARAGRAPH),
      DEAD_SEA_SUNSET_GUIDE.addSpotPath,
    ];
    expect(linked).toContain("/regions/south-shfela");
    expect(linked).toContain("/regions/samaria");
    expect(linked).toContain("/guides/gush-etzion-sunset");
    expect(linked).toContain("/guides/shfela-south-sunset");
    expect(linked).toContain("/guides/negev-ramon-sunset");
    expect(linked).toContain("/spots/mitzpe-hapas");
    expect(linked).toContain("/spots/mirpeset-im-hamalach-be-mitzpe-iricho");
    expect(linked).toContain("/spots/pani-kadam");
    expect(linked).toContain("/spots/gan-ha-tzuk-kfar-adomim");
    expect(linked).toContain("/spots/new");

    const copy = [
      DEAD_SEA_SUNSET_GUIDE.title,
      DEAD_SEA_SUNSET_GUIDE.description,
      ...START_PARAGRAPHS.map(copyText),
      SEASON_INTRO,
      ...SEASON_ROWS,
      ...SEASON_AFTER,
      ...DEAD_SEA_SUNSET_PLACES.flatMap((place) => [
        place.heading,
        place.linkLabel,
        ...place.facts.map((fact) => `${fact.label}: ${fact.text}`),
      ]),
      copyText(PANI_KADAM_PARAGRAPH),
      copyText(GAN_HATZUK_PARAGRAPH),
      ...GAN_HATZUK_FACTS.map((fact) => `${fact.label}: ${fact.text}`),
      copyText(MORE_PARAGRAPH),
      ...DEAD_SEA_SUNSET_FAQS.flatMap((faq) => [faq.question, faq.answer]),
      CLOSING_BEFORE,
      DEAD_SEA_SUNSET_GUIDE.addSpotLabel,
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
      title: DEAD_SEA_SUNSET_GUIDE.title,
      description: DEAD_SEA_SUNSET_GUIDE.description,
      path: DEAD_SEA_SUNSET_GUIDE.path,
      datePublished: DEAD_SEA_SUNSET_GUIDE.datePublished,
      dateModified: DEAD_SEA_SUNSET_GUIDE.dateModified,
      regionName: DEAD_SEA_SUNSET_GUIDE.regionName,
      regionPath: DEAD_SEA_SUNSET_GUIDE.regionPath,
      places: DEAD_SEA_SUNSET_PLACES,
      faqs: DEAD_SEA_SUNSET_FAQS,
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
    expect(article?.headline).toBe(DEAD_SEA_SUNSET_GUIDE.title);
    expect(article?.description).toBe(DEAD_SEA_SUNSET_GUIDE.description);
    expect(article?.["@id"]).toBe(absoluteUrl(`${DEAD_SEA_SUNSET_GUIDE.path}#article`));
    expect(article?.datePublished).toBe("2026-12-27");
    expect(article?.dateModified).toBe("2026-12-27");
    expect(article?.image?.url).toBe(absoluteUrl(`${DEAD_SEA_SUNSET_GUIDE.path}/opengraph-image`));
    expect(article?.image?.url).not.toContain("localhost");

    const faq = data["@graph"][1];
    expect(faq?.["@id"]).toBe(absoluteUrl(`${DEAD_SEA_SUNSET_GUIDE.path}#faq`));
    expect(faq?.mainEntity).toHaveLength(9);
    expect(faq?.mainEntity?.map((item) => item.name)).toEqual(
      DEAD_SEA_SUNSET_FAQS.map((item) => item.question),
    );
    expect(faq?.mainEntity?.map((item) => item.acceptedAnswer.text)).toEqual(
      DEAD_SEA_SUNSET_FAQS.map((item) => item.answer),
    );
    expect(faq?.mainEntity?.map((item) => [item.name, item.acceptedAnswer.text])).toEqual(
      FAQ_COPY.map((pair) => [...pair]),
    );

    const list = data["@graph"][2];
    expect(list?.numberOfItems).toBe(2);
    list?.itemListElement?.forEach((entry, index) => {
      const place = DEAD_SEA_SUNSET_PLACES[index];
      expect(entry.item).toMatchObject({
        "@type": "Place",
        name: place?.name,
      });
      expect(entry.url).toContain(place?.path);
      expect(entry.url).not.toContain("localhost");
      expect(entry.url).not.toContain("pani-kadam");
      expect(entry.url).not.toContain("gan-ha-tzuk-kfar-adomim");
    });

    const crumbs = data["@graph"][3]?.itemListElement ?? [];
    expect(crumbs.map((crumb) => crumb.name)).toEqual([
      "After the Sun",
      DEAD_SEA_SUNSET_GUIDE.regionName,
      DEAD_SEA_SUNSET_GUIDE.title,
    ]);
    expect(crumbs[1]?.item).toBe(absoluteUrl("/regions/south-shfela"));

    const serialized = jsonLdString(data);
    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain("localhost");
    expect(serialized).not.toContain("טיוטה לאישור");
    expect(serialized).not.toContain("הצעת נתונים מובנים");
  });
});
