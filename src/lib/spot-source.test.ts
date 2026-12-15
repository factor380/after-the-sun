import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildLlmsTxt } from "@/lib/llms-txt";
import { spotJsonLd } from "@/lib/seo";
import { toPublicSpot } from "@/lib/public-spot";
import {
  SPOT_SOURCE_MAX_AGE_MS,
  SPOT_SOURCE_STORAGE_KEY,
  captureFirstTouchSource,
  externalReferrerHost,
  formatAdminSpotSource,
  nextStoredSource,
  readSpotSource,
  readSpotSourceForSubmit,
  sanitizeSourceToken,
  type StoredSpotSource,
} from "@/lib/spot-source";

const NOW = Date.parse("2026-12-13T12:00:00.000Z");
const DAY = 24 * 60 * 60 * 1000;

const UTM_TOUCH = {
  search:
    "?utm_source=Facebook&utm_medium=group&utm_campaign=hiking-israel-20261209&utm_content=secret&fbclid=click-id",
  referrer: "https://facebook.com/groups/hiking/posts/1?utm_source=facebook",
  currentHost: "after-the-sun.com",
  now: NOW,
};

function stored(overrides: Partial<StoredSpotSource> = {}): StoredSpotSource {
  return {
    utm_source: "facebook",
    utm_medium: "group",
    utm_campaign: "hiking-israel-20261209",
    referrer_host: "facebook.com",
    ts: NOW - DAY,
    ...overrides,
  };
}

describe("sanitizeSourceToken", () => {
  it("lowercases, trims, and cuts a token to 100 characters", () => {
    expect(sanitizeSourceToken("  Facebook  ")).toBe("facebook");
    expect(sanitizeSourceToken(` ${"A".repeat(150)} `)).toBe("a".repeat(100));
    expect(sanitizeSourceToken("hiking-israel-20261209")).toBe("hiking-israel-20261209");
    expect(sanitizeSourceToken("Group.Post_1")).toBe("group.post_1");
  });

  it("rejects anything that is not a short token", () => {
    expect(sanitizeSourceToken("group post")).toBeNull();
    expect(sanitizeSourceToken("https://google.com/search?q=secret")).toBeNull();
    expect(sanitizeSourceToken("user@gmail.com")).toBeNull();
    expect(sanitizeSourceToken("פייסבוק")).toBeNull();
    expect(sanitizeSourceToken("facebook\u0000")).toBeNull();
    expect(sanitizeSourceToken("")).toBeNull();
    expect(sanitizeSourceToken(12)).toBeNull();
  });
});

describe("first-touch storage", () => {
  it("stores the UTM tokens and the external host, not the URL", () => {
    const next = nextStoredSource(null, UTM_TOUCH);

    expect(next).toEqual({
      utm_source: "facebook",
      utm_medium: "group",
      utm_campaign: "hiking-israel-20261209",
      referrer_host: "facebook.com",
      ts: NOW,
    });
    const raw = JSON.stringify(next);
    expect(raw).not.toContain("secret");
    expect(raw).not.toContain("fbclid");
    expect(raw).not.toContain("http");
    expect(raw).not.toContain("groups");
    expect(raw).not.toContain("utm_content");
  });

  it("does not overwrite a source younger than 30 days", () => {
    const young = JSON.stringify(stored({ ts: NOW - SPOT_SOURCE_MAX_AGE_MS + 1 }));
    expect(
      nextStoredSource(young, {
        ...UTM_TOUCH,
        search: "?utm_source=newsletter&utm_medium=email&utm_campaign=later",
      }),
    ).toBeNull();
  });

  it("replaces a source that is 30 days old", () => {
    const expired = JSON.stringify(stored({ ts: NOW - SPOT_SOURCE_MAX_AGE_MS }));
    expect(
      nextStoredSource(expired, {
        search: "?utm_source=newsletter&utm_medium=email&utm_campaign=later-post",
        referrer: "",
        currentHost: "after-the-sun.com",
        now: NOW,
      }),
    ).toEqual({
      utm_source: "newsletter",
      utm_medium: "email",
      utm_campaign: "later-post",
      referrer_host: null,
      ts: NOW,
    });
  });

  it("keeps the saved source across a later page with no UTM", () => {
    const memory = new Map<string, string>();
    const storage = {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => {
        memory.set(key, value);
      },
    };

    captureFirstTouchSource({ storage, ...UTM_TOUCH });
    const saved = storage.getItem(SPOT_SOURCE_STORAGE_KEY);
    captureFirstTouchSource({
      storage,
      search: "",
      referrer: "https://accounts.google.com/o/oauth2/v2/auth?client_id=secret",
      currentHost: "after-the-sun.com",
      now: NOW + 60_000,
    });
    captureFirstTouchSource({
      storage,
      search: "",
      referrer: "",
      currentHost: "after-the-sun.com",
      now: NOW + 120_000,
    });

    expect(storage.getItem(SPOT_SOURCE_STORAGE_KEY)).toBe(saved);
    expect(readSpotSourceForSubmit(storage)).toEqual({
      utm_source: "facebook",
      utm_medium: "group",
      utm_campaign: "hiking-israel-20261209",
      referrer_host: "facebook.com",
    });
    expect(saved).not.toContain("accounts.google.com");
    expect(saved).not.toContain("client_id");
  });
});

