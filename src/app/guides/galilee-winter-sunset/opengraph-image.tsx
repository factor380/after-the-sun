import { GALILEE_WINTER_SUNSET_GUIDE } from "@/lib/guides/galilee-winter-sunset";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = `${GALILEE_WINTER_SUNSET_GUIDE.title} — ${GALILEE_WINTER_SUNSET_GUIDE.regionName}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";
export const revalidate = 600;

export default function GalileeWinterSunsetOpenGraphImage() {
  return renderOgCard({
    title: GALILEE_WINTER_SUNSET_GUIDE.title,
    subtitle: GALILEE_WINTER_SUNSET_GUIDE.regionName,
  });
}
