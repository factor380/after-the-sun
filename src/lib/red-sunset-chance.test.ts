import { describe, expect, it } from "vitest";
import { redSunsetChanceUrl } from "./red-sunset-chance";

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
