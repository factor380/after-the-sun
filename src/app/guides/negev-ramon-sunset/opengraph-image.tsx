import { NEGEV_RAMON_SUNSET_GUIDE } from "@/lib/guides/negev-ramon-sunset";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = `${NEGEV_RAMON_SUNSET_GUIDE.title} — ${NEGEV_RAMON_SUNSET_GUIDE.regionName}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";
export const revalidate = 600;

export default function NegevRamonSunsetOpenGraphImage() {
  return renderOgCard({
    title: NEGEV_RAMON_SUNSET_GUIDE.title,
    subtitle: NEGEV_RAMON_SUNSET_GUIDE.regionName,
  });
}
