/**
 * Approved copy for the Dead Sea winter sunset guide.
 * Reader-facing wording comes from the approved draft. Draft notes stay out:
 * the approval heading, the proposed-title / meta / path lines, the cover-photo
 * marker lines, and the raw JSON-LD block.
 *
 * Spot paths use the published slug map (`spotSlugFromName` of the stored
 * name). None of the four names are in the frozen published-slug table;
 * `spotSlugFromName` still produces the live slugs.
 *
 * The breadcrumb parent is הדרום והשפלה because `guideArticleJsonLd` takes one
 * region. The page links both הדרום והשפלה and שומרון ובנימין, and each of
 * those region pages lists this guide.
 *
 * datePublished and dateModified are the publish date of this guide.
 */

import { GUSH_ETZION_SUNSET_GUIDE } from "@/lib/guides/gush-etzion-sunset";
import { NEGEV_RAMON_SUNSET_GUIDE } from "@/lib/guides/negev-ramon-sunset";
import { SHFELA_SOUTH_SUNSET_GUIDE } from "@/lib/guides/shfela-south-sunset";
import { spotPublicPath, spotSlugFromName } from "@/lib/spot-slug";

function guideSpotPath(storedName: string): string {
  return spotPublicPath(spotSlugFromName(storedName));
}

const HAPAS = guideSpotPath("מצפה האפס");
const MIRPESET = guideSpotPath("מרפסת ים המלח במצפה יריחו");
const PANI_KADAM = guideSpotPath("פני קדם");
const GAN_HATZUK = guideSpotPath("גן הצוק כפר אדומים");

export const DEAD_SEA_REGIONS = [
  { slug: "south-shfela", path: "/regions/south-shfela", label: "הדרום והשפלה" },
  { slug: "samaria", path: "/regions/samaria", label: "שומרון ובנימין" },
] as const;

export const DEAD_SEA_SUNSET_GUIDE = {
  path: "/guides/dead-sea-sunset",
  regionSlug: "south-shfela",
  regionPath: "/regions/south-shfela",
  regionName: "הדרום והשפלה",
  regionLinkLabel: "עמוד הדרום והשפלה",
  regionSlugs: ["south-shfela", "samaria"],
  samariaPath: "/regions/samaria",
  samariaLinkLabel: "עמוד שומרון ובנימין",
  title: "שקיעה בים המלח בחורף: מצפה האפס ומרפסת ים המלח במצפה יריחו",
  description:
    "איפה לראות שקיעה בים המלח בחורף? מצפה האפס ומרפסת ים המלח במצפה יריחו, נקודות שבהן הנוף בדרך כלל נצבע באדום בשקיעה, גם כשלא רואים את השמש עצמה, וגם גן הצוק בכפר אדומים, תצפית שקיעה במדבר יהודה. שעות שקיעה בחורף וקישורים לנקודות.",
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  updatedLabel: "עודכן לאחרונה: 27 בדצמבר 2026",
  addSpotPath: "/spots/new",
  addSpotLabel: "הוסיפו אותו למפה",
  gushGuidePath: GUSH_ETZION_SUNSET_GUIDE.path,
  gushGuideLabel: "מדריך השקיעות בגוש עציון",
  shfelaGuidePath: SHFELA_SOUTH_SUNSET_GUIDE.path,
  shfelaGuideLabel: "מדריך השקיעות בדרום ובשפלה",
  negevGuidePath: NEGEV_RAMON_SUNSET_GUIDE.path,
  negevGuideLabel: "מדריך השקיעות בנגב ובמצפה רמון",
} as const;

/** A string, or a link whose label is the draft's own wording. */
export type CopyPart = string | { href: string; label: string };

export type DeadSeaFact = {
  label: string;
  text: string;
};

export const START_HEADING = "איפה מתחילים?";

