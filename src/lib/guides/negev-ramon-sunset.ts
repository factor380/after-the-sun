/**
 * Approved copy for the Negev and Mitzpe Ramon sunset guide.
 * Reader-facing wording comes from the approved draft. Draft notes stay out:
 * the approval heading, the proposed-title / meta / path lines, the raw JSON-LD
 * block, and everything from "הערות לבנימין" onward.
 *
 * The breadcrumb parent is הדרום והשפלה. Eilat promenade stays a short mention
 * with no spot link; the sentence points at the winter coast guide, where that
 * spot already has a full chapter.
 *
 * The Mitzpe Ramon spot's live title is "תצפית מצפה רמון בהר גמל", but its
 * public slug was kept from an earlier name. Transliterating the current title
 * produces /spots/tatzpit-mitzpe-ramon-be-har-gamal, which is not the published
 * page. The guide links the canonical path that page already uses.
 */

import { SHFELA_SOUTH_SUNSET_GUIDE } from "@/lib/guides/shfela-south-sunset";
import { WINTER_COAST_SUNSET_GUIDE } from "@/lib/guides/winter-coast-sunset";
import { spotPublicPath, spotSlugFromName } from "@/lib/spot-slug";

function guideSpotPath(storedName: string): string {
  return spotPublicPath(spotSlugFromName(storedName));
}

/** Published canonical path. Not `spotSlugFromName` of the current title. */
const MITZPE_RAMON = spotPublicPath("tatzpit-mitzpe-ramon");
const SDE_BOKER = guideSpotPath("שדה בוקר");
const ARAD = guideSpotPath("תצפית בערד ברובע האמנים");
const DIMONA = guideSpotPath("כפר סטודנטים בדימונה");
const YATIR = guideSpotPath("יער יתיר");
const HANKIN = guideSpotPath("גבעת אברהם הנקין");

export const NEGEV_RAMON_SUNSET_GUIDE = {
  path: "/guides/negev-ramon-sunset",
  regionSlug: "south-shfela",
  regionPath: "/regions/south-shfela",
  regionName: "הדרום והשפלה",
  regionLinkLabel: "עמוד הדרום והשפלה",
  title: "איפה לראות שקיעה במדבר הנגב ובמצפה רמון: מתצפית הר גמל עד שדה בוקר",
  seoTitle: "שקיעה במדבר ובמצפה רמון: הר גמל ושדה בוקר",
  description:
    "איפה לראות שקיעה במדבר הנגב ובמצפה רמון? תצפית הר גמל על המכתש ותצפית בשדה בוקר, עם שעת שקיעה מוקדמת בחורף וקישורים לנקודות במפה.",
  datePublished: "2026-11-29",
  dateModified: "2026-11-29",
  updatedLabel: "עודכן לאחרונה: 29 בנובמבר 2026",
  addSpotPath: "/spots/new",
  addSpotLabel: "הוסיפו אותה למפה",
  shfelaGuidePath: SHFELA_SOUTH_SUNSET_GUIDE.path,
  shfelaGuideLabel: "איפה לראות שקיעה בדרום ובשפלה",
  winterGuidePath: WINTER_COAST_SUNSET_GUIDE.path,
  winterGuideLabel: "שקיעות חורף על הים",
} as const;

/** A string, or a link whose label is the draft's own wording. */
export type CopyPart = string | { href: string; label: string };

export const START_HEADING = "איפה מתחילים?";

export const START_PARAGRAPHS: readonly (readonly CopyPart[])[] = [
  [
    "לשקיעה במצפה רמון אפשר להתחיל ב",
    { href: MITZPE_RAMON, label: "תצפית מצפה רמון בהר גמל" },
    ". זו מרפסת תצפית שצופה על המכתש. בדרך אל הר הנגב אפשר לעצור גם ב",
    { href: SDE_BOKER, label: "תצפית בשדה בוקר" },
    ", מול המדבר הפתוח.",
  ],
  [
    "עוד תצפיות בנגב מופיעות במפה, בערד, בדימונה, ביער יתיר ובגבעת אברהם הנקין. הפירוט עליהן נמצא במדריך ",
    {
      href: NEGEV_RAMON_SUNSET_GUIDE.shfelaGuidePath,
      label: NEGEV_RAMON_SUNSET_GUIDE.shfelaGuideLabel,
    },
    ", ולכן כאן הן מוזכרות רק בקצרה.",
  ],
  [
    "אלה נקודות שמופיעות במפה הקהילתית שלנו, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות כאן לקוחים מעמודי הנקודות, ורק במקומות שבהם כבר יש סימון באתר. הם אינם מחליפים בדיקה במקום לפני היציאה. הנקודות מופיעות ב",
    {
      href: NEGEV_RAMON_SUNSET_GUIDE.regionPath,
      label: NEGEV_RAMON_SUNSET_GUIDE.regionLinkLabel,
    },
    ".",
  ],
];

