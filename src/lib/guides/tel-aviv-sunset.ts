/**
 * Approved copy for the Tel Aviv sunset guide.
 * Reader-facing wording comes from the approved draft. Draft notes stay out:
 * the approval heading, the proposed-title / meta / path lines, and the raw
 * JSON-LD block under "הצעת נתונים מובנים".
 *
 * The breadcrumb parent is תל אביב–יפו. Herzliya stays a short section: those
 * spots belong to השרון והחוף, and the winter coast guide already has the
 * longer coast chapters.
 */

import { WINTER_COAST_SUNSET_GUIDE } from "@/lib/guides/winter-coast-sunset";
import { spotPublicPath, spotSlugFromName } from "@/lib/spot-slug";

function guideSpotPath(storedName: string): string {
  return spotPublicPath(spotSlugFromName(storedName));
}

const NAMAL_YAFO = guideSpotPath("נמל יפו");
const HOF_GORDON = guideSpotPath("חוף גורדון");
const HOF_HILTON = guideSpotPath("חוף הילטון");
const MARINA_HERZLIYA = guideSpotPath("מרינה הרצליה");
const GAN_SIDNA_ALI = guideSpotPath("גן סידנא עלי");

export const TEL_AVIV_SUNSET_GUIDE = {
  path: "/guides/tel-aviv-sunset",
  regionSlug: "tel-aviv",
  regionPath: "/regions/tel-aviv",
  regionName: "תל אביב–יפו",
  regionLinkLabel: "עמוד תל אביב יפו",
  sharonPath: "/regions/sharon-coast",
  sharonLinkLabel: "עמוד השרון והחוף",
  title: "איפה לראות שקיעה בתל אביב: נקודות מומלצות בחורף ובקיץ",
  description:
    "איפה לראות שקיעה בתל אביב? נמל יפו, חוף גורדון וחוף הילטון, עם שעות שקיעה בחורף ובקיץ, מידע על חניה ונגישות וקישורים לנקודות.",
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  updatedLabel: "עודכן לאחרונה: 6 בדצמבר 2026",
  addSpotPath: "/spots/new",
  addSpotLabel: "הוסיפו אותו למפה",
  winterGuidePath: WINTER_COAST_SUNSET_GUIDE.path,
  winterGuideLabel: "שקיעות חורף על הים",
} as const;

/** A string, or a link whose label is the draft's own wording. */
export type CopyPart = string | { href: string; label: string };

export const START_HEADING = "איפה מתחילים?";

export const START_PARAGRAPHS: readonly (readonly CopyPart[])[] = [
  [
    "איפה לראות שקיעה בתל אביב? בנמל יפו, בחוף גורדון או בחוף הילטון. אלה שלוש הנקודות שהקהילה סימנה במפה שלנו בעיר. השמש שוקעת במערב, מעל הים התיכון, וחופי העיר פונים לשם.",
  ],
  [
    "בחורף השקיעה מוקדמת. לפי לוח הזריחה והשקיעה לתל אביב לשנת 2026, השקיעה הנראית היא בשעה 16:41 ביום 21 בדצמבר, ובשעה 19:51 ביום 21 ביוני. בין לבין היא נעה, ובסוף נובמבר ובתחילת דצמבר היא מגיעה גם לכ־16:37.",
  ],
  [
    "מצפון לעיר, בהרצליה, יש עוד שתי נקודות קרובות, ובהמשך הן מופיעות בקצרה. אלה נקודות מהמפה הקהילתית, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות לקוחים מעמודי הנקודות, ואינם מחליפים בדיקה במקום לפני היציאה. כל הנקודות בעיר מופיעות ב",
    {
      href: TEL_AVIV_SUNSET_GUIDE.regionPath,
      label: TEL_AVIV_SUNSET_GUIDE.regionLinkLabel,
    },
    ".",
  ],
];

export const SEASON_HEADING = "מתי שוקעת השמש בתל אביב, לפי עונה";

export const SEASON_LEAD =
  "הנה כמה תאריכים לדוגמה, לפי לוח הזריחה והשקיעה לתל אביב לשנת 2026, שקיעה נראית:";

export const SEASON_EXAMPLES = [
  "21 בדצמבר: 16:41",
  "21 במרץ: 17:53",
  "21 ביוני: 19:51",
  "21 בספטמבר: 18:40",
] as const;

export const SEASON_AFTER = [
  "אלה דוגמאות בלבד. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה, בעמוד הנקודה באתר.",
  "כהמלצת תכנון, כדאי להגיע כחצי שעה עד שלושת רבעי שעה לפני השקיעה, כדי למצוא מקום ולהתמקם. זו המלצה שלנו, לא זמן מדוד בנקודות. לפני היציאה בדקו את תחזית מזג האוויר, וצלמו ממקום בטוח.",
] as const;

