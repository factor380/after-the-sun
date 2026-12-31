import { readFile } from "node:fs/promises";
import { expect, test, type APIRequestContext } from "@playwright/test";
import {
  DEAD_SEA_SUNSET_BRIEFS,
  DEAD_SEA_SUNSET_PLACES,
} from "../src/lib/guides/dead-sea-sunset";
import {
  GALILEE_WINTER_SUNSET_BRIEF,
  GALILEE_WINTER_SUNSET_PLACES,
} from "../src/lib/guides/galilee-winter-sunset";
import { GUSH_ETZION_NEARBY, GUSH_ETZION_SUNSET_PLACES } from "../src/lib/guides/gush-etzion-sunset";
import { JERUSALEM_SUNSET_PLACES } from "../src/lib/guides/jerusalem-sunset";
import { NEGEV_RAMON_SUNSET_PLACES } from "../src/lib/guides/negev-ramon-sunset";
import { NORTH_GOLAN_SUNSET_PLACES } from "../src/lib/guides/north-golan-sunset";
import {
  SAMARIA_SUNSET_BRIEF,
  SAMARIA_SUNSET_PLACES,
} from "../src/lib/guides/samaria-sunset";
import { SHFELA_SOUTH_SUNSET_PLACES } from "../src/lib/guides/shfela-south-sunset";
import {
  TEL_AVIV_NEARBY_SPOTS,
  TEL_AVIV_SUNSET_PLACES,
} from "../src/lib/guides/tel-aviv-sunset";
import { WINTER_COAST_SUNSET_PLACES } from "../src/lib/guides/winter-coast-sunset";
import {
  E2E_TEST_ADMIN_COOKIE,
  E2E_TEST_ADMIN_HEADER,
  E2E_TEST_USER_COOKIE,
  E2E_TEST_USER_HEADER,
} from "../src/lib/e2e/guard";
import { E2E_SEED_SPOTS } from "../src/lib/e2e/seed-spots";
import { e2eUploadRoot, resolveE2EUploadPath } from "../src/lib/e2e/upload-path";
import { SUNSET_REGIONS, matchingRegion, regionPath, unassignedSpotSummaries } from "../src/lib/regions";
import { getSiteUrl } from "../src/lib/seo";
import { spotFaq } from "../src/lib/spot-faq";
import { spotSlugFromName } from "../src/lib/spot-slug";
import { SPOT_SOURCE_STORAGE_KEY } from "../src/lib/spot-source";
import {
  anchorHrefs,
  decodeHtml,
  documentTitle,
  findTypedNodes,
  headingText,
  internalPath,
  jsonLdBlocks,
  linkHrefs,
  markdownDestinations,
  metaContents,
  normalizePath,
  sitemapLocs,
  toLocalUrl,
} from "./html";

const AI_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "OAI-SearchBot",
];

const GUIDE_SPOT_PATHS = new Set([
  ...JERUSALEM_SUNSET_PLACES.map((place) => place.path),
  ...NORTH_GOLAN_SUNSET_PLACES.map((place) => place.path),
  ...WINTER_COAST_SUNSET_PLACES.map((place) => place.path),
  ...SHFELA_SOUTH_SUNSET_PLACES.map((place) => place.path),
  ...NEGEV_RAMON_SUNSET_PLACES.map((place) => place.path),
  ...TEL_AVIV_SUNSET_PLACES.map((place) => place.path),
  ...TEL_AVIV_NEARBY_SPOTS.map((place) => place.path),
  ...GUSH_ETZION_SUNSET_PLACES.map((place) => place.path),
  ...GUSH_ETZION_NEARBY.map((place) => place.path),
  ...SAMARIA_SUNSET_PLACES.map((place) => place.path),
  SAMARIA_SUNSET_BRIEF.path,
  ...GALILEE_WINTER_SUNSET_PLACES.map((place) => place.path),
  GALILEE_WINTER_SUNSET_BRIEF.path,
  ...DEAD_SEA_SUNSET_PLACES.map((place) => place.path),
  ...DEAD_SEA_SUNSET_BRIEFS.map((brief) => brief.path),
]);

const TINY_JPEG = Buffer.from([
  0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01,
  0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00, 0xff, 0xd9,
]);

const TINY_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

const SEEDED_SPOT = E2E_SEED_SPOTS.find((spot) => spot.id === "e2e-tel-aviv");
if (!SEEDED_SPOT) throw new Error("missing seeded tel aviv spot");
const NO_FAQ_SPOT = E2E_SEED_SPOTS.find((spot) => spot.id === "e2e-no-faq");
if (!NO_FAQ_SPOT) throw new Error("missing seeded spot without a region");

let createdSpotId: string | null = null;

test.describe.configure({ mode: "serial" });

test.afterEach(async ({ request, baseURL }) => {
  if (!createdSpotId || !baseURL) return;
  const id = createdSpotId;
  createdSpotId = null;
  await request.delete(`/api/spots/${id}`, {
    headers: authHeaders(baseURL),
    maxRedirects: 0,
  });
});