describe("referrer fallback", () => {
  it("stores only the other site's host when there is no UTM", () => {
    const next = nextStoredSource(null, {
      search: "",
      referrer: "https://google.com/search?q=secret-email@example.com",
      currentHost: "after-the-sun.com",
      now: NOW,
    });

    expect(next).toEqual({
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      referrer_host: "google.com",
      ts: NOW,
    });
    expect(JSON.stringify(next)).not.toContain("secret");
    expect(JSON.stringify(next)).not.toContain("search");
    expect(externalReferrerHost("https://after-the-sun.com/spots/new", "after-the-sun.com")).toBe(
      null,
    );
  });

  it("ignores a same-host referrer and a utm param with nothing safe to store", () => {
    expect(
      nextStoredSource(null, {
        search: "",
        referrer: "https://after-the-sun.com/about?ref=1",
        currentHost: "after-the-sun.com",
        now: NOW,
      }),
    ).toBeNull();
    expect(
      nextStoredSource(null, {
        search: "?utm_content=secret",
        referrer: "",
        currentHost: "after-the-sun.com",
        now: NOW,
      }),
    ).toBeNull();
  });
});

describe("auth redirect referrers", () => {
  const PROJECT_AUTH = "https://project-ref.supabase.co";

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  function landing(referrer: string) {
    return {
      search: "",
      referrer,
      currentHost: "after-the-sun.com",
      now: NOW,
    };
  }

  it("does not record Google sign-in hosts or the project Supabase auth host", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", PROJECT_AUTH);
    const ignored = [
      "https://accounts.google.com/o/oauth2/v2/auth?client_id=secret",
      "https://accounts.google.co.il/accounts/SetSID?sidt=secret",
      "https://accounts.google.de/o/oauth2/v2/auth",
      "https://accounts.google.co.uk/o/oauth2/v2/auth",
      "https://accounts.google.com.au/o/oauth2/v2/auth",
      "https://accounts.youtube.com/accounts/SetSID?sidt=secret",
      "https://project-ref.supabase.co/auth/v1/callback?code=secret",
    ];

    for (const referrer of ignored) {
      expect(externalReferrerHost(referrer, "after-the-sun.com")).toBeNull();
      expect(nextStoredSource(null, landing(referrer))).toBeNull();
    }

    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "http://127.0.0.1:54321");
    expect(
      externalReferrerHost("http://127.0.0.1:54321/auth/v1/callback?code=secret", "localhost"),
    ).toBeNull();

    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", PROJECT_AUTH);
    const memory = new Map<string, string>();
    const storage = {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => {
        memory.set(key, value);
      },
    };
    captureFirstTouchSource({ storage, ...landing("https://accounts.google.com/") });
    captureFirstTouchSource({
      storage,
      ...landing("https://project-ref.supabase.co/auth/v1/callback?code=secret"),
    });
    expect(storage.getItem(SPOT_SOURCE_STORAGE_KEY)).toBeNull();
    expect(JSON.stringify([...memory.values()])).not.toContain("secret");
    expect(JSON.stringify([...memory.values()])).not.toContain("client_id");
  });

  it("keeps a Google search referrer, including www.google.com", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", PROJECT_AUTH);
    const kept = [
      ["https://www.google.com/search?q=%D7%A9%D7%A7%D7%99%D7%A2%D7%94", "www.google.com"],
      ["https://www.google.co.il/search?q=sunset", "www.google.co.il"],
      ["https://google.com/search?q=sunset", "google.com"],
      ["https://mail.google.com/mail/u/0/", "mail.google.com"],
      ["https://other.supabase.co/auth/v1/callback", "other.supabase.co"],
    ] as const;

    for (const [referrer, host] of kept) {
      expect(externalReferrerHost(referrer, "after-the-sun.com")).toBe(host);
      expect(nextStoredSource(null, landing(referrer))).toEqual({
        utm_source: null,
        utm_medium: null,
        utm_campaign: null,
        referrer_host: host,
        ts: NOW,
      });
    }
  });

  it("keeps UTM tags from a landing whose referrer is the sign-in return", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", PROJECT_AUTH);
    expect(
      nextStoredSource(null, {
        search: "?utm_source=newsletter&utm_medium=email&utm_campaign=dec",
        referrer: "https://accounts.google.com/",
        currentHost: "after-the-sun.com",
        now: NOW,
      }),
    ).toEqual({
      utm_source: "newsletter",
      utm_medium: "email",
      utm_campaign: "dec",
      referrer_host: null,
      ts: NOW,
    });
  });

  it("does not accept an auth host on create, and still accepts www.google.com", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", PROJECT_AUTH);
    expect(readSpotSource({ referrer_host: "accounts.google.com" })).toBeUndefined();
    expect(readSpotSource({ referrer_host: "accounts.youtube.com" })).toBeUndefined();
    expect(readSpotSource({ referrer_host: "project-ref.supabase.co" })).toBeUndefined();
    expect(
      readSpotSource({
        utm_source: "newsletter",
        utm_medium: "email",
        utm_campaign: "dec",
        referrer_host: "accounts.google.com",
      }),
    ).toEqual({
      utm_source: "newsletter",
      utm_medium: "email",
      utm_campaign: "dec",
      referrer_host: null,
    });
    expect(readSpotSource({ referrer_host: "www.google.com" })).toEqual({
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      referrer_host: "www.google.com",
    });
  });
});

