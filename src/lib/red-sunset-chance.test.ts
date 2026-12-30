import { afterEach, describe, expect, it, vi } from "vitest";
import {
  RED_SUNSET_CHANCE_AVAILABILITY_REVALIDATE_SECONDS,
  RED_SUNSET_CHANCE_AVAILABILITY_TIMEOUT_MS,
  RED_SUNSET_CHANCE_PAGE_URL,
  isRedSunsetChanceAvailable,
  redSunsetChanceUrl,
  shouldShowRedSunsetChance,
  shouldShowSpotSunsetTodayLine,
} from "./red-sunset-chance";

describe("redSunsetChanceUrl", () => {
  it("builds the embed URL from latitude and longitude", () => {
    expect(redSunsetChanceUrl(31.7683, 35.2137)).toBe(
      "https://sky.travel-il.com/spot.html?at=31.7683,35.2137",
    );
  });

  it("rounds coordinates to 4 decimal places", () => {
    expect(redSunsetChanceUrl(31.76834, 35.21366)).toBe(
      "https://sky.travel-il.com/spot.html?at=31.7683,35.2137",
    );
    expect(redSunsetChanceUrl(32.05, 34.75)).toBe(
      "https://sky.travel-il.com/spot.html?at=32.0500,34.7500",
    );
  });

  it("returns null when coordinates are missing or invalid", () => {
    expect(redSunsetChanceUrl(null, 35.2137)).toBeNull();
    expect(redSunsetChanceUrl(31.7683, null)).toBeNull();
    expect(redSunsetChanceUrl(undefined, undefined)).toBeNull();
    expect(redSunsetChanceUrl(Number.NaN, 35.2137)).toBeNull();
    expect(redSunsetChanceUrl(31.7683, Number.POSITIVE_INFINITY)).toBeNull();
    expect(redSunsetChanceUrl(91, 35)).toBeNull();
    expect(redSunsetChanceUrl(31, 181)).toBeNull();
  });
});

describe("isRedSunsetChanceAvailable", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("returns true when the shared embed page answers 200", async () => {
    const fetchMock = vi.fn(async () => new Response("ok", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(isRedSunsetChanceAvailable()).resolves.toBe(true);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledWith(
      RED_SUNSET_CHANCE_PAGE_URL,
      expect.objectContaining({
        method: "GET",
        next: { revalidate: RED_SUNSET_CHANCE_AVAILABILITY_REVALIDATE_SECONDS },
      }),
    );
    const [, init] = fetchMock.mock.calls[0] as unknown as [
      unknown,
      RequestInit,
    ];
    expect(init.signal).toBeInstanceOf(AbortSignal);
    expect(RED_SUNSET_CHANCE_AVAILABILITY_TIMEOUT_MS).toBe(2000);
    expect(RED_SUNSET_CHANCE_PAGE_URL).toBe("https://sky.travel-il.com/spot.html");
  });

  it("returns false when the embed page answers 500 or 404", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("error", { status: 500 })),
    );
    await expect(isRedSunsetChanceAvailable()).resolves.toBe(false);

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("missing", { status: 404 })),
    );
    await expect(isRedSunsetChanceAvailable()).resolves.toBe(false);
  });

  it("returns false when fetch throws or times out", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new TypeError("fetch failed");
      }),
    );
    await expect(isRedSunsetChanceAvailable()).resolves.toBe(false);

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new DOMException("The operation was aborted", "TimeoutError");
      }),
    );
    await expect(isRedSunsetChanceAvailable()).resolves.toBe(false);
  });
});

describe("shouldShowRedSunsetChance", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("is true only when coordinates are valid and the embed page is available", async () => {
    const fetchMock = vi.fn(async () => new Response("ok", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(shouldShowRedSunsetChance(31.7683, 35.2137)).resolves.toBe(
      true,
    );
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("is false without fetching when coordinates are missing or invalid", async () => {
    const fetchMock = vi.fn(async () => new Response("ok", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(shouldShowRedSunsetChance(null, 35.2137)).resolves.toBe(false);
    await expect(shouldShowRedSunsetChance(91, 35)).resolves.toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("is false when the embed page is unavailable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("missing", { status: 404 })),
    );
    await expect(shouldShowRedSunsetChance(31.7683, 35.2137)).resolves.toBe(
      false,
    );
  });
});

describe("shouldShowSpotSunsetTodayLine", () => {
  it("hides our sunset line when the widget is shown", () => {
    expect(shouldShowSpotSunsetTodayLine("16:46", true)).toBe(false);
  });

  it("keeps our sunset line when the widget is hidden", () => {
    expect(shouldShowSpotSunsetTodayLine("16:46", false)).toBe(true);
  });

  it("shows nothing when there is no sunset time", () => {
    expect(shouldShowSpotSunsetTodayLine(null, false)).toBe(false);
    expect(shouldShowSpotSunsetTodayLine(null, true)).toBe(false);
  });
});