test("public pages, sitemap, robots, and llms.txt", async ({ request, baseURL }) => {
  test.setTimeout(180_000);
  const origin = requireBase(baseURL);
  const required = [
    "/",
    "/regions",
    ...SUNSET_REGIONS.map((region) => regionPath(region.slug)),
    "/about",
    "/spots/new",
    `/spots/${SEEDED_SPOT.slug}`,
  ];

  const htmlByPath = new Map<string, string>();

  for (const path of required) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(200);
    const body = await response.text();
    expectNoLegacyHost(body, path);
    htmlByPath.set(normalizePath(path), body);
  }

  const sitemap = await request.get("/sitemap.xml", { maxRedirects: 0 });
  expect(sitemap.status()).toBe(200);
  const sitemapXml = await sitemap.text();
  expectNoLegacyHost(sitemapXml, "/sitemap.xml");
  const locs = sitemapLocs(sitemapXml);
  expect(locs.length).toBeGreaterThan(required.length);

  for (const loc of locs) {
    const local = toLocalUrl(loc, origin);
    const url = new URL(local);
    const path = `${url.pathname}${url.search}`;
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), loc).toBe(200);
    const body = await response.text();
    expectNoLegacyHost(body, loc);
    const type = response.headers()["content-type"] ?? "";
    if (type.includes("text/html")) {
      htmlByPath.set(normalizePath(url.pathname), body);
    }
  }

  for (const [path, html] of htmlByPath) {
    await assertSeo(request, origin, path, html);
  }

  const home = htmlByPath.get("/") ?? "";
  expect(home).toContain('role="tablist"');
  expect(home).toContain("מדריכים");
  expect(home).toContain('href="/guides/jerusalem-sunset"');
  expect(home).toContain('id="spots-drawer-panel-guides"');
  const tablistAt = home.indexOf('role="tablist"');
  const tablistTag = home.slice(home.lastIndexOf("<", tablistAt), home.indexOf(">", tablistAt) + 1);
  expect(tablistTag).not.toContain("lg:hidden");
  expectPrivatePageShare(
    htmlByPath.get("/spots/new") ?? "",
    "/spots/new",
    "שיתוף נקודת שקיעה",
  );
  const login = await request.get("/login", { maxRedirects: 0 });
  expect(login.status()).toBe(200);
  expectPrivatePageShare(await login.text(), "/login", "התחברות");
  const mine = await request.get("/spots/mine", {
    headers: authHeaders(origin),
    maxRedirects: 0,
  });
  expect(mine.status()).toBe(200);
  expectPrivatePageShare(await mine.text(), "/spots/mine", "הנקודות שלי");

  const spotHtml = htmlByPath.get(`/spots/${SEEDED_SPOT.slug}`) ?? "";
  expect(home).toContain(SEEDED_SPOT.name);
  expect(headingText(spotHtml)).toContain(SEEDED_SPOT.name);
  expect(documentTitle(spotHtml)).toBe(
    `${SEEDED_SPOT.name} — שקיעה ב${SEEDED_SPOT.region} | After the Sun`,
  );
  expect(metaContents(spotHtml, "name", "description")[0]).toBe(
    `${SEEDED_SPOT.name}: נקודת שקיעה ב${SEEDED_SPOT.region}. יש חניה. נגיש חלקית לכיסא גלגלים. ${SEEDED_SPOT.description}`,
  );
  expect(spotHtml).toContain('href="/guides/tel-aviv-sunset"');
  expect(spotHtml).toContain('href="/guides/winter-coast-sunset"');
  if (spotHtml.includes("sky.travel-il.com/spot.html")) {
    const afterHeading = spotHtml.slice(spotHtml.indexOf("</h1>"));
    const widgetAt = afterHeading.indexOf("sky.travel-il.com/spot.html");
    const descriptionAt = afterHeading.indexOf(SEEDED_SPOT.description);
    expect(widgetAt).toBeGreaterThan(-1);
    expect(descriptionAt).toBeGreaterThan(widgetAt);
    expect(afterHeading.indexOf("חניה ליד הנמל")).toBeGreaterThan(widgetAt);
    expect(afterHeading).toContain("הסיכוי לשקיעה אדומה");
    expect(afterHeading).not.toContain("שקיעה היום");
  }
  const noFaqHtml = await (
    await request.get(`/spots/${NO_FAQ_SPOT.slug}`, { maxRedirects: 0 })
  ).text();
  expect(noFaqHtml).toContain("/guides/shfela-south-sunset");
  expect(documentTitle(noFaqHtml)).toBe(
    `${NO_FAQ_SPOT.name} — שקיעה בדרום והשפלה | After the Sun`,
  );
  expect(metaContents(noFaqHtml, "name", "description")[0]).toBe(
    `${NO_FAQ_SPOT.name}: נקודת שקיעה בדרום והשפלה. ${NO_FAQ_SPOT.description}`,
  );
  expect(headingText(noFaqHtml)).toContain(NO_FAQ_SPOT.name);

  const jerusalemGuide = htmlByPath.get("/guides/jerusalem-sunset") ?? "";
  expect(documentTitle(jerusalemGuide)).toBe(
    "איפה רואים שקיעה בירושלים? 6 תצפיות מומלצות | After the Sun",
  );
  expect(metaContents(jerusalemGuide, "name", "description")[0]).toBe(
    "איפה רואים שקיעה בירושלים? הר הרצל, תצפית הפסנתר, גן הקיפוד ברמות, מצפה אודי, עין עוזי ומרכז וולפסון, עם שעות שקיעה בחורף, חניה ונגישות.",
  );
  expect(headingText(jerusalemGuide)).toContain(
    "איפה רואים שקיעה בירושלים? 6 תצפיות מומלצות בעיר",
  );

  const northGuide = htmlByPath.get("/guides/north-golan-sunset") ?? "";
  expect(documentTitle(northGuide)).toBe(
    "שקיעה בצפון ובגולן: תצפיות בחיפה, בגליל ובכנרת | After the Sun",
  );
  expect(headingText(northGuide)).toContain(
    "איפה לראות שקיעה בצפון ובגולן: מהים בחיפה ועד הכנרת",
  );

  const negevGuide = htmlByPath.get("/guides/negev-ramon-sunset") ?? "";
  expect(documentTitle(negevGuide)).toBe(
    "שקיעה במדבר ובמצפה רמון: הר גמל ושדה בוקר | After the Sun",
  );
  expect(headingText(negevGuide)).toContain(
    "איפה לראות שקיעה במדבר הנגב ובמצפה רמון: מתצפית הר גמל עד שדה בוקר",
  );

  const winterCoast = htmlByPath.get("/guides/winter-coast-sunset") ?? "";
  expect(documentTitle(winterCoast)).toBe(
    "שקיעות חורף על הים: איפה לראות שקיעה בחוף הים בחורף | After the Sun",
  );
  expect(metaContents(winterCoast, "name", "description")[0]).toBe(
    "איפה לראות שקיעה בחוף הים בחורף? נמל יפו, חוף הילטון, טיילת המצוק בנתניה ועוד חופים וטיילות עד אכזיב, עם שעת שקיעה, חניה ונגישות.",
  );

  const regionsIndex = htmlByPath.get("/regions") ?? "";
  expect(documentTitle(regionsIndex)).toBe(
    "איפה רואים שקיעה בישראל לפי אזור | After the Sun",
  );
  expect(metaContents(regionsIndex, "name", "description")[0]).toBe(
    "בישראל השמש שוקעת במערב. בחרו אזור לשקיעה: תל אביב–יפו, ירושלים, חיפה והצפון, השרון והחוף, יהודה, שומרון ובנימין, והדרום והשפלה, עם הנקודות שסומנו בכל אזור.",
  );
  expect(headingText(regionsIndex)).toContain("איפה רואים שקיעה בישראל לפי אזור");

  const haifaRegion = htmlByPath.get("/regions/haifa-north") ?? "";
  expect(documentTitle(haifaRegion)).toBe(
    "שקיעה בצפון ובחיפה: נקודות שקיעה באזור | After the Sun",
  );
  expect(metaContents(haifaRegion, "name", "description")[0]).toBe(
    "איפה לראות שקיעה בצפון? נקודות שקיעה בחיפה, בגליל, בגלבוע, בעמקים, בכנרת ובגולן, כולל מצפור גיא, סטלה מאריס וחוף אכזיב, עם קישור לכל נקודה.",
  );
  expect(headingText(haifaRegion)).toContain("נקודות שקיעה בחיפה ובצפון");

  const telAvivRegion = htmlByPath.get("/regions/tel-aviv") ?? "";
  expect(documentTitle(telAvivRegion)).toBe(
    "נקודות שקיעה בתל אביב–יפו | After the Sun",
  );
  expect(metaContents(telAvivRegion, "name", "description")[0]).toBe(
    "איפה לראות שקיעה בתל אביב–יפו? חוף הילטון, חוף גורדון ונמל יפו, עם קישור לעמוד של כל נקודה ולמדריכי השקיעה של תל אביב ושל חוף הים בחורף.",
  );

  const attractions = jsonLdBlocks(spotHtml).flatMap((block) =>
    findTypedNodes(block, "TouristAttraction"),
  );
  expect(attractions).toHaveLength(1);
  expect(attractions[0]?.name).toBe(SEEDED_SPOT.name);
  const geo = attractions[0]?.geo;
  expect(geo && typeof geo === "object").toBe(true);
  const coordinates = geo as { "@type"?: string; latitude?: number; longitude?: number };
  expect(coordinates["@type"]).toBe("GeoCoordinates");
  expect(coordinates.latitude).toBeCloseTo(SEEDED_SPOT.lat, 4);
  expect(coordinates.longitude).toBeCloseTo(SEEDED_SPOT.lng, 4);

  await assertInternalLinks(request, origin, htmlByPath);

  const robots = await request.get("/robots.txt", { maxRedirects: 0 });
  expect(robots.status()).toBe(200);
  const robotsText = await robots.text();
  expectNoLegacyHost(robotsText, "/robots.txt");
  expect(blanketDisallow(robotsText)).toEqual([]);
  for (const bot of AI_BOTS) {
    const group = robotGroups(robotsText).find((entry) =>
      entry.agents.some((agent) => agent.toLowerCase() === bot.toLowerCase()),
    );
    expect(group, bot).toBeTruthy();
    expect(group?.disallows ?? [], bot).not.toContain("/");
  }

  const llms = await request.get("/llms.txt", { maxRedirects: 0 });
  expect(llms.status()).toBe(200);
  expect(llms.headers()["content-type"] ?? "").toContain("text/plain");
  const llmsText = await llms.text();
  expectNoLegacyHost(llmsText, "/llms.txt");
  const destinations = markdownDestinations(llmsText);
  expect(destinations.length).toBeGreaterThan(0);
  for (const destination of destinations) {
    const local = toLocalUrl(destination, origin);
    const url = new URL(local);
    const response = await request.get(`${url.pathname}${url.search}`, { maxRedirects: 0 });
    expect(response.status(), destination).toBe(200);
  }
});

