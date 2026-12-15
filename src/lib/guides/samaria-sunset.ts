/**
 * Approved copy for the Samaria sunset guide.
 * Reader-facing wording comes from the approved draft. Draft notes stay out:
 * the approval heading, the proposed-title / meta / path lines, and the raw
 * JSON-LD block.
 *
 * Spot paths use the published slug map (`spotSlugFromName` of the stored
 * name). All four names in this guide are in that map.
 *
 * datePublished and dateModified are the publish date of this guide.
 */

import { GUSH_ETZION_SUNSET_GUIDE } from "@/lib/guides/gush-etzion-sunset";
import { JERUSALEM_SUNSET_GUIDE } from "@/lib/guides/jerusalem-sunset";
import { spotPublicPath, spotSlugFromName } from "@/lib/spot-slug";

function guideSpotPath(storedName: string): string {
  return spotPublicPath(spotSlugFromName(storedName));
}

const MIRPESET = guideSpotPath("המרפסת של המדינה");
const PARK_AFEK = guideSpotPath("פארק אפק");
const TZUR_SHALOM = guideSpotPath("מצפה צור שלום");
const TURTLES = guideSpotPath("בריכת הצבים");

export const SAMARIA_SUNSET_GUIDE = {
  path: "/guides/samaria-sunset",
  regionSlug: "samaria",
  regionPath: "/regions/samaria",
  regionName: "שומרון ובנימין",
  regionLinkLabel: "עמוד שומרון ובנימין",
  title: "איפה לראות שקיעה בשומרון: המרפסת של המדינה, פארק אפק ומצפה צור שלום",
  description:
    "איפה לראות שקיעה בשומרון? המרפסת של המדינה, פארק אפק ומצפה צור שלום, עם אזכור לבריכת הצבים בנחל קנה, שעות שקיעה לפי עונה ומידע על חניה.",
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  updatedLabel: "עודכן לאחרונה: 13 בדצמבר 2026",
  addSpotPath: "/spots/new",
  addSpotLabel: "הוסיפו אותו למפה",
  jerusalemGuidePath: JERUSALEM_SUNSET_GUIDE.path,
  jerusalemGuideLabel: "שקיעות בירושלים",
  gushGuidePath: GUSH_ETZION_SUNSET_GUIDE.path,
  gushGuideLabel: "שקיעות בגוש עציון",
} as const;

/** A string, or a link whose label is the draft's own wording. */
export type CopyPart = string | { href: string; label: string };

export const START_HEADING = "איפה מתחילים?";

export const START_PARAGRAPHS: readonly (readonly CopyPart[])[] = [
  [
    "איפה לראות שקיעה בשומרון? במפה שלנו יש בשומרון ארבע נקודות: המרפסת של המדינה, פארק אפק, מצפה צור שלום ובריכת הצבים בנחל קנה. על שלוש הראשונות יש כאן פירוט, ואת בריכת הצבים הזכרנו בקצרה. השמש שוקעת במערב, והנוף נפתח אל מרכז הארץ.",
  ],
  [
    "פארק אפק נמצא בתחילת הדרך מהמרכז לכיוון השומרון, בקצה האזור, ולכן הוא לא לגמרי בשומרון. בכל זאת כדאי להכיר אותו.",
  ],
  [
    "באמצע החורף השקיעה מוקדמת. לפי לוחות הזריחה והשקיעה לירושלים ולתל אביב לשנת 2026, ב21 בדצמבר היא בין 16:39 ל16:43, וב21 ביוני בין 19:47 ל19:52. הפירוט והמקורות בהמשך.",
  ],
  ["אין תשלום על הכניסה לנקודות שבמדריך."],
  [
    "אלה נקודות מהמפה הקהילתית, לא דירוג שנקבע בבדיקת שטח. פרטי החניה והנגישות מבוססים על מה שאומת לנו, ואינם מחליפים בדיקה במקום לפני היציאה. כל הנקודות מופיעות ב",
    {
      href: SAMARIA_SUNSET_GUIDE.regionPath,
      label: SAMARIA_SUNSET_GUIDE.regionLinkLabel,
    },
    ".",
  ],
];

export const SEASON_HEADING = "מתי שוקעת השמש בשומרון, לפי עונה";

export const SEASON_INTRO =
  "אין לנו לוח שקיעה נפרד לשומרון, ולכן הנתונים כאן הם של ירושלים, ועם בדיקה מול תל אביב. בכל שורה המספר הנמוך הוא שקיעה מחושבת לפי אתר Time and Date, והגבוה הוא שקיעה נראית לפי לוח 2net, לשנת 2026:";

export const SEASON_ROWS = [
  "21 בדצמבר: בין 16:39 ל16:43",
  "21 במרץ: בין 17:51 ל17:55",
  "21 ביוני: בין 19:47 ל19:52",
  "21 בספטמבר: בין 18:37 ל18:41",
] as const;

