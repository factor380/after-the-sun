import { DEAD_SEA_SUNSET_GUIDE } from "@/lib/guides/dead-sea-sunset";
import { GALILEE_WINTER_SUNSET_GUIDE } from "@/lib/guides/galilee-winter-sunset";
import { GUSH_ETZION_SUNSET_GUIDE } from "@/lib/guides/gush-etzion-sunset";
import { JERUSALEM_SUNSET_GUIDE } from "@/lib/guides/jerusalem-sunset";
import { NEGEV_RAMON_SUNSET_GUIDE } from "@/lib/guides/negev-ramon-sunset";
import { NORTH_GOLAN_SUNSET_GUIDE } from "@/lib/guides/north-golan-sunset";
import { SAMARIA_SUNSET_GUIDE } from "@/lib/guides/samaria-sunset";
import { SHFELA_SOUTH_SUNSET_GUIDE } from "@/lib/guides/shfela-south-sunset";
import { TEL_AVIV_SUNSET_GUIDE } from "@/lib/guides/tel-aviv-sunset";
import { WINTER_COAST_SUNSET_GUIDE } from "@/lib/guides/winter-coast-sunset";

/** Short labels shown in the home drawer. The guide pages keep their own titles. */
export const DRAWER_GUIDES = [
  { href: JERUSALEM_SUNSET_GUIDE.path, label: "מדריך שקיעה בירושלים" },
  { href: NORTH_GOLAN_SUNSET_GUIDE.path, label: "מדריך שקיעה בצפון ובגולן" },
  { href: WINTER_COAST_SUNSET_GUIDE.path, label: "מדריך שקיעות חורף על הים" },
  { href: SHFELA_SOUTH_SUNSET_GUIDE.path, label: "מדריך שקיעה בדרום ובשפלה" },
  { href: NEGEV_RAMON_SUNSET_GUIDE.path, label: "מדריך שקיעה בנגב ובמצפה רמון" },
  { href: TEL_AVIV_SUNSET_GUIDE.path, label: "מדריך שקיעה בתל אביב" },
  { href: GUSH_ETZION_SUNSET_GUIDE.path, label: "מדריך שקיעה בגוש עציון" },
  { href: SAMARIA_SUNSET_GUIDE.path, label: "מדריך שקיעה בשומרון" },
  { href: GALILEE_WINTER_SUNSET_GUIDE.path, label: "מדריך שקיעות חורף בגליל" },
  { href: DEAD_SEA_SUNSET_GUIDE.path, label: "מדריך שקיעה בים המלח" },
] as const;