test("an old spot id redirects permanently to the slug and the slug page is canonical", async ({
  request,
}) => {
  const legacy = await request.get(`/spots/${SEEDED_SPOT.id}`, { maxRedirects: 0 });
  expect(legacy.status()).toBe(308);
  const location = legacy.headers()["location"] ?? "";
  expect(location.endsWith(`/spots/${SEEDED_SPOT.slug}`)).toBe(true);

  const page = await request.get(`/spots/${SEEDED_SPOT.slug}`, { maxRedirects: 0 });
  expect(page.status()).toBe(200);
  const html = await page.text();
  expect(linkHrefs(html, "canonical")).toContain(
    `${getSiteUrl()}/spots/${SEEDED_SPOT.slug}`,
  );
  expect(metaContents(html, "property", "og:url")).toContain(
    `${getSiteUrl()}/spots/${SEEDED_SPOT.slug}`,
  );

  const unknown = await request.get("/spots/not-a-real-spot", { maxRedirects: 0 });
  expect(unknown.status()).toBe(404);
  const mine = await request.get("/spots/mine", { maxRedirects: 0 });
  expect(mine.status()).toBeGreaterThanOrEqual(300);
  expect(mine.status()).toBeLessThan(400);
  const created = await request.get("/spots/new", { maxRedirects: 0 });
  expect(created.status()).toBe(200);
});

test("every published spot belongs to one region page", async ({ request }) => {
  const spots = (await (await request.get("/api/spots")).json()) as {
    id: string;
    name: string;
    region: string | null;
    lat: number;
    lng: number;
  }[];
  const missing = unassignedSpotSummaries(spots);
  expect(missing, missing.join("\n")).toEqual([]);

  const html = new Map<string, string>();
  for (const region of SUNSET_REGIONS) {
    const response = await request.get(regionPath(region.slug), { maxRedirects: 0 });
    expect(response.status(), region.slug).toBe(200);
    html.set(region.slug, await response.text());
  }

  for (const spot of E2E_SEED_SPOTS) {
    const hits = SUNSET_REGIONS.filter((region) =>
      html.get(region.slug)?.includes(`/spots/${spot.slug}`),
    ).map((region) => region.slug);
    const label = spot.region?.trim() ?? "";
    // A null stored region is no longer enough to hide a spot that has coordinates inside a box.
    if (!label) {
      expect(hits, `${spot.name} (${spot.id}): empty region`).toEqual(["south-shfela"]);
      continue;
    }
    expect(hits, `${spot.name} (${spot.id}): ${label}`).toEqual([
      matchingRegion(label)?.slug,
    ]);
  }

  const haifa = html.get("haifa-north") ?? "";
  const north = E2E_SEED_SPOTS.find((spot) => spot.region === "צפון");
  const gilboa = E2E_SEED_SPOTS.find((spot) => spot.region === "הרי הגלבוע");
  if (!north || !gilboa) throw new Error("missing seeded north labels");
  expect(haifa).toContain(`/spots/${north.slug}`);
  expect(haifa).toContain(north.name);
  expect(haifa).toContain(`/spots/${gilboa.slug}`);
  expect(haifa).toContain(gilboa.name);
  expect(haifa).toContain("הרי הגלבוע");

  const origin = getSiteUrl();
  const locs = sitemapLocs(await (await request.get("/sitemap.xml")).text());
  const llmsText = await (await request.get("/llms.txt")).text();
  const hub = await (await request.get("/regions")).text();
  const paths = ["/regions", ...SUNSET_REGIONS.map((region) => regionPath(region.slug))];
  expect(paths).toHaveLength(SUNSET_REGIONS.length + 1);
  expect(SUNSET_REGIONS).toHaveLength(7);
  for (const path of paths) {
    expect(locs.some((loc) => new URL(loc).pathname === path), path).toBe(true);
    expect(llmsText, path).toContain(`](${origin}${path === "/regions" ? "/regions" : path}):`);
    expect(hub, path).toContain(`href="${path}"`);
  }
});