describe("readSpotSource", () => {
  it("drops an invalid source object", () => {
    expect(readSpotSource("facebook")).toBeUndefined();
    expect(
      readSpotSource({
        utm_source: "facebook",
        utm_medium: "group post",
        referrer_host: "https://google.com/search?q=secret",
      }),
    ).toBeUndefined();
    expect(readSpotSource({ referrer_host: "user@gmail.com" })).toBeUndefined();
    expect(readSpotSource({})).toBeUndefined();
  });

  it("keeps a clean source and ignores extra keys", () => {
    expect(
      readSpotSource({
        utm_source: " Facebook ",
        utm_medium: "group",
        utm_campaign: "a".repeat(150),
        referrer_host: null,
        email: "person@example.com",
        url: "https://after-the-sun.com/?utm_source=facebook",
      }),
    ).toEqual({
      utm_source: "facebook",
      utm_medium: "group",
      utm_campaign: "a".repeat(100),
      referrer_host: null,
    });
  });
});

describe("formatAdminSpotSource", () => {
  it("shows the UTM line, or the host when that is all there is", () => {
    expect(
      formatAdminSpotSource({
        sourceUtmSource: "facebook",
        sourceUtmMedium: "group",
        sourceUtmCampaign: "hiking-israel-20261209",
        sourceReferrerHost: "facebook.com",
      }),
    ).toBe("facebook / group / hiking-israel-20261209");
    expect(
      formatAdminSpotSource({
        sourceUtmSource: null,
        sourceUtmMedium: null,
        sourceUtmCampaign: null,
        sourceReferrerHost: "google.com",
      }),
    ).toBe("google.com");
    expect(formatAdminSpotSource({})).toBeNull();
  });
});

describe("public surfaces omit the source", () => {
  const campaign = "hiking-israel-20261209";
  const spot = {
    id: "spot-1",
    slug: "hof",
    name: "חוף",
    description: "שקיעה על המים בערב שקט.",
    lat: 31.67,
    lng: 34.55,
    region: "אשקלון",
    photoUrl: null as string | null,
    createdById: "user-1",
    createdAt: new Date("2026-12-13T00:00:00.000Z"),
    sourceUtmSource: "facebook",
    sourceUtmMedium: "group",
    sourceUtmCampaign: campaign,
    sourceReferrerHost: "google.com",
  };

  it("leaves source fields out of the public spot, JSON-LD, and llms.txt", () => {
    const summary = JSON.stringify(toPublicSpot(spot));
    const jsonLd = JSON.stringify(spotJsonLd(spot));
    const llmsSpot = {
      id: spot.id,
      slug: spot.slug,
      name: spot.name,
      description: spot.description,
      region: spot.region,
      sourceUtmCampaign: campaign,
    };
    const llms = buildLlmsTxt([llmsSpot]);

    expect(summary).not.toContain(campaign);
    expect(summary).not.toContain("sourceUtm");
    expect(summary).not.toContain("facebook");
    expect(jsonLd).not.toContain(campaign);
    expect(jsonLd).not.toContain("sourceUtm");
    expect(llms).not.toContain(campaign);
    expect(llms).not.toContain("facebook");
  });
});

describe("source migration", () => {
  const columns = [
    "source_utm_source",
    "source_utm_medium",
    "source_utm_campaign",
    "source_referrer_host",
  ];

  it("adds nullable length-checked columns on Spot and does not grant them", () => {
    const files = [
      "supabase/migrations/20261213130000_spot_source.sql",
      "prisma/migrations/20261213130000_spot_source/migration.sql",
    ];
    for (const file of files) {
      const sql = readFileSync(file, "utf8");
      expect(sql).toContain('alter table "Spot"');
      expect(sql.toLowerCase()).not.toContain("alter table spots");
      expect(sql).not.toMatch(/\bGRANT\b/);
      expect(sql).not.toMatch(/\bPOLICY\b/i);
      expect(sql).not.toMatch(/\bUPDATE\b/);
      expect(sql).not.toMatch(/\bDEFAULT\b/);
      for (const column of columns) {
        expect(sql).toContain(column);
        expect(sql).toContain(`char_length(${column}) <= 100`);
      }
    }
  });
});