export const START_PARAGRAPHS: readonly (readonly CopyPart[])[] = [
  [
    "איפה לראות שקיעה בים המלח בחורף? במפה שלנו יש שתי נקודות שצופות על ים המלח: מצפה האפס, ומרפסת ים המלח במצפה יריחו. בשתי הנקודות הנוף בדרך כלל נצבע באדום בשקיעה, אבל לא רואים את השמש עצמה. זו שקיעה של צבעים על ההרים, על המדבר ועל השמים, וגם היא שווה את הנסיעה.",
  ],
  [
    "בחורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לירושלים ולערד לשנת 2026, ב21 בדצמבר היא בין 16:39 ל16:40, ובתחילת דצמבר היא מגיעה גם לבין 16:34 ל16:36. הפירוט בהמשך.",
  ],
  ["אין תשלום על הכניסה לנקודות שבמדריך."],
  [
    "אלה נקודות מהמפה הקהילתית, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות מבוססים על עמודי הנקודות, ואינם מחליפים בדיקה במקום לפני היציאה. מצפה האפס מופיע ב",
    {
      href: DEAD_SEA_SUNSET_GUIDE.regionPath,
      label: DEAD_SEA_SUNSET_GUIDE.regionLinkLabel,
    },
    ", ומרפסת ים המלח במצפה יריחו מופיעה ב",
    {
      href: DEAD_SEA_SUNSET_GUIDE.samariaPath,
      label: DEAD_SEA_SUNSET_GUIDE.samariaLinkLabel,
    },
    ".",
  ],
];

export const SEASON_HEADING = "מתי שוקעת השמש בים המלח, לפי עונה";

export const SEASON_INTRO =
  "אין לנו לוח שקיעה נפרד לים המלח, ולכן הנתונים כאן הם של ירושלים ושל ערד, שתי ערים קרובות יחסית שיש להן לוחות. בכל שורה מופיע הטווח בין הערכים של שתי הערים, לפי לוחות הזריחה והשקיעה לשנת 2026:";

export const SEASON_ROWS = [
  "21 בדצמבר: בין 16:39 ל16:40",
  "21 במרץ: 17:51",
  "21 ביוני: בין 19:46 ל19:47",
  "21 בספטמבר: 18:37",
] as const;

export const SEASON_AFTER = [
  "בתחילת דצמבר השקיעה מוקדמת עוד יותר, בין 16:34 ל16:36. 21 במרץ הוא עדיין לפני המעבר לשעון קיץ.",
  "אלה שעות השקיעה לפי הלוחות. בים המלח ההרים שמסביב יכולים להשפיע על השעה שבה האור הישיר נעלם מנקודה מסוימת, ולכן כדאי להגיע מוקדם. השעה משתנה גם מיום ליום. כל עמוד נקודה באתר מציג את השעה של היום, ולכן כדאי לבדוק אותה ביום היציאה.",
  "כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה, כדי להתמקם ולראות את הצבעים מתחילים להשתנות. זו המלצה שלנו, לא זמן מדוד בנקודות. בחורף השקיעה מוקדמת, ולכן כדאי לתכנן גם את הדרך חזרה, ולבדוק את תחזית מזג האוויר לפני היציאה.",
] as const;

export type DeadSeaPlace = {
  /** Stored spot name. Matches the live spot page and the Place item. */
  name: string;
  /** Section heading from the approved draft. */
  heading: string;
  path: string;
  linkLabel: string;
  facts: readonly DeadSeaFact[];
};