test("spot FAQ is visible with FAQPage JSON-LD, including a sunset range from coordinates", async ({
  page,
}) => {
  await page.goto(`/spots/${SEEDED_SPOT.slug}`, { waitUntil: "domcontentloaded" });
  const section = page.locator("#spot-faq");
  await expect(section).toBeVisible();
  await expect(section).toHaveAttribute("dir", "rtl");
  await expect(section.getByRole("heading", { level: 2, name: "שאלות נפוצות" })).toBeVisible();

  const expected = spotFaq(SEEDED_SPOT);
  expect(expected.length).toBeGreaterThan(0);
  const questions = section.locator("dt");
  await expect(questions).toHaveCount(expected.length);
  for (const item of expected) {
    await expect(section.getByText(item.question, { exact: true })).toBeVisible();
    await expect(section).toContainText(item.answer);
  }
  const location = expected.find((item) => item.regionLink);
  if (!location?.regionLink) throw new Error("seeded tel aviv FAQ has no region link");
  const regionLink = section.locator(`a[href="${location.regionLink.href}"]`);
  await expect(regionLink).toBeVisible();
  await expect(regionLink).toHaveText(location.regionLink.name);

  const html = await page.content();
  const rendered = visibleFaqs(html);
  expect(rendered).toEqual(expected.map(({ question, answer }) => ({ question, answer })));
  const blocks = jsonLdBlocks(html);
  const faqs = blocks.flatMap((block) => findTypedNodes(block, "FAQPage"));
  expect(faqs).toHaveLength(1);
  const mainEntity = faqs[0]?.mainEntity;
  expect(Array.isArray(mainEntity)).toBe(true);
  const entities = mainEntity as {
    "@type"?: string;
    name?: string;
    acceptedAnswer?: { "@type"?: string; text?: string };
  }[];
  expect(entities).toHaveLength(rendered.length);
  for (const [index, entity] of entities.entries()) {
    expect(entity["@type"]).toBe("Question");
    expect(entity.name).toBe(rendered[index]?.question);
    expect(entity.acceptedAnswer?.["@type"]).toBe("Answer");
    expect(entity.acceptedAnswer?.text).toBe(rendered[index]?.answer);
    expect(entity.acceptedAnswer?.text).not.toContain("/regions/");
  }
  expect(JSON.stringify(faqs[0])).not.toContain(location.regionLink.href);
  const attractionBlocks = blocks.filter(
    (block) => findTypedNodes(block, "TouristAttraction").length > 0,
  );
  expect(attractionBlocks).toHaveLength(1);
  expect(findTypedNodes(attractionBlocks[0], "FAQPage")).toHaveLength(0);

  await page.goto(`/spots/${NO_FAQ_SPOT.slug}`, { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1, name: NO_FAQ_SPOT.name })).toBeVisible();
  const bare = page.locator("#spot-faq");
  await expect(bare).toBeVisible();
  const bareExpected = spotFaq(NO_FAQ_SPOT);
  expect(bareExpected.map((item) => item.question)).toEqual([
    "איפה נמצאת הנקודה נקודה בלי פרטים?",
    "מתי השקיעה בנקודה בלי פרטים?",
  ]);
  expect(bareExpected.some((item) => item.question.startsWith("איפה חונים"))).toBe(false);
  expect(bareExpected.some((item) => item.question.startsWith("מה הנגישות"))).toBe(false);
  const bareLocation = bareExpected.find((item) => item.regionLink);
  expect(bareLocation?.answer).not.toContain("האזור שסומן");
  expect(bareLocation?.regionLink).toEqual({
    href: "/regions/south-shfela",
    name: "הדרום והשפלה",
  });
  await expect(bare.locator("dt")).toHaveCount(bareExpected.length);
  for (const item of bareExpected) {
    await expect(bare.getByText(item.question, { exact: true })).toBeVisible();
    await expect(bare).toContainText(item.answer);
  }
  const bareHtml = await page.content();
  const bareRendered = visibleFaqs(bareHtml);
  expect(bareRendered).toEqual(
    bareExpected.map(({ question, answer }) => ({ question, answer })),
  );
  const bareFaqs = jsonLdBlocks(bareHtml).flatMap((block) => findTypedNodes(block, "FAQPage"));
  expect(bareFaqs).toHaveLength(1);
  const bareEntities = bareFaqs[0]?.mainEntity as {
    "@type"?: string;
    name?: string;
    acceptedAnswer?: { "@type"?: string; text?: string };
  }[];
  expect(bareEntities).toHaveLength(bareRendered.length);
  for (const [index, entity] of bareEntities.entries()) {
    expect(entity["@type"]).toBe("Question");
    expect(entity.name).toBe(bareRendered[index]?.question);
    expect(entity.acceptedAnswer?.["@type"]).toBe("Answer");
    expect(entity.acceptedAnswer?.text).toBe(bareRendered[index]?.answer);
  }
  expect(
    jsonLdBlocks(bareHtml).flatMap((block) => findTypedNodes(block, "TouristAttraction")),
  ).toHaveLength(1);
  const regionLinks = page.locator('a[href="/regions/south-shfela"]');
  await expect(regionLinks).toHaveCount(2);
  await expect(regionLinks.nth(0)).toHaveText("הדרום והשפלה");
  await expect(regionLinks.nth(1)).toHaveText("הדרום והשפלה");
});

test("judea-samaria redirects only when this branch defines that redirect", async ({
  request,
}) => {
  const response = await request.get("/regions/judea-samaria", { maxRedirects: 0 });
  const status = response.status();
  if (status !== 301 && status !== 308) {
    expect(status).toBe(200);
    return;
  }
  const location = response.headers().location ?? "";
  const target = new URL(location, "http://localhost:3004");
  expect(normalizePath(target.pathname)).toBe("/regions");
});

test("new spot form works signed out and Enter in place search does not submit", async ({
  page,
}) => {
  await page.goto("/spots/new", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/spots\/new$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText("אפשר לשלוח בלי חשבון")).toBeVisible();
  await expect(page.getByText("התחברות עם Google מוסיפה את השם שלכם לנקודה.")).toBeVisible();

  const name = page.getByPlaceholder("תצפית נמל יפו");
  await expect(name).toBeEnabled();
  await expect(page.getByRole("button", { name: "השתמשו במיקום שלי" })).toBeEnabled();
  await expect(page.getByRole("button", { name: "שליחת הצעה" })).toBeEnabled();

  await name.fill("תצפית בדיקה");
  await expect(name).toHaveValue("תצפית בדיקה");

  const search = page.getByRole("textbox", { name: "חיפוש מיקום" });
  await expect(search).toBeVisible();
  await search.evaluate((input) => {
    const form = input.closest("form");
    const root = document.documentElement;
    root.dataset.e2eFormSubmit = "0";
    form?.addEventListener("submit", () => {
      root.dataset.e2eFormSubmit = "1";
    });
    for (const field of form?.querySelectorAll("input, textarea, select") ?? []) {
      field.addEventListener("invalid", () => {
        root.dataset.e2eFormSubmit = "1";
      });
    }
  });
  await search.fill("יפו");
  await search.press("Enter");
  await page.waitForTimeout(500);

  await expect(page).toHaveURL(/\/spots\/new$/);
  await expect(page.locator("html")).toHaveAttribute("data-e2e-form-submit", "0");
  await expect(page.locator("form [role=alert]")).toHaveCount(0);
  await expect(page.getByText("בחרו מיקום על המפה כדי לקבוע את מיקום הנקודה.")).toHaveCount(0);
  await expect(name).toHaveValue("תצפית בדיקה");
});

test("quick add form restores a draft after refresh and the Google login link", async ({
  page,
}) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("ats-welcome-v2", "1");
  });
  await page.goto("/spots/new", { waitUntil: "domcontentloaded" });

  await page.getByPlaceholder("תצפית נמל יפו").fill("תצפית הטיוטה");
  await page.getByLabel("השם שלכם (אופציונלי)").fill("דנה כהן");
  await page.getByText("פרטים נוספים (אפשר להשלים אחר כך)").click();
  await page.getByPlaceholder("למה זו נקודת שקיעה מעולה?").fill("תיאור שנשמר בטיוטה אחרי רענון.");
  await page.getByPlaceholder("תל אביב").fill("יפו");

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByText("הטופס שוחזר. אפשר לשלוח עכשיו.")).toBeVisible();
  await expect(page.getByPlaceholder("תצפית נמל יפו")).toHaveValue("תצפית הטיוטה");
  await expect(page.getByLabel("השם שלכם (אופציונלי)")).toHaveValue("דנה כהן");
  await page.getByText("פרטים נוספים (אפשר להשלים אחר כך)").click();
  await expect(page.getByPlaceholder("למה זו נקודת שקיעה מעולה?")).toHaveValue(
    "תיאור שנשמר בטיוטה אחרי רענון.",
  );
  await expect(page.getByPlaceholder("תל אביב")).toHaveValue("יפו");

  await page.getByRole("link", { name: "המשך עם Google" }).click();
  await expect(page).toHaveURL(/\/login\?next=(?:\/|%2F)spots(?:\/|%2F)new/);
  await page.goto("/spots/new", { waitUntil: "domcontentloaded" });
  await expect(page.getByText("הטופס שוחזר. אפשר לשלוח עכשיו.")).toBeVisible();
  await expect(page.getByPlaceholder("תצפית נמל יפו")).toHaveValue("תצפית הטיוטה");
  await expect(page.getByLabel("השם שלכם (אופציונלי)")).toHaveValue("דנה כהן");
});