export const BEFORE_HEADING = "לפני שיוצאים לשקיעה במדבר בחורף";

export const BEFORE_PARAGRAPHS = [
  "בחורף השקיעה במצפה רמון מגיעה מוקדם. לפי לוח הזריחה והשקיעה למצפה רמון באתר Time and Date לשנת 2026, השקיעה ביום 21 בדצמבר היא בשעה 16:43, וביום 21 ביוני בשעה 19:46. השעה משתנה לפי המקום והתאריך, ולכן כדאי לבדוק את שעת השקיעה ביום היציאה בעמוד הנקודה באתר.",
  "כהמלצת תכנון, כדאי להגיע כחצי שעה עד שלושת רבעי שעה לפני השקיעה, כדי למצוא מקום ולהכיר את הדרך חזרה באור. זו המלצה שלנו, לא זמן הליכה מדוד בנקודות.",
  "אחרי השקיעה מתקרר מהר במדבר, והחשכה יורדת מוקדם. כדאי להביא שכבה חמה, ולבדוק את תחזית מזג האוויר לפני היציאה. צלמו ממקום בטוח, הרחק משפת מצוק, וכבדו שילוט והנחיות במקום.",
] as const;

export type NegevFact = {
  label: string;
  text: string;
};

export type NegevPlace = {
  /** Short spot name. Matches the live spot page and the Place item. */
  name: string;
  /** Section heading from the approved draft. */
  heading: string;
  path: string;
  linkLabel: string;
  facts: readonly NegevFact[];
  /** Extra paragraphs. Sde Boker uses these instead of labeled facts. */
  paragraphs: readonly (readonly CopyPart[])[];
};

export const NEGEV_RAMON_SUNSET_PLACES: readonly NegevPlace[] = [
  {
    name: "תצפית מצפה רמון בהר גמל",
    heading: "תצפית מצפה רמון בהר גמל: מרפסת מול המכתש",
    path: MITZPE_RAMON,
    linkLabel: "לעמוד תצפית מצפה רמון בהר גמל ולניווט",
    facts: [
      {
        label: "מיקום והגעה",
        text: "במצפה רמון, בנגב. זו מרפסת תצפית שצופה על המכתש. עמוד הנקודה מתאר תצפית על המכתש. פתחו את עמוד הנקודה ובחרו ב״ניווט לנקודה״, כדי להגיע לסימון שבמפה.",
      },
      {
        label: "עונה ושעה",
        text: "אין באתר סימון של עונה מועדפת. בחורף השקיעה מוקדמת, ואחריה מתקרר מהר. בדקו את שעת השקיעה ביום היציאה בעמוד הנקודה.",
      },
      {
        label: "טיפ צילום",
        text: "נסו לתת למכתש מקום רחב בפריים, ולהשאיר מעט מהמרפסת בקדמת התמונה. צלמו ממקום בטוח, ואל תתקרבו לשפת המצוק בשביל זווית נוספת, במיוחד כשהאור יורד. זו הצעת צילום, לא הבטחה לזווית מסוימת.",
      },
    ],
    paragraphs: [],
  },
  {
    name: "שדה בוקר",
    heading: "תצפית בשדה בוקר: עצירה מול המדבר הפתוח",
    path: SDE_BOKER,
    linkLabel: "לעמוד שדה בוקר ולניווט",
    facts: [],
    paragraphs: [
      [
        "הנקודה היא תצפית בשדה בוקר. עמוד הנקודה מתאר שבקיבוץ, שבו קבור בן גוריון, מסתתרות נקודות תצפית לשקיעה, הפונות למדבר הפתוח. השתמשו בניווט שבעמוד כדי להגיע לסימון. בעמוד עדיין אין מידע על חניה או על נגישות.",
      ],
      [
        "פירוט נוסף על הנקודה מופיע במדריך ",
        {
          href: NEGEV_RAMON_SUNSET_GUIDE.shfelaGuidePath,
          label: NEGEV_RAMON_SUNSET_GUIDE.shfelaGuideLabel,
        },
        ".",
      ],
    ],
  },
];

export const MORE_NEGEV_HEADING = "עוד תצפיות בנגב";

/** Short mentions with spot links. Not full chapters or Place items. */
export const NEGEV_RAMON_MORE_SPOTS = [
  { name: "תצפית בערד ברובע האמנים", path: ARAD },
  { name: "כפר סטודנטים בדימונה", path: DIMONA },
  { name: "יער יתיר", path: YATIR },
  { name: "גבעת אברהם הנקין", path: HANKIN },
] as const;

