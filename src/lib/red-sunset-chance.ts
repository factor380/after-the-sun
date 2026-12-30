/** Embed origin for the red-sunset chance card. CSP `frame-src` uses this host. */
export const RED_SUNSET_CHANCE_ORIGIN = "https://sky.travel-il.com";

/** Shared embed page. Availability is checked once for every spot, not per coordinates. */
export const RED_SUNSET_CHANCE_PAGE_URL = `${RED_SUNSET_CHANCE_ORIGIN}/spot.html`;

export const RED_SUNSET_CHANCE_TITLE = "הסיכוי לשקיעה אדומה";

export const RED_SUNSET_CHANCE_HEIGHT_PX = 176;

/** Keep the availability probe from blocking a spot page render. */
export const RED_SUNSET_CHANCE_AVAILABILITY_TIMEOUT_MS = 2000;

/** Match the spot-page ISR window so every spot reuses one cached check. */
export const RED_SUNSET_CHANCE_AVAILABILITY_REVALIDATE_SECONDS = 600;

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
  return `${RED_SUNSET_CHANCE_PAGE_URL}?at=${roundCoord(lat)},${roundCoord(lng)}`;
}

/**
 * True when this spot can show the widget: valid coordinates and a reachable embed.
 * Callers should use this once per page so the sunset line and the iframe agree.
 */
export async function shouldShowRedSunsetChance(
  lat: number | null | undefined,
  lng: number | null | undefined,
): Promise<boolean> {
  if (!redSunsetChanceUrl(lat, lng)) return false;
  try {
    return await isRedSunsetChanceAvailable();
  } catch {
    return false;
  }
}

/** Keep our sunset line only when the widget is not on the page. */
export function shouldShowSpotSunsetTodayLine(
  sunset: string | null,
  showRedSunset: boolean,
): boolean {
  return sunset !== null && !showRedSunset;
}

/**
 * True only when the shared embed page answers 2xx.
 * Timeout, network error, or any other failure hides the widget and never throws.
 */
export async function isRedSunsetChanceAvailable(): Promise<boolean> {
  try {
    const response = await fetch(RED_SUNSET_CHANCE_PAGE_URL, {
      method: "GET",
      signal: AbortSignal.timeout(RED_SUNSET_CHANCE_AVAILABILITY_TIMEOUT_MS),
      next: { revalidate: RED_SUNSET_CHANCE_AVAILABILITY_REVALIDATE_SECONDS },
    });
    try {
      await response.body?.cancel();
    } catch {
      // Status is enough; a stuck body must not hide a reachable page.
    }
    return response.ok;
  } catch {
    return false;
  }
}