test("cleared quick add fields are not announced as restored", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("ats-welcome-v2", "1");
  });
  await page.goto("/spots/new", { waitUntil: "domcontentloaded" });
  const name = page.getByPlaceholder("תצפית נמל יפו");
  const credit = page.getByLabel("השם שלכם (אופציונלי)");
  await name.fill("תצפית הטיוטה");
  await credit.fill("דנה כהן");
  await name.fill("");
  await credit.fill("");
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("form[data-draft-ready=true]")).toBeVisible();
  await expect(page.getByText("הטופס שוחזר. אפשר לשלוח עכשיו.")).toHaveCount(0);
  await expect(name).toHaveValue("");
  await expect(credit).toHaveValue("");

  await name.fill("   ");
  await credit.fill(" ");
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("form[data-draft-ready=true]")).toBeVisible();
  await expect(page.getByText("הטופס שוחזר. אפשר לשלוח עכשיו.")).toHaveCount(0);
  await expect(name).toHaveValue("");
});

test("missing draft photo notice clears after a new photo is attached", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("ats-welcome-v2", "1");
    localStorage.setItem(
      "ats-new-spot-draft-v1",
      JSON.stringify({
        name: "",
        description: "",
        region: "",
        lat: null,
        lng: null,
        confirmedLat: null,
        confirmedLng: null,
        photoUrl: "",
        acceptedGuidelines: false,
        expectedPhotoCount: 1,
        parking: null,
        parkingNote: "",
        accessibility: null,
        accessibilityNote: "",
        contributorName: "",
        savedAt: Date.now(),
      }),
    );
  });
  await page.goto("/spots/new", { waitUntil: "domcontentloaded" });
  const missing = page.getByText("התמונות לא נשמרו. צרפו אותן שוב לפני השליחה.");
  await expect(missing).toBeVisible();
  await expect(page.getByText("הטופס שוחזר. אפשר לשלוח עכשיו.")).toHaveCount(0);

  await page.locator("input[type=file]").setInputFiles({
    name: "sunset.png",
    mimeType: "image/png",
    buffer: TINY_PNG,
  });
  await expect(missing).toHaveCount(0);
});

test("the admin suggestions link is visible only to an allowlisted account", async ({
  browser,
  request,
  baseURL,
}) => {
  const origin = requireBase(baseURL);
  const created = await request.post("/api/spots/suggestions", {
    headers: { origin },
    data: {
      name: "הצעה לתג הספירה",
      lat: 32.07,
      lng: 34.77,
      clientRequestId: crypto.randomUUID(),
    },
    maxRedirects: 0,
  });
  expect(created.status()).toBe(201);

  const anonymous = await request.get("/api/admin/access", { maxRedirects: 0 });
  expect(await anonymous.json()).toEqual({ admin: false });

  const member = await request.get("/api/admin/access", {
    headers: { [E2E_TEST_USER_HEADER]: "1" },
    maxRedirects: 0,
  });
  expect(await member.json()).toEqual({ admin: false });

  const admin = await request.get("/api/admin/access", {
    headers: { [E2E_TEST_ADMIN_HEADER]: "1" },
    maxRedirects: 0,
  });
  const adminBody = (await admin.json()) as { admin?: boolean; pendingCount?: number };
  expect(adminBody.admin).toBe(true);
  expect(adminBody.pendingCount).toBeGreaterThan(0);
  expect(JSON.stringify(adminBody)).not.toContain("@");

  async function openHome(cookieName: string | null) {
    const context = await browser.newContext();
    if (cookieName) {
      await context.addCookies([{ name: cookieName, value: "1", url: origin }]);
    }
    await context.addInitScript(() => {
      sessionStorage.setItem("ats-welcome-v2", "1");
    });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "domcontentloaded" });
    return { context, page };
  }

  const signedOut = await openHome(null);
  await expect(signedOut.page.locator("header")).toHaveAttribute("data-admin-check", "no");
  await expect(signedOut.page.getByRole("link", { name: /הצעות לאישור/ })).toHaveCount(0);
  await signedOut.context.close();

  const signedIn = await openHome(E2E_TEST_USER_COOKIE);
  await expect(signedIn.page.locator("header")).toHaveAttribute("data-admin-check", "no");
  await expect(signedIn.page.getByRole("link", { name: /הצעות לאישור/ })).toHaveCount(0);
  await signedIn.context.close();

  const owner = await openHome(E2E_TEST_ADMIN_COOKIE);
  await expect(owner.page.locator("header")).toHaveAttribute("data-admin-check", "yes");
  const adminLink = owner.page.getByRole("link", { name: /הצעות לאישור/ });
  await expect(adminLink).toBeVisible();
  await expect(adminLink).toHaveAttribute("href", "/admin/suggestions");
  await owner.context.close();
});

