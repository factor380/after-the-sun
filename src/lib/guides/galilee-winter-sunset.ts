/**
 * Approved copy for the Galilee winter sunset guide.
 * Reader-facing wording comes from the approved draft. Draft notes stay out:
 * the approval heading, the proposed-title / meta / path lines, and the raw
 * JSON-LD block.
 *
 * Spot paths use the published slug map (`spotSlugFromName` of the stored
 * name). מצפור גיא, עכו, and מצפה חרובים are in the frozen published-slug
 * table. קיבוץ אילון is not in that table; `spotSlugFromName` still produces
 * the live slug kibotz-ailon.
 *
 * datePublished and dateModified are the publish date of this guide.
 */

import { NORTH_GOLAN_SUNSET_GUIDE } from "@/lib/guides/north-golan-sunset";
import { WINTER_COAST_SUNSET_GUIDE } from "@/lib/guides/winter-coast-sunset";
import { spotPublicPath, spotSlugFromName } from "@/lib/spot-slug";

function guideSpotPath(storedName: string): string {
  return spotPublicPath(spotSlugFromName(storedName));
}

const AILON = guideSpotPath("קיבוץ אילון");
const GAI = guideSpotPath("מצפור גיא");
const AKKO = guideSpotPath("עכו");
const HARUVIM = guideSpotPath("מצפה חרובים");

export const GALILEE_WINTER_SUNSET_GUIDE = {
  path: "/guides/galilee-winter-sunset",
  regionSlug: "haifa-north",
  regionPath: "/regions/haifa-north",
  regionName: "חיפה והצפון",
  regionLinkLabel: "עמוד חיפה והצפון",
  title: "שקיעות החורף בגליל ובקיבוצים: קיבוץ אילון, מצפור גיא ועכו",
  description:
    "איפה לראות שקיעת חורף בגליל ובקיבוצים? קיבוץ אילון, מצפור גיא בכפר ורדים ועכו, עם אזכור למצפה חרובים בגלבוע, שעות שקיעה בחורף וקישורים לנקודות.",
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  updatedLabel: "עודכן לאחרונה: 20 בדצמבר 2026",
  addSpotPath: "/spots/new",
  addSpotLabel: "הוסיפו אותו למפה",
  northGuidePath: NORTH_GOLAN_SUNSET_GUIDE.path,
  northGuideLabel: "מדריך השקיעות בצפון ובגולן",
  winterCoastGuidePath: WINTER_COAST_SUNSET_GUIDE.path,
  winterCoastGuideLabel: "שקיעות חורף על הים",
} as const;

/** A string, or a link whose label is the draft's own wording. */
export type CopyPart = string | { href: string; label: string };

export const START_HEADING = "איפה מתחילים?";

export const START_PARAGRAPHS: readonly (readonly CopyPart[])[] = [
  [
    "איפה לראות שקיעת חורף בגליל ובקיבוצים? במפה שלנו יש בגליל את קיבוץ אילון ואת מצפור גיא בכפר ורדים, ובצפון גם את עכו. קיבוץ אילון צופה על כל האזור, ממצפור גיא נשקף נוף הגליל המערבי, ובעכו, ובעיקר בעיר העתיקה, אפשר לראות דייגים ושקיעות. השמש שוקעת במערב.",
  ],
  [
    "בחורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לצפת, לנהריה ולחיפה לשנת 2026, ב21 בדצמבר היא בין 16:35 ל16:41, ובתחילת דצמבר היא מגיעה גם לבין 16:31 ל16:33. הפירוט בהמשך.",
  ],
  ["אין תשלום על הכניסה לנקודות שבמדריך."],
  [
    "אלה נקודות מהמפה הקהילתית, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות מבוססים על עמודי הנקודות, ואינם מחליפים בדיקה במקום לפני היציאה. כל הנקודות בצפון מופיעות ב",
    {
      href: GALILEE_WINTER_SUNSET_GUIDE.regionPath,
      label: GALILEE_WINTER_SUNSET_GUIDE.regionLinkLabel,
    },
    ".",
  ],
];

export const SEASON_HEADING = "מתי שוקעת השמש בגליל, לפי עונה";

export const SEASON_INTRO =
  "אין לנו לוח שקיעה נפרד לכל נקודה בגליל, ולכן הנתונים כאן הם של צפת, נהריה וחיפה. בכל שורה מופיע הטווח בין הערכים של שלוש הערים, לפי לוחות הזריחה והשקיעה לשנת 2026:";

export const SEASON_ROWS = [
  "21 בדצמבר: בין 16:35 ל16:41",
  "21 במרץ: בין 17:50 ל17:55",
  "21 ביוני: בין 19:49 ל19:54",
  "21 בספטמבר: בין 18:36 ל18:41",
] as const;

