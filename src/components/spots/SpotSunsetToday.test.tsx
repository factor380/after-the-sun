import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import RedSunsetChance from "@/components/spots/RedSunsetChance";
import SpotSunsetToday from "@/components/spots/SpotSunsetToday";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { shouldShowSpotSunsetTodayLine } from "@/lib/red-sunset-chance";

function renderSpotHeader(showRedSunset: boolean, sunset: string) {
  return renderToStaticMarkup(
    createElement(
      LocaleProvider,
      null,
      shouldShowSpotSunsetTodayLine(sunset, showRedSunset)
        ? createElement(SpotSunsetToday, { sunset })
        : null,
      showRedSunset
        ? createElement(RedSunsetChance, { lat: 32.0525, lng: 34.7511 })
        : null,
    ),
  );
}

describe("spot sunset line vs red sunset widget", () => {
  it("omits שקיעה היום when the widget is shown", () => {
    const html = renderSpotHeader(true, "16:46");
    expect(html).not.toContain("שקיעה היום");
    expect(html).toContain("sky.travel-il.com/spot.html?at=32.0525,34.7511");
    expect(html).toContain("הסיכוי לשקיעה אדומה");
  });

  it("keeps שקיעה היום when the widget is hidden", () => {
    const html = renderSpotHeader(false, "16:46");
    expect(html).toContain("שקיעה היום");
    expect(html).toContain("16:46");
    expect(html).not.toContain("sky.travel-il.com/spot.html");
    expect(html).not.toContain("<iframe");
  });
});