test("a signed-in quick-form photo is stored and shown, and a signed-out photo is not dropped silently", async ({
  browser,
  request,
  baseURL,
}) => {
  const origin = requireBase(baseURL);

  const blocked = await browser.newContext({
    permissions: ["geolocation"],
    geolocation: { latitude: 32.08, longitude: 34.78 },
  });
  await blocked.addInitScript(() => {
    sessionStorage.setItem("ats-welcome-v2", "1");
  });
  const blockedPage = await blocked.newPage();
  await blockedPage.goto("/spots/new", { waitUntil: "domcontentloaded" });
  await blockedPage.getByPlaceholder("תצפית נמל יפו").fill("נקודה בלי תמונה שקטה");
  await blockedPage.getByRole("button", { name: "השתמשו במיקום שלי" }).click();
  await expect(blockedPage.getByText("המיקום נקבע")).toBeVisible();
  await blockedPage.locator('input[type="file"]').setInputFiles({
    name: "sunset.jpg",
    mimeType: "image/jpeg",
    buffer: TINY_JPEG,
  });
  await expect(blockedPage.getByRole("button", { name: "הסרה" })).toBeVisible();
  await blockedPage.getByRole("button", { name: "שליחת הצעה" }).click();
  await expect(blockedPage.getByText("הנקודה לא נשלחה")).toBeVisible();
  await expect(blockedPage).toHaveURL(/\/spots\/new$/);
  const hidden = (await (await request.get("/api/spots")).json()) as { name: string }[];
  expect(hidden.some((spot) => spot.name === "נקודה בלי תמונה שקטה")).toBe(false);
  await blocked.close();

  const context = await browser.newContext({
    permissions: ["geolocation"],
    geolocation: { latitude: 32.08, longitude: 34.78 },
  });
  await context.addCookies([{ name: E2E_TEST_USER_COOKIE, value: "1", url: origin }]);
  await context.addInitScript(() => {
    sessionStorage.setItem("ats-welcome-v2", "1");
  });
  const page = await context.newPage();
  await page.goto("/spots/new", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("button", { name: "שיתוף נקודה" })).toBeVisible();
  await page.getByPlaceholder("תצפית נמל יפו").fill("תצפית עם תמונה");
  await page.getByRole("button", { name: "השתמשו במיקום שלי" }).click();
  await expect(page.getByText("המיקום נקבע")).toBeVisible();
  await page.locator('input[type="file"]').setInputFiles({
    name: "sunset.jpg",
    mimeType: "image/jpeg",
    buffer: TINY_JPEG,
  });
  await expect(page.getByRole("button", { name: "הסרה" })).toBeVisible();
  await page.getByRole("button", { name: "שיתוף נקודה" }).click();
  await page.waitForURL(/\/spots\/(?!new$)[^/]+$/);

  const html = await page.content();
  const match = html.match(
    /https:\/\/e2e\.supabase\.co\/storage\/v1\/object\/public\/spot-photos\/[^"\\]+/,
  );
  if (!match) throw new Error("spot page did not include the uploaded photo");
  const photoUrl = match[0];
  const objectPath = decodeURIComponent(
    new URL(photoUrl).pathname.replace("/storage/v1/object/public/spot-photos/", ""),
  );
  const savedPath = resolveE2EUploadPath(e2eUploadRoot(), objectPath);
  if (!savedPath) throw new Error("uploaded photo path escaped the local root");
  const saved = await readFile(savedPath);
  expect(saved[0]).toBe(0xff);
  expect(saved[1]).toBe(0xd8);
  expect(html).toContain(photoUrl);
  await context.close();
});

test("parking and accessibility reject unknown values and notes over 200 characters", async ({
  request,
  baseURL,
}) => {
  const origin = requireBase(baseURL);
  const before = await request.get("/api/spots");
  expect(before.status()).toBe(200);
  const beforeCount = (await before.json()).length as number;

  const base = {
    name: "נקודה לא תקינה",
    description: "תיאור ארוך מספיק לבדיקת ולידציה.",
    lat: 32.05,
    lng: 34.75,
    acceptedGuidelines: true,
  };

  const cases = [
    { parking: "street" },
    { parking: "YES" },
    { accessibility: "soon" },
    { parkingNote: "א".repeat(201) },
    { accessibilityNote: "ב".repeat(201) },
  ];

  for (const extra of cases) {
    const response = await request.post("/api/spots", {
      headers: authHeaders(origin),
      data: { ...base, ...extra },
      maxRedirects: 0,
    });
    expect(response.status(), JSON.stringify(extra)).toBe(400);
    const body = (await response.json()) as { error?: string };
    expect(body.error).toBe("Invalid spot data");
  }

  const after = await request.get("/api/spots");
  expect((await after.json()).length).toBe(beforeCount);
});

test("test user can create, edit, report, and delete a spot with a photo", async ({
  request,
  baseURL,
}) => {
  const origin = requireBase(baseURL);
  const anonymous = await request.post("/api/spots/upload", {
    headers: { origin },
    multipart: {
      file: { name: "sunset.jpg", mimeType: "image/jpeg", buffer: TINY_JPEG },
    },
    maxRedirects: 0,
  });
  expect(anonymous.status()).toBe(401);

  const upload = await request.post("/api/spots/upload", {
    headers: authHeaders(origin),
    multipart: {
      file: { name: "sunset.jpg", mimeType: "image/jpeg", buffer: TINY_JPEG },
    },
    maxRedirects: 0,
  });
  expect(upload.status()).toBe(201);
  const uploaded = (await upload.json()) as { photoUrl?: string };
  const photoUrl = uploaded.photoUrl ?? "";
  expect(photoUrl.startsWith("https://e2e.supabase.co/storage/v1/object/public/spot-photos/")).toBe(
    true,
  );

  const objectPath = decodeURIComponent(
    new URL(photoUrl).pathname.replace("/storage/v1/object/public/spot-photos/", ""),
  );
  const savedPath = resolveE2EUploadPath(e2eUploadRoot(), objectPath);
  if (!savedPath) throw new Error("uploaded photo path escaped the local root");
  const saved = await readFile(savedPath);
  expect(saved[0]).toBe(0xff);
  expect(saved[1]).toBe(0xd8);

  const createdName = "נקודת שער בדיקה";
  const editedName = "נקודת שער אחרי עריכה";
  const created = await request.post("/api/spots", {
    headers: authHeaders(origin),
    data: {
      name: createdName,
      description: "תיאור לבדיקת השער האוטומטי של האתר.",
      lat: 31.77,
      lng: 35.21,
      region: "ירושלים",
      photoUrl,
      parking: "yes",
      parkingNote: "חניון קטן ליד התצפית",
      accessibility: "partial",
      accessibilityNote: "שביל סלול בחלק מהדרך",
      acceptedGuidelines: true,
      clientRequestId: crypto.randomUUID(),
    },
    maxRedirects: 0,
  });
  expect(created.status()).toBe(201);
  const spot = (await created.json()) as { id?: string; slug?: string };
  if (!spot.id || !spot.slug) throw new Error("create did not return an id");
  const id = spot.id;
  const slug = spot.slug;
  createdSpotId = id;

  const legacy = await request.get(`/spots/${id}`, { maxRedirects: 0 });
  expect(legacy.status()).toBe(308);
  expect(legacy.headers()["location"] ?? "").toContain(`/spots/${slug}`);

  await expect
    .poll(async () => {
      const page = await request.get(`/spots/${slug}`, { maxRedirects: 0 });
      if (page.status() !== 200) return "";
      const html = await page.text();
      return html.includes(photoUrl) ? headingText(html) : "";
    })
    .toContain(createdName);

  await expect
    .poll(async () => (await request.get("/sitemap.xml", { maxRedirects: 0 })).text())
    .toContain(`/spots/${slug}`);

  const patched = await request.patch(`/api/spots/${id}`, {
    headers: authHeaders(origin),
    data: { name: editedName },
    maxRedirects: 0,
  });
  expect(patched.status()).toBe(200);

  await expect
    .poll(async () => {
      const page = await request.get(`/spots/${slug}`, { maxRedirects: 0 });
      if (page.status() !== 200) return "";
      return headingText(await page.text());
    })
    .toContain(editedName);

  const report = await request.post(`/api/spots/${id}/report`, {
    headers: authHeaders(origin),
    data: { reason: "spam", details: "בדיקת שער" },
    maxRedirects: 0,
  });
  expect(report.status()).toBe(201);

  const removed = await request.delete(`/api/spots/${id}`, {
    headers: authHeaders(origin),
    maxRedirects: 0,
  });
  expect(removed.status()).toBe(200);
  createdSpotId = null;

  await expect
    .poll(async () => (await request.get(`/spots/${slug}`, { maxRedirects: 0 })).status())
    .toBe(404);

  await expect
    .poll(async () => (await request.get("/sitemap.xml", { maxRedirects: 0 })).text())
    .not.toContain(`/spots/${slug}`);
});

test("anonymous suggestion stays hidden until an admin approves it", async ({
  browser,
  request,
  baseURL,
}) => {
  test.setTimeout(120_000);
  const origin = requireBase(baseURL);
  const name = "תצפית הצעה לבדיקה";
  const approvedSlug = spotSlugFromName(name);
  const rejectedName = "תצפית שנדחית בבדיקה";
  const trappedName = "מלכודת דבש לבדיקה";
  const credit = "דנה כהן";

  const created = await request.post("/api/spots/suggestions", {
    headers: { origin },
    data: {
      name,
      lat: 32.08,
      lng: 34.78,
      contributorName: credit,
      clientRequestId: crypto.randomUUID(),
    },
    maxRedirects: 0,
  });
  expect(created.status()).toBe(201);
  const suggestion = (await created.json()) as { id?: string; status?: string };
  if (!suggestion.id) throw new Error("suggestion did not return an id");
  const id = suggestion.id;
  expect(suggestion.status).toBe("pending");

  const rejected = await request.post("/api/spots/suggestions", {
    headers: { origin },
    data: {
      name: rejectedName,
      lat: 32.09,
      lng: 34.79,
      clientRequestId: crypto.randomUUID(),
    },
    maxRedirects: 0,
  });
  expect(rejected.status()).toBe(201);
  const rejectedBody = (await rejected.json()) as { id?: string };
  if (!rejectedBody.id) throw new Error("rejected suggestion did not return an id");
  const rejectedId = rejectedBody.id;

  const trapped = await request.post("/api/spots/suggestions", {
    headers: { origin },
    data: {
      name: trappedName,
      lat: 32.1,
      lng: 34.8,
      website: "https://spam.example",
    },
    maxRedirects: 0,
  });
  expect(trapped.status()).toBe(200);
  const trappedBody = (await trapped.json()) as { id?: string; accepted?: boolean };
  expect(trappedBody.accepted).toBe(true);
  expect(trappedBody.id).toBeUndefined();

  const list = (await (await request.get("/api/spots")).json()) as { id: string }[];
  expect(list.some((spot) => spot.id === id || spot.id === rejectedId)).toBe(false);

  expect((await request.get(`/spots/${id}`, { maxRedirects: 0 })).status()).toBe(404);
  expect((await request.get(`/spots/${rejectedId}`, { maxRedirects: 0 })).status()).toBe(404);
  expect(await (await request.get("/")).text()).not.toContain(name);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain(`/spots/${id}`);
  expect(await (await request.get("/llms.txt")).text()).not.toContain(name);

  const anonymousEdit = await request.patch(`/api/spots/${id}`, {
    headers: { origin },
    data: { name: "שינוי אנונימי" },
    maxRedirects: 0,
  });
  expect(anonymousEdit.status()).toBe(401);

  const strangerEdit = await request.patch(`/api/spots/${id}`, {
    headers: authHeaders(origin),
    data: { name: "שינוי של מישהו אחר" },
    maxRedirects: 0,
  });
  expect(strangerEdit.status()).toBe(404);

  const signedOutAdmin = await request.get("/admin/suggestions", { maxRedirects: 0 });
  expect(signedOutAdmin.status()).toBeGreaterThanOrEqual(300);
  expect(signedOutAdmin.status()).toBeLessThan(400);

  const context = await browser.newContext({
    extraHTTPHeaders: { [E2E_TEST_ADMIN_HEADER]: "1" },
  });
  await context.addInitScript(() => {
    sessionStorage.setItem("ats-welcome-v2", "1");
  });
  const page = await context.newPage();
  await page.goto("/admin/suggestions", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1, name: "הצעות ממתינות" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: rejectedName })).toBeVisible();
  await expect(page.getByText(trappedName)).toHaveCount(0);
  expect(await page.content()).toContain("noindex");

  const rejectedCard = page.locator("li", { hasText: rejectedName });
  await rejectedCard.getByRole("button", { name: "דחייה" }).click();
  await expect(page.getByRole("heading", { level: 2, name: rejectedName })).toHaveCount(0);
  expect((await request.get(`/spots/${rejectedId}`, { maxRedirects: 0 })).status()).toBe(404);

  const approvedCard = page.locator("li", { hasText: name });
  await approvedCard.getByRole("button", { name: "אישור" }).click();
  await expect(page.getByRole("heading", { level: 2, name })).toHaveCount(0);
  await context.close();

  await expect
    .poll(async () => {
      const spotPage = await request.get(`/spots/${approvedSlug}`, { maxRedirects: 0 });
      if (spotPage.status() !== 200) return "";
      return await spotPage.text();
    })
    .toContain(name);

  const legacy = await request.get(`/spots/${id}`, { maxRedirects: 0 });
  expect(legacy.status()).toBe(308);
  expect(legacy.headers()["location"] ?? "").toContain(`/spots/${approvedSlug}`);

  const published = await (await request.get(`/spots/${approvedSlug}`, { maxRedirects: 0 })).text();
  expect(published).toContain(`נוספה על ידי ${credit}`);
  expect(headingText(published)).toContain(name);

  await expect
    .poll(async () => (await request.get("/sitemap.xml", { maxRedirects: 0 })).text())
    .toContain(`/spots/${approvedSlug}`);
  await expect
    .poll(async () => (await request.get("/llms.txt", { maxRedirects: 0 })).text())
    .toContain(name);

  const visible = (await (await request.get("/api/spots")).json()) as { id: string; name: string }[];
  expect(visible.some((spot) => spot.id === id && spot.name === name)).toBe(true);
  expect(visible.some((spot) => spot.id === rejectedId)).toBe(false);
  await expect.poll(async () => (await request.get("/")).text()).toContain(name);
  expect(await (await request.get("/llms.txt")).text()).not.toContain(rejectedName);

  const editAfterApproval = await request.patch(`/api/spots/${id}`, {
    headers: authHeaders(origin),
    data: { name: "עריכה אחרי אישור" },
    maxRedirects: 0,
  });
  expect(editAfterApproval.status()).toBe(403);
});