export type TelAvivFact = {
  label: string;
  text: string;
};

export type TelAvivPlace = {
  /** Short spot name. Matches the live spot page and the Place item. */
  name: string;
  /** Section heading from the approved draft. */
  heading: string;
  path: string;
  linkLabel: string;
  facts: readonly TelAvivFact[];
};

export const TEL_AVIV_SUNSET_PLACES: readonly TelAvivPlace[] = [
  {
    name: "נמל יפו",
    heading: "נמל יפו: סירות, רציפים ושמיים רחבים",
    path: NAMAL_YAFO,
    linkLabel: "לעמוד נמל יפו ולניווט",
    facts: [
      {
        label: "מיקום והגעה",
        text: "בנמל יפו. לפי עמוד הנקודה, זו שקיעה מעל הנמל העתיק, עם סירות דיג, רציפי אבן ושמיים רחבים למערב. לניווט אל הסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
      },
      { label: "חניה", text: "חניון בתשלום." },
      {
        label: "נגישות",
        text: "נגיש לכיסא גלגלים. הרציף מונגש ויש חניות נכים.",
      },
      {
        label: "עונה ושעה",
        text: "אין בעמוד סימון של עונה מועדפת. בחורף השקיעה מוקדמת, ולכן כדאי להגיע באור.",
      },
      {
        label: "טיפ צילום",
        text: "נסו להשאיר בפריים קצת סירות או קצה רציף, כדי שהשקיעה תקבל הקשר של מקום. זו הצעת צילום, לא הבטחה לזווית מסוימת.",
      },
    ],
  },
  {
    name: "חוף גורדון",
    heading: "חוף גורדון: אופק פתוח מול קו העיר",
    path: HOF_GORDON,
    linkLabel: "לעמוד חוף גורדון ולניווט",
    facts: [
      {
        label: "מיקום והגעה",
        text: "בחוף גורדון. עמוד הנקודה מתאר קו חוף עם אופק פתוח. השתמשו בניווט שבעמוד כדי להגיע לסימון.",
      },
      { label: "חניה", text: "חניה בתשלום." },
      {
        label: "נגישות",
        text: "נגיש לכיסא גלגלים. לפי העירייה, ההנגשה מלאה.",
      },
      {
        label: "עונה ושעה",
        text: "לפי עמוד הנקודה, כדאי להגיע מוקדם לשעת הזהב מעל המים.",
      },
      {
        label: "טיפ צילום",
        text: "תנו לאופק מקום רחב בפריים, ושימו לב לקו הים. זו הצעת צילום בלבד.",
      },
    ],
  },
  {
    name: "חוף הילטון",
    heading: "חוף הילטון: שתי זוויות לשקיעה",
    path: HOF_HILTON,
    linkLabel: "לעמוד חוף הילטון ולניווט",
    facts: [
      {
        label: "מיקום והגעה",
        text: "בחוף הילטון. לפי עמוד הנקודה אפשר לתפוס את השקיעה משתי זוויות: מקו המים, ומגן העצמאות, שממנו צופים מגובה על השקיעה היורדת לים, יחד עם קו החוף ושובר הגלים. נווטו לסימון שבעמוד.",
      },
      { label: "חניה", text: "חניה בתשלום." },
      {
        label: "נגישות",
        text: "נגיש לכיסא גלגלים. לפי העירייה, זה החוף הנגיש ביותר בעיר.",
      },
      {
        label: "עונה ושעה",
        text: "אין בעמוד סימון של עונה מועדפת. כדאי לבדוק את שעת השקיעה ביום היציאה.",
      },
      {
        label: "טיפ צילום",
        text: "אם אתם עולים לגן העצמאות, נסו לכלול בפריים גם את קו החוף ואת שובר הגלים, ולא רק את השמש. זו הצעת צילום.",
      },
    ],
  },
];

export const NEARBY_HEADING = "קרוב לתל אביב: הרצליה";

/** Short mentions. Not repeated as full chapters or Place items. */
export const TEL_AVIV_NEARBY_SPOTS = [
  { name: "מרינה הרצליה", path: MARINA_HERZLIYA },
  { name: "גן סידנא עלי", path: GAN_SIDNA_ALI },
] as const;

