import Link from "next/link";
import { SpotAmenityIcons } from "@/components/spots/SpotAmenities";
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
import { dictionary } from "@/lib/i18n/dictionaries";
import { REGIONS_INDEX, SUNSET_REGIONS, regionPath } from "@/lib/regions";
import { spotPublicPath } from "@/lib/spot-slug";
import type { SpotSummary } from "@/types/spot";

/** Crawlable heading and links - the map list is virtualized in the client. */
export function HomeSpotIndex({ spots }: { spots: SpotSummary[] }) {
  return (
    <section className="sr-only">
      <h1>{dictionary.homeSeoTitle}</h1>
      <p>{dictionary.homeSeoLead}</p>
      <nav aria-label="נקודות שקיעה לפי אזור">
        <ul>
          <li>
            <Link href={REGIONS_INDEX.path}>{REGIONS_INDEX.title}</Link>
          </li>
          {SUNSET_REGIONS.map((region) => (
            <li key={region.slug}>
              <Link href={regionPath(region.slug)}>{region.title}</Link>
            </li>
          ))}
          <li>
            <Link href={JERUSALEM_SUNSET_GUIDE.path}>מדריך שקיעה בירושלים</Link>
          </li>
          <li>
            <Link href={NORTH_GOLAN_SUNSET_GUIDE.path}>מדריך שקיעה בצפון ובגולן</Link>
          </li>
          <li>
            <Link href={WINTER_COAST_SUNSET_GUIDE.path}>מדריך שקיעות חורף על הים</Link>
          </li>
          <li>
            <Link href={SHFELA_SOUTH_SUNSET_GUIDE.path}>מדריך שקיעה בדרום ובשפלה</Link>
          </li>
          <li>
            <Link href={NEGEV_RAMON_SUNSET_GUIDE.path}>מדריך שקיעה בנגב ובמצפה רמון</Link>
          </li>
          <li>
            <Link href={TEL_AVIV_SUNSET_GUIDE.path}>מדריך שקיעה בתל אביב</Link>
          </li>
          <li>
            <Link href={GUSH_ETZION_SUNSET_GUIDE.path}>מדריך שקיעה בגוש עציון</Link>
          </li>
          <li>
            <Link href={SAMARIA_SUNSET_GUIDE.path}>מדריך שקיעה בשומרון</Link>
          </li>
          <li>
            <Link href={GALILEE_WINTER_SUNSET_GUIDE.path}>מדריך שקיעות חורף בגליל</Link>
          </li>
          <li>
            <Link href={DEAD_SEA_SUNSET_GUIDE.path}>מדריך שקיעה בים המלח</Link>
          </li>
        </ul>
      </nav>
      {spots.length > 0 ? (
        <nav aria-label={dictionary.homeSpotIndex}>
          <ul>
            {spots.map((spot) => (
              <li key={spot.id}>
                <Link href={spotPublicPath(spot.slug)}>
                  {spot.region ? `${spot.name} - ${spot.region}` : spot.name}
                  <SpotAmenityIcons
                    parking={spot.parking}
                    accessibility={spot.accessibility}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </section>
  );
}