function visibleFaqs(html: string): { question: string; answer: string }[] {
  const section = html.match(/<section\b[^>]*\bid="spot-faq"[\s\S]*?<\/section>/i);
  if (!section) return [];
  const pairs: { question: string; answer: string }[] = [];
  const pattern = /<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi;
  for (const match of section[0].matchAll(pattern)) {
    pairs.push({
      question: decodeHtml(match[1] ?? "")
        .replace(/<[^>]+>/g, "")
        .trim(),
      answer: decodeHtml(match[2] ?? "")
        .replace(/<[^>]+>/g, "")
        .trim(),
    });
  }
  return pairs;
}

test("a spot created after a UTM landing sends its first-touch source", async ({
  browser,
  request,
  baseURL,
}) => {
  test.setTimeout(120_000);
  const origin = requireBase(baseURL);
  const campaign = "hiking-israel-20261209";
  const context = await browser.newContext({
    permissions: ["geolocation"],
    geolocation: { latitude: 32.08, longitude: 34.78 },
  });
  await context.addCookies([{ name: E2E_TEST_USER_COOKIE, value: "1", url: origin }]);
  await context.addInitScript(() => {
    sessionStorage.setItem("ats-welcome-v2", "1");
  });
  const page = await context.newPage();
  await page.goto(
    `/?utm_source=Facebook&utm_medium=group&utm_campaign=${campaign}&utm_content=secret&fbclid=click-id`,
    { waitUntil: "domcontentloaded" },
  );
  await expect
    .poll(() => page.evaluate((key) => localStorage.getItem(key), SPOT_SOURCE_STORAGE_KEY))
    .toContain(campaign);

  const storedRaw = await page.evaluate(
    (key) => localStorage.getItem(key),
    SPOT_SOURCE_STORAGE_KEY,
  );
  expect(storedRaw).toContain("facebook");
  expect(storedRaw).not.toContain("Facebook");
  expect(storedRaw).not.toContain("secret");
  expect(storedRaw).not.toContain("fbclid");
  expect(storedRaw).not.toContain("http");

  await page.goto("/login?next=/spots/new", { waitUntil: "domcontentloaded" });
  await page.goto("/spots/new", { waitUntil: "domcontentloaded" });
  await expect
    .poll(() => page.evaluate((key) => localStorage.getItem(key), SPOT_SOURCE_STORAGE_KEY))
    .toBe(storedRaw);

  const requestPromise = page.waitForRequest(
    (outgoing) =>
      outgoing.method() === "POST" && new URL(outgoing.url()).pathname === "/api/spots",
  );
  const responsePromise = page.waitForResponse(
    (incoming) =>
      incoming.request().method() === "POST" &&
      new URL(incoming.url()).pathname === "/api/spots",
  );

  await expect(page.getByRole("button", { name: "שיתוף נקודה" })).toBeVisible();
  await page.getByPlaceholder("תצפית נמל יפו").fill("נקודת מקור ראשון");
  await page.getByRole("button", { name: "השתמשו במיקום שלי" }).click();
  await expect(page.getByText("המיקום נקבע")).toBeVisible();
  await page.getByRole("button", { name: "שיתוף נקודה" }).click();

  const [outgoing, incoming] = await Promise.all([requestPromise, responsePromise]);
  const posted = outgoing.postDataJSON() as {
    source?: {
      utm_source?: string;
      utm_medium?: string;
      utm_campaign?: string;
      referrer_host?: string | null;
    };
  };
  expect(posted.source).toEqual({
    utm_source: "facebook",
    utm_medium: "group",
    utm_campaign: campaign,
    referrer_host: null,
  });

  expect(incoming.status()).toBe(201);
  const created = (await incoming.json()) as { id?: string; slug?: string };
  if (!created.id || !created.slug) throw new Error("create did not return an id");
  createdSpotId = created.id;
  const createdBody = JSON.stringify(created);
  expect(createdBody).not.toContain(campaign);
  expect(createdBody).not.toContain("source_utm");
  expect(createdBody).not.toContain("sourceUtm");

  await page.waitForURL(new RegExp(`/spots/${created.slug}$`));
  const spotHtml = await page.content();
  expect(spotHtml).not.toContain(campaign);
  expect(spotHtml).not.toContain("source_utm");

  const list = await request.get("/api/spots");
  const listBody = await list.text();
  expect(listBody).not.toContain(campaign);
  expect(listBody).not.toContain("source_utm");

  const llms = await request.get("/llms.txt");
  const llmsBody = await llms.text();
  expect(llmsBody).not.toContain(campaign);
  expect(llmsBody).not.toContain("source_utm");

  const admin = await browser.newContext();
  await admin.addCookies([{ name: E2E_TEST_ADMIN_COOKIE, value: "1", url: origin }]);
  const adminPage = await admin.newPage();
  await adminPage.goto(`/admin/spots/${created.id}`, { waitUntil: "domcontentloaded" });
  await expect(adminPage.getByText(`facebook / group / ${campaign}`)).toBeVisible();
  await admin.close();
  await context.close();
});

