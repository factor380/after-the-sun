import { GUSH_ETZION_SUNSET_GUIDE } from "@/lib/guides/gush-etzion-sunset";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = `${GUSH_ETZION_SUNSET_GUIDE.title} — ${GUSH_ETZION_SUNSET_GUIDE.regionName}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";
export const revalidate = 600;

export default function GushEtzionSunsetOpenGraphImage() {
  return renderOgCard({
    title: GUSH_ETZION_SUNSET_GUIDE.title,
    subtitle: GUSH_ETZION_SUNSET_GUIDE.regionName,
  });
}
