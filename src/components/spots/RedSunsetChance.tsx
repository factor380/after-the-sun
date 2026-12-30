import {
  RED_SUNSET_CHANCE_HEIGHT_PX,
  RED_SUNSET_CHANCE_SANDBOX,
  RED_SUNSET_CHANCE_TITLE,
  isRedSunsetChanceAvailable,
  redSunsetChanceUrl,
} from "@/lib/red-sunset-chance";

type RedSunsetChanceProps = {
  lat: number | null | undefined;
  lng: number | null | undefined;
};

/**
 * Today's red-sunset chance for this spot.
 * Hidden when coordinates are missing or the embed page is unreachable.
 */
export default async function RedSunsetChance({
  lat,
  lng,
}: RedSunsetChanceProps) {
  const src = redSunsetChanceUrl(lat, lng);
  if (!src) return null;

  try {
    if (!(await isRedSunsetChanceAvailable())) return null;
  } catch {
    return null;
  }

  return (
    <div
      className="mt-6 w-full overflow-hidden rounded-2xl"
      style={{ height: RED_SUNSET_CHANCE_HEIGHT_PX }}
    >
      <iframe
        src={src}
        title={RED_SUNSET_CHANCE_TITLE}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        sandbox={RED_SUNSET_CHANCE_SANDBOX}
        className="block w-full border-0"
        style={{
          width: "100%",
          height: RED_SUNSET_CHANCE_HEIGHT_PX,
          border: 0,
          borderRadius: 16,
        }}
      />
    </div>
  );
}