export const SEASON_AFTER = [
  "בתחילת דצמבר השקיעה מוקדמת עוד יותר, בין 16:31 ל16:33. 21 במרץ הוא עדיין לפני המעבר לשעון קיץ.",
  "אלה דוגמאות, והשעה משתנה מיום ליום וגם ממקום למקום. כל עמוד נקודה באתר מציג את השעה של היום, ולכן כדאי לבדוק אותה ביום היציאה.",
  "כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה, כדי להתמקם. זו המלצה שלנו, לא זמן מדוד בנקודות. בחורף כדאי גם לבדוק את תחזית מזג האוויר לפני היציאה.",
] as const;

export type GalileeFact = {
  label: string;
  text: string;
};

export type GalileePlace = {
  /** Stored spot name. Matches the live spot page and the Place item. */
  name: string;
  /** Section heading from the approved draft. */
  heading: string;
  path: string;
  linkLabel: string;
  facts: readonly GalileeFact[];
  after?: readonly CopyPart[];
};

export const GALILEE_WINTER_SUNSET_PLACES: readonly GalileePlace[] = [
  {
    name: "קיבוץ אילון",
    heading: "קיבוץ אילון: קיבוץ בגליל שצופה על כל האזור",
    path: AILON,
    linkLabel: "לעמוד קיבוץ אילון ולניווט",
    facts: [
      {
        label: "מה יש שם",
        text: "לפי עמוד הנקודה, קיבוץ יפה בגליל שצופה על כל האזור.",
      },
      {
        label: "מיקום והגעה",
        text: "הנקודה נמצאת בכניסה לקיבוץ אילון, באזור גליל. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
      },
      {
        label: "חניה",
        text: "בעמוד מסומן שיש חניה.",
      },
      {
        label: "נגישות",
        text: "בעמוד מסומן שהמקום נגיש לכיסא גלגלים.",
      },
      {
        label: "עונה ושעה",
        text: "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:37 בדצמבר ו19:52 ביוני.",
      },
      {
        label: "טיפ",
        text: "זה קיבוץ, כלומר מקום שבו אנשים גרים. כדאי לשמור על השקט ולכבד את התושבים. זו המלצה שלנו.",
      },
      {
        label: "טיפ צילום",
        text: "כשהנוף פתוח לכל האזור, כדאי להשאיר בפריים גם את הגבעות שמסביב ולא רק את השמש. זו הצעה שלנו.",
      },
    ],
  },
  {
    name: "מצפור גיא",
    heading: "מצפור גיא: נוף הגליל המערבי מכפר ורדים",
    path: GAI,
    linkLabel: "לעמוד מצפור גיא ולניווט",
    facts: [
      {
        label: "מה יש שם",
        text: "לפי עמוד הנקודה, מצפור גיא הוא פינת טבע שקטה בכפר ורדים שבגליל המערבי. המצפור הוקם לזכרו של גיא לוי ז״ל, בן הכפר, וממנו נשקף נוף של הגליל המערבי. זה מקום נעים לעצירה, להליכה קצרה ולתצפית.",
      },
      {
        label: "מיקום והגעה",
        text: "בכפר ורדים, בגליל המערבי. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
      },
      {
        label: "חניה",
        text: "בעמוד מסומן שיש חניה.",
      },
      {
        label: "עונה ושעה",
        text: "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:37 בדצמבר ו19:51 ביוני.",
      },
      {
        label: "טיפ",
        text: "זו נקודה לזכר, כדאי להתנהג בה בהתאם. זו המלצה שלנו.",
      },
    ],
    after: [
      "הנקודה מופיעה גם ב",
      {
        href: GALILEE_WINTER_SUNSET_GUIDE.northGuidePath,
        label: GALILEE_WINTER_SUNSET_GUIDE.northGuideLabel,
      },
      ".",
    ],
  },
  {
    name: "עכו",
    heading: "עכו: דייגים ושקיעות בעיר העתיקה",
    path: AKKO,
    linkLabel: "לעמוד עכו ולניווט",
    facts: [
      {
        label: "מה יש שם",
        text: "לפי עמוד הנקודה, בעכו, ובעיקר בעיר העתיקה, השקיעות תמיד יפות. אפשר לראות דייגים ושקיעות ולצלם.",
      },
      {
        label: "מיקום והגעה",
        text: "צופים מהעיר העתיקה של עכו. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
      },
      {
        label: "עונה ושעה",
        text: "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:38 בדצמבר ו19:52 ביוני.",
      },
      {
        label: "טיפ צילום",
        text: "דייג על רקע השקיעה יכול לתת לתמונה סיפור. כדאי לצלם מרחוק ובנימוס, בלי להפריע. זו הצעה שלנו.",
      },
    ],
  },
];

/** Short mention. Not a Place item in the guide JSON-LD. The page still shows its cover when one exists. */
export const GALILEE_WINTER_SUNSET_BRIEF = {
  name: "מצפה חרובים",
  path: HARUVIM,
} as const;

export const BRIEF_HEADING = "בקצרה: מצפה חרובים בגלבוע";

