import { PHOTO_HINT } from "@/lib/i18n/photo-hint";

export type Locale = "he";

export const locales: Locale[] = ["he"];

type Dict = {
  brand: string;
  tagline: string;
  spots: string;
  spotsEmpty: string;
  addSpot: string;
  campaignNav: string;
  regionsNav: string;
  navMenu: string;
  navMenuClose: string;
  signIn: string;
  signOut: string;
  setupNeeded: string;
  shareSpotTitle: string;
  shareSpotSubtitle: string;
  shareSpotSignInNote: string;
  pickOnMapHint: string;
  useMyLocation: string;
  locatingMyPosition: string;
  locationReady: string;
  suggestionThanksTitle: string;
  suggestionThanksBody: string;
  suggestionCreditNote: string;
  contributorNameLabel: string;
  addedByPrefix: string;
  moreDetails: string;
  suggestSubmit: string;
  submitNotice: string;
  signedInCredit: string;
  signedInCreditNoName: string;
  photoSignedOutNote: string;
  adminSuggestionsTitle: string;
  adminSuggestionsDescription: string;
  adminSuggestionsSubtitle: string;
  adminSuggestionsEmpty: string;
  adminApprove: string;
  adminReject: string;
  adminForbidden: string;
  adminNoName: string;
  adminAllSpots: string;
  adminEditSpot: string;
  adminEditSpotTitle: string;
  adminEditSpotSubtitle: string;
  adminSpotsTitle: string;
  adminSpotsDescription: string;
  adminSpotsSubtitle: string;
  adminSpotsEmpty: string;
  adminForbiddenEdit: string;
  adminNeedSignIn: string;
  adminSpotNotFound: string;
  adminInvalidSpot: string;
  adminNameTooShort: string;
  adminNameTooLong: string;
  adminDescriptionTooLong: string;
  adminRegionTooLong: string;
  adminContributorTooLong: string;
  adminNoteTooLong: string;
  adminStatusInvalid: string;
  adminPhotoInvalid: string;
  adminAmenitiesInvalid: string;
  adminUnknownPhoto: string;
  adminCoordinatesInvalid: string;
  adminRequestBlocked: string;
  adminStatusLabel: string;
  adminStatusPending: string;
  adminStatusApproved: string;
  adminStatusRejected: string;
  adminContributorEditLabel: string;
  adminRemoveCover: string;
  adminGalleryLabel: string;
  adminRemoveGalleryPhoto: string;
  adminSavedHidden: string;
  adminCoverUrlLabel: string;
  adminCoverMoved: string;
  adminCoverRemoved: string;
  adminNewCoverLabel: string;
  adminSpotSourceLabel: string;
  adminBackToSuggestions: string;
  draftSignInHint: string;
  draftRestored: string;
  draftPhotosMissing: string;
  draftSaveFailed: string;
  configureSupabase: string;
  backHome: string;
  name: string;
  description: string;
  regionOptional: string;
  parkingQuestion: string;
  parkingYes: string;
  parkingPaid: string;
  parkingNo: string;
  parkingNoteLabel: string;
  parkingNotePlaceholder: string;
  accessibilityQuestion: string;
  accessibilityYes: string;
  accessibilityPartial: string;
  accessibilityNo: string;
  accessibilityNoteLabel: string;
  accessibilityNotePlaceholder: string;
  photoOptional: string;
  photoOptionalCreate: string;
  photoCreateHint: string;
  photoCreateLimit: string;
  photoHint: string;
  photoRemove: string;
  photoTooLarge: string;
  photoCompressFailed: string;
  photoCompressing: string;
  photoLoading: string;
  photoLoadFailed: string;
  photoPickBusy: string;
  photoInvalidType: string;
  photoHeicUnsupported: string;
  photoBlockedSubmit: string;
  photoStorageMissing: string;
  sendWithoutRestoredPhoto: string;
  adminNav: string;
  photoUploadFailed: string;
  photoUrlOptional: string;
  photoLandscapeGuide: string;
  photoCount: string;
  photoOpenFull: string;
  photoClose: string;
  photoPrevious: string;
  photoNext: string;
  photoDelete: string;
  photoDeleting: string;
  photoDeleteConfirm: string;
  photoDeleteFailed: string;
  photoAddTitle: string;
  photoAddSubtitle: string;
  photoAddSubmit: string;
  photoAddUploading: string;
  photoAddThanks: string;
  photoAddFailed: string;
  photoAddSignIn: string;
  photoAddPickFirst: string;
  photoAddDuplicate: string;
  photoAddSpotLimit: string;
  photoAddUserLimit: string;
  photoAddTooMany: string;
  uploadTermsNotice: string;
  uploadTermsCheckbox: string;
  uploadTermsRequired: string;
  namePlaceholder: string;
  descriptionPlaceholder: string;
  regionPlaceholder: string;
  tapMap: string;
  clickMapError: string;
  searchPlaceLabel: string;
  searchPlacePlaceholder: string;
  searching: string;
  searchNoResults: string;
  searchError: string;
  searchNeedSignIn: string;
  searchTooMany: string;
  searchNotConfigured: string;
  searchFailed: string;
  dragMarkerHint: string;
  confirmLocation: string;
  locationConfirmed: string;
  changeLocation: string;
  confirmLocationFirst: string;
  poweredByGeoapify: string;
  poweredByOsm: string;
  saveFailed: string;
  networkInterrupted: string;
  saving: string;
  shareSpot: string;
  shareThisSpot: string;
  shareLinkCopied: string;
  shareOnWhatsApp: string;
  shareSpotLead: string;
  signInTitle: string;
  signInSubtitle: string;
  signInWithGoogle: string;
  signingInWithGoogle: string;
  googleSignInFailed: string;
  authCallbackFailed: string;
  supabaseNotConfigured: string;
  loading: string;
  loadingMap: string;
  viewSpot: string;
  showOnMap: string;
  backToMap: string;
  latitude: string;
  longitude: string;
  spotMapLabel: string;
  mapGestureHint: string;
  sunsetToday: string;
  navigateToSpot: string;
  themeToggle: string;
  welcomeTitle: string;
  welcomeLead: string;
  welcomeBody: string;
  welcomeInvite: string;
  welcomeViewMap: string;
  welcomeAddSpot: string;
  welcomeClose: string;
  drawerExpand: string;
  drawerCollapse: string;
  drawerHide: string;
  sortByDistance: string;
  locatingPosition: string;
  sortedByDistance: string;
  locationDenied: string;
  locationUnavailable: string;
  locationError: string;
  retryLocation: string;
  reportSpot: string;
  reportSignInLink: string;
  reportTitle: string;
  reportSubtitle: string;
  reportReason: string;
  reportReasonInappropriatePhoto: string;
  reportReasonWrongLocation: string;
  reportReasonSpam: string;
  reportReasonOther: string;
  reportDetailsOptional: string;
  reportDetailsPlaceholder: string;
  reportSubmit: string;
  reportSubmitting: string;
  reportCancel: string;
  reportClose: string;
  reportThanks: string;
  reportFailed: string;
  reportNeedSignIn: string;
  reportTooMany: string;
  mySpotsTitle: string;
  mySpotsSubtitle: string;
  mySpotsEmpty: string;
  mySpotsNav: string;
  editSpot: string;
  editSpotTitle: string;
  editSpotSubtitle: string;
  saveChanges: string;
  deleteSpot: string;
  deletingSpot: string;
  deleteSpotConfirm: string;
  deleteSpotFailed: string;
  somethingWentWrong: string;
  somethingWentWrongHint: string;
  tryAgain: string;
  notFoundTitle: string;
  notFoundHint: string;
  needSignIn: string;
  notAllowed: string;
  tooManyRequests: string;
  locationOutsideIsrael: string;
  homeSeoTitle: string;
  homeSeoLead: string;
  homeSpotIndex: string;
};