export const DEAD_SEA_SUNSET_PLACES: readonly DeadSeaPlace[] = [
  {
    name: "מצפה האפס",
    heading: "מצפה האפס: נוף ים המלח שנצבע באדום",
    path: HAPAS,
    linkLabel: "לעמוד מצפה האפס ולניווט",
    facts: [
      {
        label: "מה יש שם",
        text: "מצפה האפס הוא נקודה באזור ים המלח. לפי עמוד הנקודה, לא רואים כאן את השמש עצמה, אבל הנוף יפה מאוד. בשקיעה הנוף בדרך כלל נצבע באדום, וזה בדיוק מה שבאים לראות כאן.",
      },
      {
        label: "מיקום והגעה",
        text: "הנקודה מסומנת באזור ים המלח. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
      },
      {
        label: "חניה",
        text: "יש חניה. למיטב ידיעתנו, חונים בשולי הדרך.",
      },
      {
        label: "נגישות",
        text: "המקום נגיש חלקית לכיסא גלגלים.",
      },
      {
        label: "עונה ושעה",
        text: "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:40 בדצמבר ו19:47 ביוני.",
      },
      {
        label: "טיפ צילום",
        text: "כשלא רואים את השמש עצמה, הצבעים הם הכוכבים של התמונה. כדאי לצלם את ההרים ואת השמים כשהם נצבעים באדום, ולהשאיר בפריים גם את ים המלח. זו הצעה שלנו.",
      },
    ],
  },
  {
    name: "מרפסת ים המלח במצפה יריחו",
    heading: "מרפסת ים המלח במצפה יריחו: תצפית לכיוון ים המלח",
    path: MIRPESET,
    linkLabel: "לעמוד מרפסת ים המלח במצפה יריחו ולניווט",
    facts: [
      {
        label: "מה יש שם",
        text: "לפי עמוד הנקודה, בדרך מירושלים לים המלח עוברים במצפה יריחו. אם נכנסים ליישוב ועולים לקצה שלו, יש נקודת תצפית יפהפייה לכיוון ים המלח. זה מקום טוב לזריחה, ומכיוון שהוא צופה על 360 מעלות, אפשר לראות ממנו גם שקיעה. במקום יש עגלת קפה נחמדה, ״קפה בקצה״. גם כאן, בשקיעה הנוף בדרך כלל נצבע באדום, אבל לא רואים את השמש עצמה.",
      },
      {
        label: "מיקום והגעה",
        text: "במצפה יריחו, בקצה היישוב. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
      },
      {
        label: "חניה",
        text: "יש חניה.",
      },
      {
        label: "נגישות",
        text: "המקום נגיש לכיסא גלגלים.",
      },
      {
        label: "עונה ושעה",
        text: "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:39 בדצמבר ו19:48 ביוני.",
      },
      {
        label: "טיפ",
        text: "זה יישוב, כלומר מקום שבו אנשים גרים. כדאי לשמור על השקט ולכבד את התושבים. זו המלצה שלנו.",
      },
      {
        label: "טיפ צילום",
        text: "הנוף כאן פתוח לכמה כיוונים, ולכן כדאי להסתובב ולחפש את הצבעים גם בצד של ים המלח וגם בשמים שמעל המדבר. זו הצעה שלנו.",
      },
    ],
  },
];

/** Short mentions. Not Place items in the guide JSON-LD. The page still shows each cover when one exists. */
export const DEAD_SEA_SUNSET_BRIEFS = [
  { name: "פני קדם", path: PANI_KADAM },
  { name: "גן הצוק כפר אדומים", path: GAN_HATZUK },
] as const;

export const PANI_KADAM_HEADING = "בקצרה: פני קדם";

export const PANI_KADAM_PARAGRAPH: readonly CopyPart[] = [
  { href: PANI_KADAM, label: "פני קדם" },
  ": לפי עמוד הנקודה, יישוב בגוש עציון המפורסם בעיקר בזכות הזריחות שלו, אבל גם שקיעות יפות לא חסרות. הנקודה מופיעה גם ב",
  {
    href: DEAD_SEA_SUNSET_GUIDE.gushGuidePath,
    label: DEAD_SEA_SUNSET_GUIDE.gushGuideLabel,
  },
  ".",
];

export const GAN_HATZUK_HEADING =
  "בקצרה: גן הצוק כפר אדומים, תצפית שקיעה במדבר יהודה";

export const GAN_HATZUK_PARAGRAPH: readonly CopyPart[] = [
  { href: GAN_HATZUK, label: "גן הצוק כפר אדומים" },
  ": גן הצוק נמצא בקצה כפר אדומים, על המצוק שמעל נחל פרת. יש בו מדשאה וספסלים מול הנוף, ומשם רואים את נחל פרת, את גבעות מדבר יהודה ואת רכסי צפון ירושלים. בשקיעה השמים והגבעות נצבעים בזהב ובכתום. ליד הגן יש גם טיילת תלויה מעל הנחל.",
];

export const GAN_HATZUK_FACTS: readonly DeadSeaFact[] = [
  {
    label: "חניה",
    text: "יש חניה קרובה. ממנה יורדים ברחוב המעיין, ואחרי כדקה הליכה מגיעים לגן.",
  },
  {
    label: "נגישות",
    text: "הספסלים ונקודת התצפית מונגשים לכיסא גלגלים. הדרך חזרה לחניה היא בעלייה מתונה.",
  },
];

export const MORE_HEADING = "עוד שקיעות באזור";

