import { DEAD_SEA_REGIONS, DEAD_SEA_SUNSET_GUIDE } from "@/lib/guides/dead-sea-sunset";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

const SUBTITLE = DEAD_SEA_REGIONS.map((region) => region.label).join(", ");

export const alt = `${DEAD_SEA_SUNSET_GUIDE.title} — ${SUBTITLE}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";
export const revalidate = 600;

export default function DeadSeaSunsetOpenGraphImage() {
  return renderOgCard({
    title: DEAD_SEA_SUNSET_GUIDE.title,
    subtitle: SUBTITLE,
    subtitleFontSize: 32,
  });
}