function requireBase(baseURL: string | undefined): string {
  if (!baseURL) throw new Error("Playwright baseURL is not set");
  return baseURL;
}

function authHeaders(baseURL: string): Record<string, string> {
  return {
    origin: new URL(baseURL).origin,
    [E2E_TEST_USER_HEADER]: "1",
  };
}

function expectNoLegacyHost(body: string, where: string) {
  expect(body, where).not.toContain("after-the-sun.vercel.app");
}

function expectPrivatePageShare(html: string, pagePath: string, title: string) {
  const branded = `${title} | After the Sun`;
  const siteUrl = getSiteUrl();
  expect(documentTitle(html), pagePath).toBe(branded);
  expect(metaContents(html, "property", "og:title")[0], pagePath).toBe(branded);
  expect(metaContents(html, "name", "twitter:title")[0], pagePath).toBe(branded);
  expect(metaContents(html, "property", "og:description")[0], pagePath).not.toBe("");
  expect(metaContents(html, "property", "og:url")[0], pagePath).toBe(`${siteUrl}${pagePath}`);
  expect(metaContents(html, "property", "og:url")[0], pagePath).not.toBe(siteUrl);
  expect(html, pagePath).toContain("noindex");
}

async function assertSeo(
  request: APIRequestContext,
  baseURL: string,
  pagePath: string,
  html: string,
) {
  expect(documentTitle(html), pagePath).not.toBe("");
  expect(metaContents(html, "name", "description")[0] ?? "", pagePath).not.toBe("");

  const canonical = linkHrefs(html, "canonical")[0];
  expect(canonical, `${pagePath} canonical`).toBeTruthy();
  const canonicalUrl = new URL(canonical ?? "");
  expect(canonicalUrl.origin, pagePath).toBe("https://after-the-sun.com");
  expect(normalizePath(canonicalUrl.pathname), pagePath).toBe(normalizePath(pagePath));

  expect(metaContents(html, "property", "og:title")[0] ?? "", pagePath).not.toBe("");
  expect(metaContents(html, "property", "og:description")[0] ?? "", pagePath).not.toBe("");
  const images = metaContents(html, "property", "og:image");
  expect(images.length, pagePath).toBeGreaterThan(0);
  for (const imageUrl of images) {
    const local = toLocalUrl(imageUrl, baseURL);
    const image = await request.get(local);
    expect(image.status(), `${pagePath} ${imageUrl}`).toBe(200);
    expect(image.headers()["content-type"] ?? "", imageUrl).toContain("image/png");
  }
}

async function assertInternalLinks(
  request: APIRequestContext,
  baseURL: string,
  htmlByPath: Map<string, string>,
) {
  const checked = new Set<string>();
  const skippedGuideSpots = new Set<string>();

  for (const html of htmlByPath.values()) {
    for (const href of anchorHrefs(html)) {
      const path = internalPath(href, baseURL);
      if (!path || checked.has(path)) continue;
      checked.add(path);
      const response = await request.get(path);
      const status = response.status();
      const pathname = normalizePath(path.split("?")[0] ?? path);
      if (status === 404 && GUIDE_SPOT_PATHS.has(pathname)) {
        skippedGuideSpots.add(pathname);
        continue;
      }
      expect(status, path).toBe(200);
    }
  }

  for (const skipped of skippedGuideSpots) {
    expect(GUIDE_SPOT_PATHS.has(skipped), skipped).toBe(true);
  }
}

function blanketDisallow(text: string): string[] {
  return text.split(/\r?\n/).filter((line) => /^\s*disallow:\s*\/\s*$/i.test(line));
}

function robotGroups(text: string): { agents: string[]; disallows: string[] }[] {
  const groups: { agents: string[]; disallows: string[] }[] = [];
  let agents: string[] = [];
  let disallows: string[] = [];

  const flush = () => {
    if (agents.length === 0 && disallows.length === 0) return;
    groups.push({ agents, disallows });
    agents = [];
    disallows = [];
  };

  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const separator = line.indexOf(":");
    if (separator < 0) continue;
    const key = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();
    if (key === "user-agent") {
      if (disallows.length > 0) flush();
      agents.push(value);
      continue;
    }
    if (key === "disallow") disallows.push(value);
    if (key === "sitemap" || key === "host") flush();
  }
  flush();
  return groups;
}