export const MORE_PARAGRAPH: readonly CopyPart[] = [
  "לנקודות בגוש עציון, ראו את ",
  {
    href: DEAD_SEA_SUNSET_GUIDE.gushGuidePath,
    label: DEAD_SEA_SUNSET_GUIDE.gushGuideLabel,
  },
  ". לנקודות בדרום ובשפלה, ראו את ",
  {
    href: DEAD_SEA_SUNSET_GUIDE.shfelaGuidePath,
    label: DEAD_SEA_SUNSET_GUIDE.shfelaGuideLabel,
  },
  ". לשקיעות במדבר, ראו את ",
  {
    href: DEAD_SEA_SUNSET_GUIDE.negevGuidePath,
    label: DEAD_SEA_SUNSET_GUIDE.negevGuideLabel,
  },
  ".",
];

export const FAQ_HEADING = "שאלות ותשובות";

export const DEAD_SEA_SUNSET_FAQS = [
  {
    question: "איפה לראות שקיעה בים המלח בחורף?",
    answer:
      "במפה שלנו יש שתי נקודות שצופות על ים המלח: מצפה האפס, ומרפסת ים המלח במצפה יריחו. בשתי הנקודות הנוף בדרך כלל נצבע באדום בשקיעה, אבל לא רואים את השמש עצמה.",
  },
  {
    question: "האם רואים את השמש עצמה בשקיעה בים המלח?",
    answer:
      "במצפה האפס ובמרפסת ים המלח במצפה יריחו, בדרך כלל לא. בשתי הנקודות האלה הנוף נצבע באדום בשקיעה, אבל לא רואים את השמש עצמה. לפי עמוד הנקודה של מצפה האפס, לא רואים שם את השמש עצמה, אבל הנוף יפה מאוד.",
  },
  {
    question: "מתי שוקעת השמש בים המלח בחורף?",
    answer:
      "באמצע החורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לירושלים ולערד לשנת 2026, ב21 בדצמבר השקיעה היא בין 16:39 ל16:40, ובתחילת דצמבר היא מגיעה גם לבין 16:34 ל16:36. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
  },
  {
    question: "מתי שוקעת השמש בים המלח בשאר העונות?",
    answer:
      "לפי אותם לוחות לשנת 2026, ב21 במרץ השקיעה היא ב17:51, ב21 ביוני בין 19:46 ל19:47, וב21 בספטמבר ב18:37.",
  },
  {
    question: "לאיזה כיוון שוקעת השמש בים המלח?",
    answer:
      "לכיוון מערב. באמצע החורף השמש שוקעת בכיוון דרום מערב, בזווית של כ243 מעלות, ובאמצע הקיץ בכיוון צפון מערב, בזווית של כ298 מעלות.",
  },
  {
    question: "מה כדאי לדעת לפני שיוצאים לשקיעה בים המלח בחורף?",
    answer:
      "בחורף השקיעה מוקדמת, ולכן כדאי לתכנן את היציאה כך שתגיעו לנקודה ותחזרו ממנה בבטחה. כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה. כדאי גם לבדוק את תחזית מזג האוויר לפני היציאה.",
  },
  {
    question: "האם מרפסת ים המלח במצפה יריחו נגישה לכיסא גלגלים?",
    answer:
      "כן. במרפסת ים המלח במצפה יריחו יש חניה, והמקום נגיש לכיסא גלגלים. במצפה האפס יש חניה, והמקום נגיש חלקית לכיסא גלגלים. בגן הצוק כפר אדומים יש חניה קרובה, שממנה יורדים ברחוב המעיין, ואחרי כדקה הליכה מגיעים לגן. הספסלים ונקודת התצפית שם מונגשים לכיסא גלגלים, והדרך חזרה לחניה היא בעלייה מתונה.",
  },
  {
    question: "יש תשלום על הכניסה לנקודות שבמדריך?",
    answer: "אין. אין תשלום על הכניסה לנקודות שבמדריך.",
  },
  {
    question: "איפה יש עוד נקודות שקיעה באזור?",
    answer:
      "במדריך השקיעות בגוש עציון יש מצפורים ותצפיות בגוש עציון. במדריך השקיעות בדרום ובשפלה יש נקודות בדרום, ובמדריך השקיעות בנגב ובמצפה רמון יש נקודות במדבר.",
  },
] as const;

export const CLOSING_HEADING = "מכירים נקודה בים המלח? הוסיפו אותה";

export const CLOSING_BEFORE =
  "יש עוד מצפורים ופינות שאנחנו לא מכירים. אם יש לכם מקום אהוב לשקיעה בים המלח, ";

export const CLOSING_AFTER =
  ". כתבו איפה חונים, איך מגיעים ומה מצב הנגישות. הפרטים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים.";