export const MORE_NEGEV_PARAGRAPHS: readonly (readonly CopyPart[])[] = [
  [
    "אם אתם ממשיכים בנגב, יש במפה עוד כמה נקודות שכבר מופיעות במדריך השפלה והדרום.",
  ],
  [
    "ב",
    { href: ARAD, label: "תצפית בערד ברובע האמנים" },
    " מתוארות גבעות כורכר ונוף מדברי. בעמוד מסומנות חניה ונגישות לכיסא גלגלים.",
  ],
  [
    "ב",
    { href: DIMONA, label: "כפר הסטודנטים בדימונה" },
    " יש חניה ליד הבר. הנקודה עצמה אינה נגישה לכיסא גלגלים, גם אם החניה כן. לפי עמוד הנקודה המקום משקיף על העיר, ועל השמש שמאדימה בשמיים.",
  ],
  [
    "ב",
    { href: YATIR, label: "יער יתיר" },
    " מסומן באתר שאין חניה במקום, ושהמקום אינו נגיש. התיאור מציין נקודת שקיעה כחלק ממסלול, בעיקר בשביל ישראל.",
  ],
  [
    "גם ",
    { href: HANKIN, label: "גבעת אברהם הנקין" },
    " מופיעה במפה, ומתוארת כגבעה עם נדנדה. בעמוד עדיין אין מידע על חניה או על נגישות.",
  ],
  [
    "את הפירוט המלא על הנקודות האלה תמצאו במדריך ",
    {
      href: NEGEV_RAMON_SUNSET_GUIDE.shfelaGuidePath,
      label: NEGEV_RAMON_SUNSET_GUIDE.shfelaGuideLabel,
    },
    ".",
  ],
];

export const EILAT_NOTE = {
  id: "eilat-brief",
  heading: "אילת, בקצרה",
  paragraphs: [
    [
      "מי שממשיך דרומה עד אילת יכול לעצור בטיילת אילת, מול ים סוף. הנקודה כבר מופיעה במדריך ",
      {
        href: NEGEV_RAMON_SUNSET_GUIDE.winterGuidePath,
        label: NEGEV_RAMON_SUNSET_GUIDE.winterGuideLabel,
      },
      ", עם פירוט על הגעה, חניה ונגישות. לכן היא לא חוזרת כאן כפרק מלא. בדקו את שעת השקיעה המקומית לפני היציאה, ואל תניחו שהיא זהה לזו שבמצפה רמון.",
    ],
  ] as const,
};

export const FAQ_HEADING = "שאלות ותשובות";

export const NEGEV_RAMON_SUNSET_FAQS = [
  {
    question: "איפה לראות שקיעה במצפה רמון?",
    answer:
      "במפה מופיעה תצפית מצפה רמון בהר גמל, מרפסת תצפית שצופה על המכתש. נווטו לסימון שבעמוד הנקודה, ובדקו את שעת השקיעה ביום היציאה.",
  },
  {
    question: "מתי שוקעת השמש במצפה רמון בחורף?",
    answer:
      "בחורף השקיעה מוקדמת. לפי לוח הזריחה והשקיעה למצפה רמון באתר Time and Date לשנת 2026, השקיעה ביום 21 בדצמבר היא בשעה 16:43, לעומת 19:46 ביום 21 ביוני. השעה משתנה לפי התאריך, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
  },
  {
    question: "יש עוד תצפיות שקיעה בנגב?",
    answer:
      "כן. במפה מופיעה גם תצפית בשדה בוקר, מול המדבר הפתוח. תצפית בערד ברובע האמנים, כפר הסטודנטים בדימונה, יער יתיר וגבעת אברהם הנקין מופיעים במדריך איפה לראות שקיעה בדרום ובשפלה.",
  },
  {
    question: "אילו נקודות מסומנות עם חניה או נגישות?",
    answer:
      "בתצפית מצפה רמון בהר גמל ובתצפית בשדה בוקר עדיין אין באתר מידע על חניה או על נגישות. בתצפית בערד ברובע האמנים מסומנות חניה ונגישות לכיסא גלגלים. בכפר הסטודנטים בדימונה יש חניה ליד הבר, והנקודה עצמה אינה נגישה לכיסא גלגלים. ביער יתיר מסומן שאין חניה במקום, ושהמקום אינו נגיש. גם כשיש סימון, כדאי לברר את התנאים העדכניים לפני היציאה.",
  },
  {
    question: "כמה זמן לפני השקיעה כדאי להגיע?",
    answer:
      "המלצת התכנון שלנו היא כחצי שעה עד שלושת רבעי שעה לפני השקיעה, ובמידת הצורך מוקדם יותר. בחורף השקיעה מוקדמת, ואחריה מתקרר ומתחשך מהר. כדאי להכיר את הדרך חזרה באור.",
  },
] as const;

export const CLOSING_HEADING = "מכירים פינה שעוד לא במפה?";

export const CLOSING_BEFORE =
  "אם יש לכם תצפית אהובה לשקיעה במצפה רמון, בערבה או במדבר הנגב, ";

export const CLOSING_AFTER =
  ". כתבו איפה חונים, איך מגיעים, מה מצב הנגישות והאם יש שער או שעת סגירה. הפרטים הקטנים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים, במיוחד כשהשמש יורדת מוקדם.";