export const SEASON_AFTER = [
  "בסוף נובמבר ובתחילת דצמבר השקיעה מוקדמת עוד יותר, בין 16:34 ל16:39. 21 במרץ הוא עדיין לפני המעבר לשעון קיץ.",
  "אלה דוגמאות, והשעה משתנה מיום ליום. כל עמוד נקודה באתר מציג את השעה של היום, ולכן כדאי לבדוק אותה ביום היציאה.",
  "כהמלצת תכנון, כדאי להגיע כחצי שעה לפני השקיעה, כדי להתמקם. זו המלצה שלנו, לא זמן מדוד בנקודות.",
] as const;

export type SamariaFact = {
  label: string;
  text: string;
};

export type SamariaPlace = {
  /** Stored spot name. Matches the live spot page and the Place item. */
  name: string;
  /** Section heading from the approved draft. */
  heading: string;
  path: string;
  linkLabel: string;
  facts: readonly SamariaFact[];
};

export const SAMARIA_SUNSET_PLACES: readonly SamariaPlace[] = [
  {
    name: "המרפסת של המדינה",
    heading: "המרפסת של המדינה: פנורמה על מערב השומרון",
    path: MIRPESET,
    linkLabel: "לעמוד המרפסת של המדינה ולניווט",
    facts: [
      {
        label: "מה יש שם",
        text: "לפי עמוד הנקודה, תצפית פנורמית חזקה על מערב השומרון ועל גוש דן. זה מקום תיירותי.",
      },
      {
        label: "מיקום והגעה",
        text: "הנקודה מסומנת באזור שומרון. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
      },
      {
        label: "חניה",
        text: "יש חניה במקום.",
      },
      {
        label: "נגישות",
        text: "המקום נגיש, והשביל מהחניה למצפור מונגש.",
      },
      {
        label: "עונה ושעה",
        text: "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:40 בדצמבר ו19:50 ביוני.",
      },
      {
        label: "טיפ צילום",
        text: "בתצפית פנורמית כדאי להשאיר בפריים קו אופק ארוך, כדי ללכוד את הרוחב. זו הצעה שלנו.",
      },
    ],
  },
  {
    name: "פארק אפק",
    heading: "פארק אפק: שקיעה על ערי המרכז",
    path: PARK_AFEK,
    linkLabel: "לעמוד פארק אפק ולניווט",
    facts: [
      {
        label: "מה יש שם",
        text: "לפי העמוד, בתחילת הדרך מהמרכז לכיוון השומרון יש פארק משרדים ומסחר. אם הולכים בתוכו, יש נקודות שבהן אפשר לראות את השקיעה על ערי המרכז. ליד הבנק יש מרפסת שכדאי לצפות ממנה. למיטב ידיעתנו, המרפסת פתוחה לציבור בשעת השקיעה.",
      },
      {
        label: "מיקום והגעה",
        text: "בקצה האזור, בתחילת הדרך מהמרכז לשומרון. את הנקודה המדויקת בתוך הפארק אפשר למצוא בניווט שבעמוד.",
      },
      {
        label: "חניה",
        text: "אפשר לחנות בויקטורי או ליד שאר החנויות בפארק.",
      },
      {
        label: "עונה ושעה",
        text: "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:40 בדצמבר ו19:50 ביוני.",
      },
      {
        label: "טיפ",
        text: "זה פארק משרדים ומסחר, ולכן כדאי להתנהג בו בנימוס ולכבד את המקום. זו המלצה שלנו.",
      },
    ],
  },
  {
    name: "מצפה צור שלום",
    heading: "מצפה צור שלום: נוף אל המרכז והים",
    path: TZUR_SHALOM,
    linkLabel: "לעמוד מצפה צור שלום ולניווט",
    facts: [
      {
        label: "מה יש שם",
        text: "לפי העמוד, נקודה שמתצפתת על המרכז ועל הים מכיוון מזרח השומרון. זו נקודה לזכר שני חיילים, צור אברהם ושלום מנחם.",
      },
      {
        label: "מיקום והגעה",
        text: "הנקודה מסומנת באזור אלקנה. יש שלט שמכווין אליה מהכביש. לניווט לסימון המדויק לחצו על ״ניווט לנקודה״ בעמוד.",
      },
      {
        label: "עונה ושעה",
        text: "אין בעמוד סימון של עונה מועדפת. שעת השקיעה באתר היא בערך 16:40 בדצמבר ו19:50 ביוני.",
      },
      {
        label: "טיפ",
        text: "זו נקודה לזכר, כדאי להתנהג בה בהתאם. זו המלצה שלנו.",
      },
    ],
  },
];

/** Short mention. Not a Place item in the guide JSON-LD. The page still shows its cover when one exists. */
export const SAMARIA_SUNSET_BRIEF = {
  name: "בריכת הצבים",
  path: TURTLES,
} as const;