export const BRIEF_PARAGRAPH: readonly CopyPart[] = [
  { href: HARUVIM, label: "מצפה חרובים" },
  ": לפי עמוד הנקודה, מצפה ויעד תיירותי בבית השיטה, שצופה על העמק ועל הרי הגלבוע בתצפית פנורמית. הוא נמצא דרומית לגליל, בעמק.",
];

export const MORE_HEADING = "עוד שקיעות בצפון";

export const MORE_PARAGRAPH: readonly CopyPart[] = [
  "לנקודות בחיפה, בחוף אכזיב, בכנרת ובגולן, ראו את ",
  {
    href: GALILEE_WINTER_SUNSET_GUIDE.northGuidePath,
    label: GALILEE_WINTER_SUNSET_GUIDE.northGuideLabel,
  },
  ". לשקיעות חורף לאורך חוף הים, כולל חוף אכזיב, ראו את ",
  {
    href: GALILEE_WINTER_SUNSET_GUIDE.winterCoastGuidePath,
    label: GALILEE_WINTER_SUNSET_GUIDE.winterCoastGuideLabel,
  },
  ".",
];

export const FAQ_HEADING = "שאלות ותשובות";

export const GALILEE_WINTER_SUNSET_FAQS = [
  {
    question: "איפה לראות שקיעת חורף בגליל ובקיבוצים?",
    answer:
      "במפה שלנו יש בגליל את קיבוץ אילון ואת מצפור גיא בכפר ורדים, ובצפון גם את עכו. קיבוץ אילון צופה על כל האזור, ממצפור גיא נשקף נוף הגליל המערבי, ובעכו, ובעיקר בעיר העתיקה, אפשר לראות דייגים ושקיעות. השמש שוקעת במערב.",
  },
  {
    question: "מתי שוקעת השמש בגליל בחורף?",
    answer:
      "באמצע החורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לצפת, לנהריה ולחיפה לשנת 2026, ב21 בדצמבר השקיעה היא בין 16:35 ל16:41, ובתחילת דצמבר היא מגיעה גם לבין 16:31 ל16:33. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
  },
  {
    question: "מתי שוקעת השמש בגליל בשאר העונות?",
    answer:
      "לפי אותם לוחות לשנת 2026, ב21 במרץ השקיעה היא בין 17:50 ל17:55, ב21 ביוני בין 19:49 ל19:54, וב21 בספטמבר בין 18:36 ל18:41.",
  },
  {
    question: "לאיזה כיוון שוקעת השמש בגליל?",
    answer:
      "לכיוון מערב. באמצע החורף השמש שוקעת בכיוון דרום מערב, בזווית של כ242 מעלות, ובאמצע הקיץ בכיוון צפון מערב, בזווית של כ299 מעלות.",
  },
  {
    question: "מה כדאי לדעת לפני שיוצאים לשקיעת חורף בגליל?",
    answer:
      "בחורף השקיעה מוקדמת, ולכן כדאי לתכנן את היציאה כך שתגיעו לנקודה ותחזרו ממנה בבטחה. כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה. כדאי גם לבדוק את תחזית מזג האוויר לפני היציאה.",
  },
  {
    question: "האם קיבוץ אילון נגיש לכיסא גלגלים?",
    answer: "בעמוד של קיבוץ אילון באתר מסומן שיש חניה ושהמקום נגיש לכיסא גלגלים.",
  },
  {
    question: "יש מידע על נגישות במצפור גיא?",
    answer: "לא. אין לנו עדיין מידע מאומת על הנגישות במצפור גיא.",
  },
  {
    question: "יש תשלום על הכניסה לנקודות שבמדריך?",
    answer: "אין. אין תשלום על הכניסה לנקודות שבמדריך.",
  },
  {
    question: "איפה אפשר לראות שקיעה בעכו?",
    answer:
      "צופים מהעיר העתיקה של עכו. לפי עמוד הנקודה, בעכו, ובעיקר בעיר העתיקה, השקיעות תמיד יפות, ואפשר לראות דייגים ולצלם.",
  },
  {
    question: "איפה יש עוד נקודות שקיעה בצפון?",
    answer:
      "במדריך השקיעות בצפון ובגולן יש נקודות בחיפה, בחוף אכזיב, בכנרת ובגולן, וגם מצפור גיא. במדריך שקיעות החורף על הים יש נקודות לאורך החוף, כולל חוף אכזיב.",
  },
] as const;

export const CLOSING_HEADING = "מכירים נקודה בגליל או בקיבוץ? הוסיפו אותה";

export const CLOSING_BEFORE =
  "יש עוד קיבוצים, מושבים ומצפורים שאנחנו לא מכירים. אם יש לכם מקום אהוב לשקיעה בגליל, ";

export const CLOSING_AFTER =
  ". כתבו איפה חונים, איך מגיעים ומה מצב הנגישות. הפרטים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים.";
