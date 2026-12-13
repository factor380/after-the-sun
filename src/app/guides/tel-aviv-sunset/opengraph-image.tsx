import { TEL_AVIV_SUNSET_GUIDE } from "@/lib/guides/tel-aviv-sunset";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = `${TEL_AVIV_SUNSET_GUIDE.title} — ${TEL_AVIV_SUNSET_GUIDE.regionName}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";
export const revalidate = 600;

export default function TelAvivSunsetOpenGraphImage() {
  return renderOgCard({
    title: TEL_AVIV_SUNSET_GUIDE.title,
    subtitle: TEL_AVIV_SUNSET_GUIDE.regionName,
  });
}