export const NEARBY_PARAGRAPHS: readonly (readonly CopyPart[])[] = [
  [
    "מצפון לתל אביב, בהרצליה, מופיעות במפה עוד שתי נקודות. הן נמצאות ב",
    {
      href: TEL_AVIV_SUNSET_GUIDE.sharonPath,
      label: TEL_AVIV_SUNSET_GUIDE.sharonLinkLabel,
    },
    ", ולא בעמוד תל אביב.",
  ],
  [
    { href: MARINA_HERZLIYA, label: "מרינה הרצליה" },
    ": לפי העמוד, נקודת עגינה למאות סירות, עם טיילת, מסעדות והרבה נקודות שקיעה רומנטיות. חניון בתשלום, ונגיש לכיסא גלגלים, עם חניות נכים ברחבה.",
  ],
  [
    { href: GAN_SIDNA_ALI, label: "גן סידנא עלי" },
    ": לפי העמוד, גן לאומי המחובר לחוף, עם מערות ומצוקים מרשימים. יש חניה ליד המסגד. בעמוד עדיין אין מידע על נגישות.",
  ],
  [
    "למדריך רחב יותר לאורך החוף, ראו את ",
    {
      href: TEL_AVIV_SUNSET_GUIDE.winterGuidePath,
      label: TEL_AVIV_SUNSET_GUIDE.winterGuideLabel,
    },
    ".",
  ],
];

export const FAQ_HEADING = "שאלות ותשובות";

export const TEL_AVIV_SUNSET_FAQS = [
  {
    question: "איפה לראות שקיעה בתל אביב?",
    answer:
      "במפה שלנו מופיעות בתל אביב יפו שלוש נקודות: נמל יפו, חוף גורדון וחוף הילטון. השמש שוקעת במערב, מעל הים התיכון. בנמל יפו מתוארים סירות ורציפי אבן, בחוף גורדון אופק פתוח, ובחוף הילטון שתי זוויות לשקיעה, מקו המים ומגן העצמאות.",
  },
  {
    question: "מתי שוקעת השמש בתל אביב?",
    answer:
      "לפי לוח הזריחה והשקיעה לתל אביב לשנת 2026, השקיעה הנראית היא בשעה 16:41 ביום 21 בדצמבר, 17:53 ביום 21 במרץ, 19:51 ביום 21 ביוני ו־18:40 ביום 21 בספטמבר. בסוף נובמבר ובתחילת דצמבר היא מגיעה גם לכ־16:37. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
  },
  {
    question: "יש שקיעה בתל אביב גם בחורף?",
    answer:
      "כן. השמש שוקעת בכל עונות השנה, ובחורף היא שוקעת מוקדם, סביב 16:41 באמצע החורף. כדאי להגיע לנקודה בעוד אור יום, ולבדוק את תחזית מזג האוויר לפני היציאה.",
  },
  {
    question: "איפה אפשר לראות שקיעה בתל אביב עם חניה?",
    answer:
      "בנמל יפו, בחוף גורדון ובחוף הילטון מסומנת באתר חניה בתשלום. גם במרינה הרצליה מסומן חניון בתשלום, ובגן סידנא עלי בהרצליה מסומנת חניה ליד המסגד.",
  },
  {
    question: "אילו נקודות לשקיעה בתל אביב נגישות לכיסא גלגלים?",
    answer:
      "נמל יפו, חוף גורדון וחוף הילטון מסומנים באתר כנגישים לכיסא גלגלים. בנמל יפו הרציף מונגש ויש חניות נכים, בחוף גורדון ההנגשה מלאה לפי העירייה, ולפי העירייה חוף הילטון הוא החוף הנגיש ביותר בעיר. גם מרינה הרצליה מסומנת כנגישה, עם חניות נכים ברחבה.",
  },
  {
    question: "לאיזה כיוון שוקעת השמש בתל אביב?",
    answer:
      "לכיוון מערב, אל הים. לפי נתוני Time and Date לתל אביב, באמצע החורף השמש שוקעת בכיוון דרום מערב, בזווית של כ243 מעלות, ובאמצע הקיץ בכיוון צפון מערב, בזווית של כ299 מעלות.",
  },
  {
    question: "כמה זמן לפני השקיעה כדאי להגיע?",
    answer:
      "המלצת התכנון שלנו היא כחצי שעה עד שלושת רבעי שעה לפני השקיעה, כדי למצוא מקום ולהתמקם. בחורף, כשהשקיעה מוקדמת, כדאי לתכנן את היציאה בהתאם.",
  },
] as const;

export const CLOSING_HEADING = "מכירים נקודה בתל אביב? הוסיפו אותה";

export const CLOSING_BEFORE =
  "בתל אביב יש עוד הרבה פינות, ורק שלוש מהן במפה כרגע. אם יש לכם מקום אהוב לשקיעה, ";

export const CLOSING_AFTER =
  ". כתבו איפה חונים, איך מגיעים ומה מצב הנגישות. הפרטים הקטנים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים.";
