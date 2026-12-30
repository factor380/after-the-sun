/** Embed origin for the red-sunset chance card. CSP `frame-src` uses this host. */
export const RED_SUNSET_CHANCE_ORIGIN = "https://sky.travel-il.com";

export const RED_SUNSET_CHANCE_TITLE = "הסיכוי לשקיעה אדומה";

export const RED_SUNSET_CHANCE_HEIGHT_PX = 176;

/**
 * Scripts, same-origin fetches, and the card's `target="_blank"` link.
 * Cross-origin, so `allow-scripts` + `allow-same-origin` cannot reach the parent.
 */
export const RED_SUNSET_CHANCE_SANDBOX =
  "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox";

function isValidCoordinate(lat: number, lng: number): boolean {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

function roundCoord(value: number): string {
  return value.toFixed(4);
}

/**
 * Iframe URL for a spot, or null when coordinates are missing or out of range.
 * `at` is `lat,lon` rounded to 4 decimal places.
 */
export function redSunsetChanceUrl(
  lat: number | null | undefined,
  lng: number | null | undefined,
): string | null {
  if (typeof lat !== "number" || typeof lng !== "number") return null;
  if (!isValidCoordinate(lat, lng)) return null;
  return `${RED_SUNSET_CHANCE_ORIGIN}/spot.html?at=${roundCoord(lat)},${roundCoord(lng)}`;
}