export const BRIEF_HEADING = "בקצרה: בריכת הצבים בנחל קנה";

export const BRIEF_PARAGRAPH: readonly CopyPart[] = [
  { href: TURTLES, label: "בריכת הצבים" },
  " נמצאת בתוך נחל קנה, והיא מסומנת במפה כנקודת שקיעה באזור שומרון. אין לה עדיין תיאור בעמוד, ולכן לא כתבנו עליה יותר מזה.",
];

export const FAQ_HEADING = "שאלות ותשובות";

export const SAMARIA_SUNSET_FAQS = [
  {
    question: "איפה לראות שקיעה בשומרון?",
    answer:
      "במפה שלנו מופיעות בשומרון ארבע נקודות: המרפסת של המדינה, פארק אפק, מצפה צור שלום ובריכת הצבים בנחל קנה. השמש שוקעת במערב, והנוף משלוש הנקודות הראשונות נפתח אל מרכז הארץ.",
  },
  {
    question: "מתי שוקעת השמש בשומרון?",
    answer:
      "לפי לוחות הזריחה והשקיעה לירושלים ולתל אביב לשנת 2026, באמצע דצמבר השקיעה היא בין 16:39 ל16:43, באמצע מרץ בין 17:51 ל17:55, באמצע יוני בין 19:47 ל19:52, ובאמצע ספטמבר בין 18:37 ל18:41. השעה משתנה מיום ליום, ולכן כדאי לבדוק אותה ביום היציאה בעמוד הנקודה.",
  },
  {
    question: "יש שקיעה בשומרון גם בחורף?",
    answer:
      "כן. השמש שוקעת בכל עונות השנה, ובחורף היא שוקעת מוקדם, בתחילת דצמבר בין 16:34 ל16:39. כדאי לבדוק תחזית מזג אוויר לפני היציאה.",
  },
  {
    question: "לאיזה כיוון שוקעת השמש בשומרון?",
    answer:
      "לכיוון מערב. לפי נתוני Time and Date לירושלים, באמצע החורף השמש שוקעת בכיוון דרום מערב, בזווית של כ243 מעלות, ובאמצע הקיץ בכיוון צפון מערב, בזווית של כ298 מעלות.",
  },
  {
    question: "איפה אפשר לראות שקיעה בשומרון עם חניה?",
    answer:
      "במרפסת של המדינה יש חניה במקום. בפארק אפק אפשר לחנות בחניון ויקטורי או ליד החנויות הסמוכות. על מצפה צור שלום ועל בריכת הצבים אין לנו עדיין מידע על חניה.",
  },
  {
    question: "אילו נקודות לשקיעה בשומרון נגישות?",
    answer:
      "המרפסת של המדינה נגישה, והשביל מהחניה למצפור מונגש. על שאר הנקודות אין לנו עדיין מידע על נגישות.",
  },
  {
    question: "יש תשלום על הכניסה לנקודות השקיעה בשומרון?",
    answer: "אין. אין תשלום על הכניסה לנקודות שבמדריך.",
  },
  {
    question: "אילו נקודות צופות אל מרכז הארץ בשקיעה?",
    answer:
      "לפי עמודי הנקודות, בפארק אפק אפשר לראות את השקיעה על ערי המרכז, המרפסת של המדינה צופה על מערב השומרון וגוש דן, ומצפה צור שלום צופה על המרכז והים.",
  },
  {
    question: "כמה זמן לפני השקיעה כדאי להגיע?",
    answer:
      "המלצת התכנון שלנו היא כחצי שעה לפני השקיעה, כדי למצוא מקום ולהתמקם. בחורף, כשהשקיעה מוקדמת, כדאי לתכנן את היציאה בהתאם.",
  },
  {
    question: "יש באתר מדריכי שקיעה לאזורים קרובים?",
    answer: "כן. יש באתר מדריך לשקיעות בירושלים ומדריך לשקיעות בגוש עציון.",
  },
] as const;

export const CLOSING_HEADING = "מכירים נקודה בשומרון? הוסיפו אותה";

export const CLOSING_BEFORE =
  "יש עוד מצפורים ופינות שאנחנו לא מכירים. אם יש לכם מקום אהוב לשקיעה בשומרון, ";

export const CLOSING_AFTER =
  ". כתבו איפה חונים, איך מגיעים ומה מצב הנגישות. הפרטים האלה עוזרים לאחרים לצאת לדרך עם פחות ניחושים.";

export const NEARBY_GUIDES: readonly CopyPart[] = [
  "אזורים קרובים: ",
  {
    href: SAMARIA_SUNSET_GUIDE.jerusalemGuidePath,
    label: SAMARIA_SUNSET_GUIDE.jerusalemGuideLabel,
  },
  " ו",
  {
    href: SAMARIA_SUNSET_GUIDE.gushGuidePath,
    label: SAMARIA_SUNSET_GUIDE.gushGuideLabel,
  },
  ".",
];
