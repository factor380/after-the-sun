import { SAMARIA_SUNSET_GUIDE } from "@/lib/guides/samaria-sunset";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = `${SAMARIA_SUNSET_GUIDE.title} — ${SAMARIA_SUNSET_GUIDE.regionName}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";
export const revalidate = 600;

export default function SamariaSunsetOpenGraphImage() {
  return renderOgCard({
    title: SAMARIA_SUNSET_GUIDE.title,
    subtitle: SAMARIA_SUNSET_GUIDE.regionName,
  });
}