export const dictionary: Dict = {
  brand: "After the Sun",
  tagline: "מצאו את השקיעה שלכם על המפה.",
  spots: "נקודות",
  spotsEmpty: "עדיין אין נקודות. היו הראשונים לשתף שקיעה.",
  addSpot: "הוספת נקודה",
  campaignNav: "איך מוסיפים",
  regionsNav: "אזורים",
  navMenu: "תפריט",
  navMenuClose: "סגירת תפריט",
  signIn: "התחברות",
  signOut: "התנתקות",
  setupNeeded:
    "חברו את Supabase ב־.env (ראו .env.example), ואז הריצו npx prisma db push ו־npm run db:seed.",
  shareSpotTitle: "שיתוף נקודת שקיעה",
  shareSpotSubtitle: "שם ומיקום מספיקים. תמונה וכל השאר אפשר להשלים אחר כך.",
  shareSpotSignInNote:
    "אפשר לשלוח בלי חשבון. ההצעה תפורסם רק אחרי אישור.",
  pickOnMapHint: "או סמנו נקודה על המפה",
  useMyLocation: "השתמשו במיקום שלי",
  locatingMyPosition: "מאתרים את המיקום…",
  locationReady: "המיקום נקבע",
  suggestionThanksTitle: "ההצעה נשלחה",
  suggestionThanksBody: "תודה. הנקודה לא מופיעה במפה עד שנאשר אותה.",
  suggestionCreditNote: "התחברות עם Google מוסיפה את השם שלכם לנקודה.",
  contributorNameLabel: "השם שלכם (אופציונלי)",
  addedByPrefix: "נוספה על ידי",
  moreDetails: "פרטים נוספים (אפשר להשלים אחר כך)",
  suggestSubmit: "שליחת הצעה",
  submitNotice: "בשליחה אתם מאשרים שזו נקודת שקיעה, ושמותר לפרסם את מה ששיתפתם.",
  signedInCredit: "הנקודה תפורסם בשם",
  signedInCreditNoName: "התחברתם. אם לחשבון Google יש שם, הוא יופיע על הנקודה.",
  photoSignedOutNote:
    "אם התמונה לא נשמרת, הנקודה לא תישלח. אפשר להסיר אותה ולשלוח בלי תמונה, או להתחבר עם Google.",
  adminSuggestionsTitle: "הצעות ממתינות",
  adminSuggestionsDescription: "תור האישור של הצעות נקודות שקיעה. העמוד לא ציבורי.",
  adminSuggestionsSubtitle: "אישור מציג את הנקודה במפה. דחייה משאירה אותה מוסתרת.",
  adminSuggestionsEmpty: "אין הצעות שממתינות לאישור.",
  adminApprove: "אישור",
  adminReject: "דחייה",
  adminForbidden: "אין הרשאה לצפות בהצעות.",
  adminNoName: "בלי שם",
  adminAllSpots: "כל הנקודות",
  adminEditSpot: "עריכת מנהל",
  adminEditSpotTitle: "עריכת נקודה",
  adminEditSpotSubtitle:
    "אחרי שמירה, נקודה מפורסמת מתעדכנת במפה, בעמודי האזור ובמפת האתר.",
  adminSpotsTitle: "ניהול נקודות",
  adminSpotsDescription: "עריכת נקודות השקיעה. העמוד לא ציבורי.",
  adminSpotsSubtitle:
    "בחרו נקודה כדי לעדכן שם, מיקום, תיאור, אזור, חניה ונגישות, שם המוסיף, סטטוס או תמונות.",
  adminSpotsEmpty: "אין נקודות.",
  adminForbiddenEdit: "אין הרשאה לערוך נקודות.",
  adminNeedSignIn: "צריך להתחבר כדי לערוך.",
  adminSpotNotFound: "הנקודה לא נמצאה.",
  adminInvalidSpot: "הנתונים לא תקינים. בדקו את השדות ונסו שוב.",
  adminNameTooShort: "השם צריך לפחות 2 תווים.",
  adminNameTooLong: "השם ארוך מדי (עד 80 תווים).",
  adminDescriptionTooLong: "התיאור ארוך מדי (עד 1000 תווים).",
  adminRegionTooLong: "שם האזור ארוך מדי (עד 80 תווים).",
  adminContributorTooLong: "שם המוסיף ארוך מדי (עד 80 תווים).",
  adminNoteTooLong: "ההערה ארוכה מדי (עד 200 תווים).",
  adminStatusInvalid: "סטטוס לא תקין.",
  adminPhotoInvalid: "כתובת התמונה חייבת להיות קישור https.",
  adminAmenitiesInvalid: "פרטי החניה או הנגישות לא תקינים.",
  adminUnknownPhoto: "אחת התמונות לא שייכת לנקודה.",
  adminCoordinatesInvalid: "הקואורדינטות לא תקינות.",
  adminRequestBlocked: "הבקשה נחסמה.",
  adminStatusLabel: "סטטוס",
  adminStatusPending: "ממתין לאישור",
  adminStatusApproved: "מפורסם",
  adminStatusRejected: "נדחה",
  adminContributorEditLabel: "שם המוסיף",
  adminRemoveCover: "הסרת תמונת השער",
  adminGalleryLabel: "תמונות נוספות",
  adminRemoveGalleryPhoto: "הסרת תמונה",
  adminSavedHidden: "השינויים נשמרו. הנקודה לא מופיעה במפה בסטטוס הזה.",
  adminCoverUrlLabel: "כתובת תמונת שער (https, אופציונלי)",
  adminCoverMoved: "תמונת השער מסומנת להסרה. במקומה תוצג התמונה הראשונה שנשארת.",
  adminCoverRemoved: "תמונת השער מסומנת להסרה, ולא נשארת תמונה אחרת.",
  adminNewCoverLabel: "החלפת תמונת השער",
  adminSpotSourceLabel: "מקור",
  adminBackToSuggestions: "הצעות ממתינות",
  draftSignInHint: "בשליחה תתבקשו להתחבר עם Google. הטופס יישמר ותחזרו לכאן.",
  draftRestored: "הטופס שוחזר. אפשר לשלוח עכשיו.",
  draftPhotosMissing: "התמונות לא נשמרו. צרפו אותן שוב לפני השליחה.",
  draftSaveFailed:
    "לא הצלחנו לשמור את הטופס בדפדפן. נסו שוב, או התחברו ואז מלאו מחדש.",
  configureSupabase: "הגדירו את Supabase ב־.env לפני הוספת נקודות.",
  backHome: "חזרה הביתה",
  name: "שם",
  description: "תיאור",
  regionOptional: "אזור (אופציונלי)",
  parkingQuestion: "יש חניה?",
  parkingYes: "כן",
  parkingPaid: "בתשלום",
  parkingNo: "לא",
  parkingNoteLabel: "הערה על החניה (אופציונלי)",
  parkingNotePlaceholder: "למשל: חניון קטן ליד הכניסה",
  accessibilityQuestion: "נגיש לכיסא גלגלים?",
  accessibilityYes: "כן",
  accessibilityPartial: "חלקית",
  accessibilityNo: "לא",
  accessibilityNoteLabel: "הערה על הנגישות (אופציונלי)",
  accessibilityNotePlaceholder: "למשל: שביל סלול עד התצפית",
  photoOptional: "תמונת שקיעה (אופציונלי)",
  photoOptionalCreate: "תמונות שקיעה (עד 2, אופציונלי)",
  photoCreateHint: "אפשר לבחור שתי תמונות יחד, או להוסיף את השנייה אחר כך.",
  photoCreateLimit: "אפשר להוסיף עד שתי תמונות.",
  photoHint: PHOTO_HINT,
  photoRemove: "הסרה",
  photoTooLarge: "התמונה גדולה מדי — מקסימום 12MB לפני דחיסה.",
  photoCompressFailed: "דחיסת התמונה נכשלה. נסו תמונה אחרת או קטנה יותר.",
  photoCompressing: "דוחס תמונה…",
  photoLoading: "טוען תמונה…",
  photoLoadFailed: "התמונה לא נטענה. נסו שוב, או בחרו תמונה ששמורה בטלפון.",
  photoPickBusy: "התמונה עדיין נטענת. אפשר לבחור שוב כשתסתיים.",
  photoInvalidType: "סוג קובץ לא נתמך. בחרו JPEG, PNG או WebP.",
  photoHeicUnsupported:
    "תמונת HEIC מהאייפון לא נתמכת. שמרו אותה כ־JPEG או PNG ונסו שוב.",
  photoBlockedSubmit:
    "העלאת התמונה נכשלה, ולכן הנקודה לא נשלחה. נסו שוב, או הסירו את התמונה.",
  photoStorageMissing:
    "אי אפשר לשמור תמונה בלי התחברות כל עוד האחסון לא מוגדר בשרת. הנקודה לא נשלחה. התחברו עם Google, או הסירו את התמונה ושלחו שוב.",
  sendWithoutRestoredPhoto: "שליחה בלי התמונה",
  adminNav: "הצעות לאישור",
  photoUploadFailed: "העלאת התמונה נכשלה",
  photoUrlOptional: "או הדביקו כתובת תמונה (HTTPS)",
  photoLandscapeGuide:
    "מעלים רק תמונת נוף או מקום שקיעה — בלי פרצופים מזוהים ובלי אנשים במרכז התמונה.",
  photoCount: "{count} תמונות",
  photoOpenFull: "פתיחת התמונה בגודל מלא",
  photoClose: "סגירה",
  photoPrevious: "התמונה הקודמת",
  photoNext: "התמונה הבאה",
  photoDelete: "מחיקת התמונה",
  photoDeleting: "מוחק…",
  photoDeleteConfirm: "למחוק את התמונה? פעולה זו לא ניתנת לביטול.",
  photoDeleteFailed: "מחיקת התמונה נכשלה",
  photoAddTitle: "הוספת תמונה לנקודה",
  photoAddSubtitle:
    "צילמתם כאן שקיעה? הוסיפו תמונה כדי לעזור לאחרים לדעת איך המקום נראה.",
  photoAddSubmit: "הוספת תמונה",
  photoAddUploading: "מעלה…",
  photoAddThanks: "התמונה נוספה. תודה ששיתפתם!",
  photoAddFailed: "הוספת התמונה נכשלה",
  photoAddSignIn: "התחברו כדי להוסיף תמונה לנקודה הזו",
  photoAddPickFirst: "בחרו תמונה להעלאה.",
  photoAddDuplicate: "התמונה הזו כבר קיימת בנקודה.",
  photoAddSpotLimit: "הנקודה הגיעה למספר המרבי של תמונות.",
  photoAddUserLimit: "הגעתם למספר המרבי של תמונות שאפשר להוסיף לנקודה זו.",
  photoAddTooMany: "העליתם יותר מדי תמונות. נסו שוב מאוחר יותר.",
  uploadTermsNotice:
    "אתם אחראים לתוכן שאתם משתפים. מותר רק נקודות ותמונות נוף/מקום שקיעה שיש לכם רשות לפרסם. אפשר להסיר תוכן שלא עומד בכללים.",
  uploadTermsCheckbox:
    "אני מאשר/ת שזו תמונת נוף או מקום (בלי פרצופים מזוהים), שיש לי רשות לשתף, ושאפשר להסיר את התוכן אם יידרש.",
  uploadTermsRequired: "יש לאשר את כללי השיתוף לפני השמירה.",
  namePlaceholder: "תצפית נמל יפו",
  descriptionPlaceholder: "למה זו נקודת שקיעה מעולה?",
  regionPlaceholder: "תל אביב",
  tapMap: "חפשו כתובת או מקום, ואז כווננו את הסיכה על המפה",
  clickMapError: "בחרו מיקום על המפה כדי לקבוע את מיקום הנקודה.",
  searchPlaceLabel: "חיפוש מיקום",
  searchPlacePlaceholder: "חיפוש כתובת או מקום…",
  searching: "מחפש…",
  searchNoResults: "לא נמצאו תוצאות — אפשר לסמן ידנית על המפה.",
  searchError: "החיפוש אינו זמין כרגע — אפשר לסמן ידנית על המפה.",
  searchNeedSignIn: "כדי לחפש מקום צריך להתחבר. אפשר לסמן ידנית על המפה.",
  searchTooMany: "יותר מדי חיפושים. נסו שוב בעוד רגע, או סמנו ידנית על המפה.",
  searchNotConfigured: "החיפוש לא מוגדר כרגע. אפשר לסמן ידנית על המפה.",
  searchFailed: "החיפוש נכשל. אפשר לסמן ידנית על המפה.",
  dragMarkerHint: "גררו את הסיכה או לחצו על המפה לכוונון מדויק.",
  confirmLocation: "אישור המיקום",
  locationConfirmed: "המיקום אושר",
  changeLocation: "שינוי מיקום",
  confirmLocationFirst: "אשרו את המיקום לפני השמירה.",
  poweredByGeoapify: "חיפוש מבוסס Geoapify",
  poweredByOsm: "חיפוש מבוסס OpenStreetMap",
  saveFailed: "שמירת הנקודה נכשלה",
  networkInterrupted:
    "החיבור נקטע בזמן השליחה. בדקו את החיבור ונסו שוב.",
  saving: "שומר…",
  shareSpot: "שיתוף נקודה",
  shareThisSpot: "שיתוף הנקודה",
  shareLinkCopied: "הקישור הועתק",
  shareOnWhatsApp: "שיתוף בוואטסאפ",
  shareSpotLead: "נקודת שקיעה",
  signInTitle: "התחברות",
  signInSubtitle: "התחברו עם חשבון Google כדי לשתף נקודות ותמונות.",
  signInWithGoogle: "המשך עם Google",
  signingInWithGoogle: "מעביר ל-Google…",
  googleSignInFailed: "ההתחברות עם Google נכשלה",
  authCallbackFailed: "ההתחברות נכשלה. נסו שוב.",
  supabaseNotConfigured: "Supabase עדיין לא מוגדר. הוסיפו מפתחות ל־.env.",
  loading: "טוען…",
  loadingMap: "טוען מפה…",
  viewSpot: "צפייה בנקודה",
  showOnMap: "הצגה על המפה",
  backToMap: "חזרה למפה",
  latitude: "קו רוחב",
  longitude: "קו אורך",
  spotMapLabel: "מפת מיקום",
  mapGestureHint: "אצבע אחת גוללת את העמוד. שתי אצבעות מזיזות את המפה.",
  sunsetToday: "שקיעה היום",
  navigateToSpot: "ניווט לנקודה",
  themeToggle: "החלפת מצב תצוגה",
  welcomeTitle: "איפה רואים שקיעה היום?",
  welcomeLead: "מפה של המקומות הכי יפים לראות בהם שקיעה.",
  welcomeBody: "גלו מקומות שאחרים המליצו עליהם, או הוסיפו מקום משלכם.",
  welcomeInvite: "פתחו את המפה ומצאו את השקיעה הבאה שלכם.",
  welcomeViewMap: "למפה",
  welcomeAddSpot: "הוספת נקודה",
  welcomeClose: "סגירת מסך הפתיחה",
  drawerExpand: "הרחבת רשימת נקודות",
  drawerCollapse: "צמצום רשימת נקודות",
  drawerHide: "הסתרת רשימת נקודות",
  sortByDistance: "מיון לפי קרבה אליי",
  locatingPosition: "מאתר מיקום…",
  sortedByDistance: "ממוין לפי מרחק ממך",
  locationDenied: "אין גישה למיקום — הרשימה לפי תאריך הוספה.",
  locationUnavailable: "לא ניתן לקבוע מיקום במכשיר זה.",
  locationError: "איתור המיקום נכשל. נסו שוב.",
  retryLocation: "נסה שוב",
  reportSpot: "דיווח על נקודה זו",
  reportSignInLink: "התחברו כדי לדווח על נקודה זו",
  reportTitle: "דיווח על נקודה",
  reportSubtitle: "הדיווח יגיע לצוות לבדיקה. תודה ששומרים על הקהילה.",
  reportReason: "סיבה",
  reportReasonInappropriatePhoto: "תמונה לא מתאימה (אנשים / לא נוף)",
  reportReasonWrongLocation: "מיקום שגוי או מסוכן",
  reportReasonSpam: "ספאם או תוכן מטעה",
  reportReasonOther: "אחר",
  reportDetailsOptional: "פרטים נוספים (אופציונלי)",
  reportDetailsPlaceholder: "מה לא בסדר בנקודה?",
  reportSubmit: "שליחת דיווח",
  reportSubmitting: "שולח…",
  reportCancel: "ביטול",
  reportClose: "סגירה",
  reportThanks: "הדיווח התקבל. נבדוק בהקדם.",
  reportFailed: "שליחת הדיווח נכשלה",
  reportNeedSignIn: "יש להתחבר כדי לדווח.",
  reportTooMany: "נשלחו יותר מדי דיווחים. נסו שוב מאוחר יותר.",
  mySpotsTitle: "הנקודות שלי",
  mySpotsSubtitle: "צפייה, עריכה או מחיקה של נקודות ששיתפתם.",
  mySpotsEmpty: "עדיין לא שיתפתם נקודות. אפשר להתחיל עכשיו.",
  mySpotsNav: "הנקודות שלי",
  editSpot: "עריכה",
  editSpotTitle: "עריכת נקודה",
  editSpotSubtitle: "עדכנו את הפרטים או המיקום במפה.",
  saveChanges: "שמירת שינויים",
  deleteSpot: "מחיקה",
  deletingSpot: "מוחק…",
  deleteSpotConfirm: "למחוק את \"{name}\"? פעולה זו לא ניתנת לביטול.",
  deleteSpotFailed: "מחיקת הנקודה נכשלה",
  somethingWentWrong: "משהו השתבש",
  somethingWentWrongHint: "לא הצלחנו לטעון את העמוד. נסו שוב בעוד רגע.",
  tryAgain: "נסו שוב",
  notFoundTitle: "העמוד לא נמצא",
  notFoundHint: "ייתכן שהקישור שגוי או שהנקודה הוסרה.",
  needSignIn: "יש להתחבר כדי להמשיך.",
  notAllowed: "אין הרשאה לפעולה זו.",
  tooManyRequests: "יותר מדי בקשות. נסו שוב בעוד רגע.",
  locationOutsideIsrael: "המיקום חייב להיות בתוך ישראל.",
  homeSeoTitle: "נקודות שקיעה בישראל",
  homeSeoLead:
    "מפה קהילתית של מקומות לראות בהם שקיעה ברחבי הארץ — תצפיות, חופים ונקודות מומלצות.",
  homeSpotIndex: "כל נקודות השקיעה",
};

/** @deprecated Prefer `dictionary` — kept for call sites that still use Record access */
export const dictionaries: Record<Locale, Dict> = {
  he: dictionary,
};

export type MessageKey = keyof Dict;
