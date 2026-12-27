import { describe, expect, it } from "vitest";
import { DRAWER_GUIDES } from "@/components/home/drawer-guides";
import { guidesForSpot } from "@/lib/guides/spot-guides";

const TEL_AVIV = "/guides/tel-aviv-sunset";
const JERUSALEM = "/guides/jerusalem-sunset";
const GUSH = "/guides/gush-etzion-sunset";
const DEAD_SEA = "/guides/dead-sea-sunset";
const SAMARIA = "/guides/samaria-sunset";
const NORTH = "/guides/north-golan-sunset";
const GALILEE = "/guides/galilee-winter-sunset";
const NEGEV = "/guides/negev-ramon-sunset";
const SHFELA = "/guides/shfela-south-sunset";
const WINTER = "/guides/winter-coast-sunset";

function hrefs(
  slug: string,
  extra?: { region?: string | null; lat?: number | null; lng?: number | null },
): string[] {
  return guidesForSpot({ slug, ...extra }).map((guide) => guide.href);
}

describe("guidesForSpot", () => {
  it("maps representative live spots to the acceptance guides", () => {
    expect(hrefs("hof-gordon")).toEqual([TEL_AVIV, WINTER]);
    expect(hrefs("gan-sidna-ali")).toEqual([TEL_AVIV]);
    expect(hrefs("tayelet-eilat")).toEqual([WINTER]);
    expect(hrefs("sde-boker")).toEqual([NEGEV, SHFELA]);
    expect(hrefs("tatzpit-mitzpe-ramon")).toEqual([NEGEV]);
    expect(hrefs("hof-achziv")).toEqual([NORTH, WINTER]);
    expect(hrefs("mitzpor-gai")).toEqual([NORTH, GALILEE]);
    expect(hrefs("kibotz-ailon")).toEqual([GALILEE]);
    expect(hrefs("akko")).toEqual([GALILEE]);
    expect(hrefs("mitzpe-haruvim")).toEqual([GALILEE]);
    expect(hrefs("ha-hermon", { region: "חרמון" })).toEqual([NORTH]);
    expect(hrefs("har-gilo")).toEqual([GUSH]);
    expect(hrefs("pani-kadam")).toEqual([GUSH, DEAD_SEA]);
    expect(hrefs("mitzpe-hapas")).toEqual([DEAD_SEA]);
    expect(hrefs("mirpeset-im-hamalach-be-mitzpe-iricho")).toEqual([DEAD_SEA]);
    expect(hrefs("gan-ha-tzuk-kfar-adomim")).toEqual([DEAD_SEA]);
    expect(hrefs("breichat-ha-tzavim")).toEqual([SAMARIA]);
    expect(hrefs("agamon-hefer", { region: "עמק חפר" })).toEqual([WINTER]);
    expect(hrefs("tayelet-ashkelon")).toEqual([SHFELA, WINTER]);
    expect(hrefs("hof-ha-tzafon-eilat", { region: "אילת" })).toEqual([SHFELA, NEGEV]);
    expect(hrefs("gan-ha-kipod")).toEqual([JERUSALEM]);
  });

  it("places a null-region spot by coordinates when no guide covers it", () => {
    expect(
      hrefs("coord-south-spot", { region: null, lat: 31.7, lng: 34.75 }),
    ).toEqual([SHFELA, NEGEV]);
    expect(
      hrefs("coord-tel-aviv-spot", { region: null, lat: 32.08, lng: 34.78 }),
    ).toEqual([TEL_AVIV, WINTER]);
  });

  it("returns no guides when the spot has no region and no matching box", () => {
    expect(hrefs("spot-with-no-region", { region: null })).toEqual([]);
    expect(
      hrefs("spot-outside-israel", { region: null, lat: 40.7, lng: -74.0 }),
    ).toEqual([]);
  });

  it("never returns more than two guides, duplicates, or unknown labels", () => {
    const samples = [
      { slug: "hof-gordon" },
      { slug: "marina-herzliya" },
      { slug: "gan-sidna-ali" },
      { slug: "tayelet-eilat" },
      { slug: "sde-boker" },
      { slug: "tatzpit-mitzpe-ramon" },
      { slug: "hof-achziv" },
      { slug: "mitzpor-gai" },
      { slug: "kibotz-ailon" },
      { slug: "ha-hermon", region: "חרמון" },
      { slug: "har-gilo" },
      { slug: "pani-kadam" },
      { slug: "mitzpe-hapas" },
      { slug: "mirpeset-im-hamalach-be-mitzpe-iricho" },
      { slug: "gan-ha-tzuk-kfar-adomim" },
      { slug: "breichat-ha-tzavim" },
      { slug: "agamon-hefer", region: "עמק חפר" },
      { slug: "namal-yafo" },
      { slug: "tayelet-ashkelon" },
      { slug: "coord-south-spot", region: null, lat: 31.7, lng: 34.75 },
      { slug: "spot-with-no-region", region: null },
    ];
    const labels = new Set<string>(DRAWER_GUIDES.map((guide) => guide.label));

    for (const sample of samples) {
      const guides = guidesForSpot(sample);
      expect(guides.length, sample.slug).toBeLessThanOrEqual(2);
      expect(new Set(guides.map((guide) => guide.href)).size, sample.slug).toBe(
        guides.length,
      );
      for (const guide of guides) {
        expect(guide.href.startsWith("/guides/"), sample.slug).toBe(true);
        expect(labels.has(guide.label), guide.href).toBe(true);
      }
    }
  });
});
